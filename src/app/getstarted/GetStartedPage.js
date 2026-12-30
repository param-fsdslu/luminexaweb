"use client";

/**
 * /getstarted: the project enquiry. What happens next and a photo on the left, the
 * form on the right (on a phone the form comes straight after the title).
 *
 * A sent form becomes a lead in the CRM's `leads` collection: the field names and
 * the shape of that record are the CRM's, so don't change them here alone.
 */

import { SERVICE_NAMES } from "@/data/serviceNames";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ArrowUpRight, Check, Mail, Phone } from "lucide-react";
import { db } from "@/firebase";
import { getTrackingIds, trackConversion } from "@/lib/siteAnalytics";
import PhoneField, {
  DEFAULT_COUNTRY,
  countryByIso,
  toE164,
  validatePhone,
} from "@/components/forms/PhoneField";
import { ERROR_TEXT, FIELD, LABEL, TEXTAREA, fieldClass } from "@/components/forms/fieldStyles";
import ConsentCheckbox, {
  CONSENT_DOCS,
  CONSENT_TEXT,
  CONSENT_VERSION,
} from "@/components/forms/ConsentCheckbox";
import CtaBar from "@/components/CtaBar";
import { displayThinItalic } from "@/components/services/displayFonts";
import { INNER, PAD } from "@/components/services/editorial/shell";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const DISPLAY = {
  fontFamily: "var(--font-display, 'Montserrat', sans-serif)",
  letterSpacing: "-0.03em",
};
const THIN = `${displayThinItalic.className} tracking-[-0.03em] text-foreground/80`;

const SOLUTIONS = [...Object.values(SERVICE_NAMES), "Other"];

const NEXT_STEPS = [
  ["We read it", "Someone from our team replies within 24 hours."],
  ["We talk it through", "A short call about your goals, timeline and scope."],
  ["You get a proposal", "What we would build, in what order, and what it costs."],
];

/* one labelled field, with its error */
const Field = ({ id, label, required, error, className = "", children }) => (
  <div className={`min-w-0 space-y-1.5 ${className}`}>
    <label htmlFor={id} className={LABEL}>
      {label} {required ? <span className="text-destructive">*</span> : null}
    </label>
    {children}
    {error ? (
      <p id={`${id}-error`} className={ERROR_TEXT}>
        {error}
      </p>
    ) : null}
  </div>
);

const GetStartedPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    designation: "",
    solutionType: "",
    /* Dial code and national number are tracked separately — see PhoneField. */
    country: DEFAULT_COUNTRY,
    mobile: "",
    email: "",
    details: "",
    /* Never pre-ticked — a pre-checked box is not consent. */
    consent: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    const phoneError = validatePhone(formData.country, formData.mobile);
    if (phoneError) newErrors.mobile = phoneError;

    if (!formData.consent) {
      newErrors.consent =
        "Please accept the Terms & Conditions and Privacy Policy to continue";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError("");

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setIsSubmitting(true);

      await addDoc(collection(db, "leads"), {
        assignedTo: "",
        /* The form no longer asks for a budget; the field stays, blank like
           the others below, so every lead keeps the shape the CRM reads. */
        budget: "",
        businessCategory: "",
        companyAddress: "",
        companyName: formData.company.trim(),
        companyOtherDetails: formData.details.trim(),
        contactPoints: [
          {
            contactName: formData.name.trim(),
            designation: formData.designation.trim(),
            emailId: formData.email.trim().toLowerCase(),
            mobileNumber: toE164(formData.country, formData.mobile),
            mobileCountry: formData.country,
            mobileDialCode: countryByIso(formData.country).dial,
            mobileNationalNumber: formData.mobile.trim(),
            otherDetails: "",
          },
        ],
        /* Auditable record of what was agreed to, and when. */
        consentAccepted: true,
        consentAcceptedAt: serverTimestamp(),
        consentText: CONSENT_TEXT,
        consentVersion: CONSENT_VERSION,
        consentDocuments: CONSENT_DOCS,
        createdAt: serverTimestamp(),
        deleted: false,
        followUpDate: "",
        notes: "",
        projectType: formData.solutionType.trim(),
        source: "website enquiry",
        status: "new",
        /* Joins this lead to its browsing session, so the CRM can show the
           pages and campaign that produced it next to the lead itself. */
        ...getTrackingIds(),
        updatedAt: serverTimestamp(),
        website: "",
      });

      trackConversion("lead_form", { page: "/getstarted" });

      setSubmitted(true);

      setFormData({
        name: "",
        company: "",
        designation: "",
        solutionType: "",
        country: DEFAULT_COUNTRY,
        mobile: "",
        email: "",
        details: "",
        consent: false,
      });

      setErrors({});
    } catch (error) {
      console.error("Error submitting lead:", error);
      setSubmitError(
        "We couldn't submit your enquiry. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  /* the thank-you takes the form's place, so the focus goes there too */
  const thanksRef = useRef(null);
  useEffect(() => {
    if (!submitted) return;
    thanksRef.current?.focus({ preventScroll: true });
    thanksRef.current?.scrollIntoView({ block: "center" });
  }, [submitted]);

  /* what an <input> needs to belong to its <Field> */
  const text = (name) => ({
    id: `lead-${name}`,
    name,
    value: formData[name],
    onChange: handleChange,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `lead-${name}-error` : undefined,
  });

  return (
    <main className={`bg-background ${PAD} pb-20 pt-8 md:pb-28 md:pt-14`}>
      <div className={`${INNER} grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:grid-rows-[auto_1fr] lg:gap-y-10`}>
        <header>
          <h1 className="text-[30px] font-bold leading-[1.08] text-foreground sm:text-[38px] lg:text-[44px]" style={DISPLAY}>
            Tell us what you want <span className={`${THIN} whitespace-nowrap`}>to build.</span>
          </h1>
          <p className="mt-4 max-w-[460px] text-[16px] leading-[1.6] text-muted-foreground md:text-[17px]">
            A few details are enough. We will come back with the right approach, whether it is a virtual tour, an
            interactive map, an AI workflow or custom software.
          </p>
        </header>

        {/* the form */}
        <section
          id="enquiry-form"
          aria-label="Project enquiry"
          className="rounded-[24px] bg-neutral-100 p-5 sm:p-8 md:rounded-[28px] lg:row-span-2 lg:p-10"
        >
          {submitted ? (
            <div
              ref={thanksRef}
              tabIndex={-1}
              role="status"
              className="flex h-full min-h-[420px] flex-col items-center justify-center text-center outline-none"
            >
              <span className="flex size-16 items-center justify-center rounded-full bg-lumen text-lumen-foreground">
                <Check aria-hidden strokeWidth={2.6} className="size-7" />
              </span>
              <p className="mt-6 text-[26px] font-bold leading-[1.12] text-foreground sm:text-[32px]" style={DISPLAY}>
                Thank you. We have it.
              </p>
              <p className="mt-3 max-w-sm text-[16px] leading-[1.6] text-muted-foreground">
                Our team will get back to you within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-7 text-[15px] font-medium text-foreground underline underline-offset-4"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
              <fieldset className="min-w-0 sm:col-span-2">
                <legend className="text-[20px] font-bold leading-[1.2] text-foreground md:text-[22px]" style={DISPLAY}>
                  What do you need?
                </legend>
                <div className="mt-4 flex flex-wrap gap-2">
                  {SOLUTIONS.map((name) => (
                    <label key={name} className="cursor-pointer">
                      <input
                        type="radio"
                        name="solutionType"
                        value={name}
                        checked={formData.solutionType === name}
                        onChange={handleChange}
                        className="peer sr-only"
                      />
                      <span className="flex min-h-11 items-center rounded-full bg-background px-4 py-2 text-[14px] font-medium leading-[1.3] text-foreground transition-colors hover:bg-lumen/35 peer-checked:bg-lumen peer-checked:text-lumen-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-foreground">
                        {name}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <p className="mt-4 text-[20px] font-bold leading-[1.2] text-foreground sm:col-span-2 md:text-[22px]" style={DISPLAY}>
                Where can we reach you?
              </p>

              <Field id="lead-name" label="Full name" required error={errors.name}>
                <Input {...text("name")} autoComplete="name" placeholder="Your full name" className={fieldClass(Boolean(errors.name))} />
              </Field>
              <Field id="lead-email" label="Email" required error={errors.email}>
                <Input
                  {...text("email")}
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  className={fieldClass(Boolean(errors.email))}
                />
              </Field>

              <div className="min-w-0 sm:col-span-2">
                <PhoneField
                  id="lead-mobile"
                  country={formData.country}
                  number={formData.mobile}
                  onCountryChange={(country) => {
                    setFormData((p) => ({ ...p, country }));
                    setErrors((p) => ({ ...p, mobile: "" }));
                  }}
                  onNumberChange={(mobile) => {
                    setFormData((p) => ({ ...p, mobile }));
                    setErrors((p) => ({ ...p, mobile: "" }));
                  }}
                  error={errors.mobile}
                  labelClass={LABEL}
                />
              </div>

              <Field id="lead-company" label="Company">
                <Input {...text("company")} autoComplete="organization" placeholder="Company or brand" className={FIELD} />
              </Field>
              <Field id="lead-designation" label="Designation">
                <Input
                  {...text("designation")}
                  autoComplete="organization-title"
                  placeholder="Founder, manager, etc."
                  className={FIELD}
                />
              </Field>

              <Field id="lead-details" label="About the project" className="sm:col-span-2">
                <Textarea
                  {...text("details")}
                  placeholder="Location, size, timeline, and anything you have seen and liked"
                  className={TEXTAREA}
                />
              </Field>

              <div className="sm:col-span-2">
                <ConsentCheckbox
                  id="lead-consent"
                  checked={formData.consent}
                  onChange={(consent) => {
                    setFormData((p) => ({ ...p, consent }));
                    setErrors((p) => ({ ...p, consent: "" }));
                  }}
                  error={errors.consent}
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex h-14 w-full items-center justify-center gap-2 rounded-full bg-lumen px-8 text-[16px] font-semibold text-lumen-foreground outline-offset-4 focus-visible:outline-2 focus-visible:outline-foreground disabled:opacity-60 sm:w-auto"
                >
                  {isSubmitting ? "Sending..." : "Send enquiry"}
                  <ArrowUpRight
                    aria-hidden
                    strokeWidth={2.6}
                    className="size-5 transition-[rotate] duration-300 group-hover:rotate-45 motion-reduce:transition-none"
                  />
                </button>
                {submitError ? (
                  <p role="alert" className={`mt-3 ${ERROR_TEXT}`}>
                    {submitError}
                  </p>
                ) : null}
                <p className="mt-4 text-[13px] leading-[1.6] text-muted-foreground">
                  We never share your details with third parties.
                </p>
              </div>
            </form>
          )}
        </section>

        {/* what happens next */}
        <aside>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] md:rounded-[28px]">
            <Image
              src="/to.jpg"
              alt="A person's face lit by a screen in the dark"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover"
            />
          </div>

          <h2 className="mt-8 text-[22px] font-bold leading-[1.15] text-foreground md:text-[26px]" style={DISPLAY}>
            What happens next
          </h2>
          <ol className="mt-5 space-y-5">
            {NEXT_STEPS.map(([title, line], i) => (
              <li key={title} className="flex gap-4">
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lumen text-[14px] font-bold text-lumen-foreground"
                >
                  {i + 1}
                </span>
                <span>
                  <span className="block text-[16px] font-semibold text-foreground">{title}</span>
                  <span className="mt-0.5 block text-[15px] leading-[1.55] text-muted-foreground">{line}</span>
                </span>
              </li>
            ))}
          </ol>

          <h2 className="mt-10 text-[22px] font-bold leading-[1.15] text-foreground md:text-[26px]" style={DISPLAY}>
            Rather talk now?
          </h2>
          <div className="mt-4 flex flex-col items-start gap-3 text-[16px] font-medium text-foreground">
            <a href="tel:+918660449970" className="inline-flex items-center gap-3 underline-offset-4 hover:underline">
              <Phone aria-hidden className="size-[18px]" />
              +91 86604 49970
            </a>
            <a href="mailto:info@luminexa.in" className="inline-flex items-center gap-3 underline-offset-4 hover:underline">
              <Mail aria-hidden className="size-[18px]" />
              info@luminexa.in
            </a>
          </div>
          <p className="mt-6 text-[15px] leading-[1.6] text-muted-foreground">
            Not sure what you need yet? Look through our{" "}
            <Link href="/services" className="font-medium text-foreground underline underline-offset-4">
              services
            </Link>{" "}
            or{" "}
            <Link href="/case-studies" className="font-medium text-foreground underline underline-offset-4">
              case studies
            </Link>
            .
          </p>
        </aside>
      </div>

      <div className={`${INNER} mt-14 md:mt-20`}>
        <CtaBar
          title="Want to look around"
          thin="first?"
          text="See the maps, tours, apps and platforms we have already delivered."
          href="/portfolio"
          label="View our work"
        />
      </div>
    </main>
  );
};

export default GetStartedPage;

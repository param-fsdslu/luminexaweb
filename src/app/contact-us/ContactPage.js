"use client";

/**
 * /contact-us: the direct lines and the office on the left, a short message form
 * on the right (on a phone the form comes straight after the title). It is made
 * of the same parts as /getstarted, which asks for more about a project.
 *
 * A sent message goes to the CRM's `contactUs` collection: the field names and the
 * shape of that record are the CRM's, so don't change them here alone.
 */

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ArrowUpRight, Briefcase, Check, LifeBuoy, Mail, Phone } from "lucide-react";
import { db } from "@/firebase";
import { getTrackingIds, trackConversion } from "@/lib/siteAnalytics";
import PhoneField, {
  DEFAULT_COUNTRY,
  countryByIso,
  toE164,
  validatePhone,
} from "@/components/forms/PhoneField";
import { ERROR_TEXT, LABEL, fieldClass, textareaClass } from "@/components/forms/fieldStyles";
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
const H2 = "text-[19px] font-bold leading-[1.2] text-foreground md:text-[21px]";

const ADDRESS = "No. 3895, 80 Feet Rd, 1st Phase Girinagar, VHBCS Layout, BSK, Bengaluru, Karnataka 560050";
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

const CALL = { icon: Phone, label: "Call us", value: "+91 86604 49970", href: "tel:+918660449970" };
const EMAILS = [
  { icon: Mail, label: "Sales & enquiries", value: "sales@luminexa.in", href: "mailto:sales@luminexa.in" },
  { icon: LifeBuoy, label: "Support", value: "support@luminexa.in", href: "mailto:support@luminexa.in" },
  { icon: Briefcase, label: "Careers", value: "careers@luminexa.in", href: "mailto:careers@luminexa.in" },
];

/* one direct line, all of it the link */
const Line = ({ icon: Icon, label, value, href, round = "bg-white text-foreground", className = "" }) => (
  <a
    href={href}
    className={`group flex min-w-0 items-center gap-4 outline-offset-4 focus-visible:outline-2 focus-visible:outline-foreground ${className}`}
  >
    <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${round}`}>
      <Icon aria-hidden className="size-[17px]" />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block text-[13px] leading-[1.4] opacity-70">{label}</span>
      <span className="mt-0.5 block text-[15px] font-semibold leading-[1.35] tracking-[-0.01em] sm:text-[16px]" style={{ fontFamily: DISPLAY.fontFamily }}>
        {value}
      </span>
    </span>
    <ArrowUpRight
      aria-hidden
      strokeWidth={2.2}
      className="size-[18px] shrink-0 transition-[rotate] max-[339px]:hidden duration-300 group-hover:rotate-45 motion-reduce:transition-none"
    />
  </a>
);

/* one labelled field, with its error */
const Field = ({ id, label, error, className = "", children }) => (
  <div className={`min-w-0 space-y-1.5 ${className}`}>
    <label htmlFor={id} className={LABEL}>
      {label} <span className="text-destructive">*</span>
    </label>
    {children}
    {error ? (
      <p id={`${id}-error`} className={ERROR_TEXT}>
        {error}
      </p>
    ) : null}
  </div>
);

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    /* Dial code and national number are tracked separately — see PhoneField. */
    country: DEFAULT_COUNTRY,
    mobile: "",
    message: "",
    /* Never pre-ticked — a pre-checked box is not consent. */
    consent: false,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    const phoneError = validatePhone(form.country, form.mobile);
    if (phoneError) newErrors.mobile = phoneError;

    if (!form.message.trim()) newErrors.message = "Message is required";

    if (!form.consent) {
      newErrors.consent =
        "Please accept the Terms & Conditions and Privacy Policy to continue";
    }

    return newErrors;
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

      await addDoc(collection(db, "contactUs"), {
        name: form.name.trim(),
        email: form.email.trim(),
        /* Full dialable number, plus the parts so the code can be filtered on. */
        phone: toE164(form.country, form.mobile),
        phoneCountry: form.country,
        phoneDialCode: countryByIso(form.country).dial,
        phoneNumber: form.mobile.trim(),
        message: form.message.trim(),
        /* Auditable record of what was agreed to, and when. */
        consentAccepted: true,
        consentAcceptedAt: serverTimestamp(),
        consentText: CONSENT_TEXT,
        consentVersion: CONSENT_VERSION,
        consentDocuments: CONSENT_DOCS,
        status: "new",
        source: "website contact page",
        /* Joins this enquiry to its browsing session, so the CRM can show the
           pages and campaign that produced it next to the message itself. */
        ...getTrackingIds(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      trackConversion("contact_form", { page: "/contact-us" });

      setSubmitted(true);
      setForm({
        name: "",
        email: "",
        country: DEFAULT_COUNTRY,
        mobile: "",
        message: "",
        consent: false,
      });
      setErrors({});
    } catch (error) {
      console.error("Error submitting contact form:", error);
      setSubmitError(
        "We couldn't send your message. Please check your connection and try again."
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
    id: `contact-${name}`,
    name,
    value: form[name],
    onChange: handleChange,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <main className={`bg-background ${PAD} pb-20 pt-8 md:pb-28 md:pt-14`}>
      <div className={`${INNER} grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:grid-rows-[auto_1fr] lg:gap-y-10`}>
        <header>
          <h1 className="text-[28px] font-bold leading-[1.1] text-foreground sm:text-[34px] lg:text-[38px]" style={DISPLAY}>
            Let&apos;s talk about <span className={`${THIN} whitespace-nowrap`}>your idea.</span>
          </h1>
          <p className="mt-3.5 max-w-[420px] text-[15px] leading-[1.6] text-muted-foreground [text-wrap:balance]">
            Write, call or visit us in Bengaluru. We usually reply within 24 hours.
          </p>
        </header>

        {/* the form */}
        <section
          id="contact-form"
          aria-label="Send us a message"
          className="scroll-mt-24 rounded-[24px] bg-neutral-100 p-5 sm:p-8 md:rounded-[28px] lg:row-span-2 lg:p-10"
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
                Thank you. Message sent.
              </p>
              <p className="mt-3 max-w-sm text-[16px] leading-[1.6] text-muted-foreground">
                Our team will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-7 text-[15px] font-medium text-foreground underline underline-offset-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-x-4 gap-y-5 sm:grid-cols-2 lg:h-full lg:grid-rows-[auto_auto_auto_1fr_auto_auto]">
              <h2 className={`${H2} sm:col-span-2`} style={DISPLAY}>
                Send us a message
              </h2>

              <Field id="contact-name" label="Full name" error={errors.name}>
                <Input {...text("name")} autoComplete="name" placeholder="Your full name" className={fieldClass(Boolean(errors.name))} />
              </Field>
              <Field id="contact-email" label="Email" error={errors.email}>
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
                  id="contact-mobile"
                  country={form.country}
                  number={form.mobile}
                  onCountryChange={(country) => {
                    setForm((p) => ({ ...p, country }));
                    setErrors((p) => ({ ...p, mobile: "" }));
                  }}
                  onNumberChange={(mobile) => {
                    setForm((p) => ({ ...p, mobile }));
                    setErrors((p) => ({ ...p, mobile: "" }));
                  }}
                  error={errors.mobile}
                  labelClass={LABEL}
                />
              </div>

              <Field id="contact-message" label="Message" error={errors.message} className="sm:col-span-2 lg:flex lg:flex-col">
                <Textarea
                  {...text("message")}
                  placeholder="What would you like to talk about?"
                  className={`${textareaClass(Boolean(errors.message))} lg:flex-1`}
                />
              </Field>

              <div className="sm:col-span-2">
                <ConsentCheckbox
                  id="contact-consent"
                  checked={form.consent}
                  onChange={(consent) => {
                    setForm((p) => ({ ...p, consent }));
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
                  {isSubmitting ? "Sending..." : "Send message"}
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
                  Your details are used only to answer your message.
                </p>
              </div>
            </form>
          )}
        </section>

        {/* the direct lines, and the office */}
        <address className="flex flex-col gap-3 not-italic">
          <Line {...CALL} round="bg-[#0c0e0d] text-lumen" className="rounded-[22px] bg-lumen px-5 py-4 text-lumen-foreground" />
          <div className="divide-y divide-black/[0.07] rounded-[22px] bg-neutral-100 px-5 text-foreground">
            {EMAILS.map((line) => (
              <Line key={line.href} {...line} className="py-3.5" />
            ))}
          </div>

          <a
            href={MAP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Get directions to our registered office: ${ADDRESS}`}
            className="group relative flex min-h-[320px] flex-1 lg:min-h-[270px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#0c0e0d] p-5 text-white outline-offset-4 focus-visible:outline-2 focus-visible:outline-foreground sm:p-7"
          >
            <Image
              src="/assets/immersive/project-surroundings-pin.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover object-[50%_72%] transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
            />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/75 to-transparent" />
            <span className="relative block text-[18px] font-bold leading-[1.2] md:text-[20px]" style={DISPLAY}>
              Registered office
            </span>
            <span className="relative mt-1.5 block max-w-[360px] text-[14px] leading-[1.55] text-white/85">{ADDRESS}</span>
            <span className="relative mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-lumen">
              Get directions
              <ArrowUpRight aria-hidden strokeWidth={2.4} className="size-[18px]" />
            </span>
          </a>
        </address>
      </div>

      <div className={`${INNER} mt-14 md:mt-20`}>
        <CtaBar
          title="Have a project"
          thin="in mind?"
          text="Tell us what you want to build, and we will come back with a proposal."
          href="/getstarted"
          label="Get started"
        />
      </div>
    </main>
  );
};

export default ContactPage;

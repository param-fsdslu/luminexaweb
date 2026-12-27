/**
 * The Luminexa logo animation (luminexa-logo-extrude.js), kept as text: Loader
 * writes it into the page's HTML, so it plays before any other script arrives.
 * Two things are added to the original: speed="1.6" plays it that much faster,
 * and el.clock, a function giving the seconds gone by, can lead it.
 */
export const LOGO_SECONDS = 3.75; // its length at speed 1 (END below)

export const LOGO_SCRIPT = String.raw`/*! Luminexa animated logo (extrude). No dependencies.
 *  Load this file with a script tag, then place a <luminexa-logo> element where the logo should appear.
 *  Black logo by default, transparent background. grid="off" hides the site grid. el.replay() plays it again.
 */
(function(){
'use strict';
var WORD="M846.3,1343.5V1516.7c0,1.4,0,2.8,0,4.2v.1q-.12,7.1-.68,13.8a168.1,168.1,0,0,1-9,43.5,124.3,124.3,0,0,1-30.8,48.2c-15,14.5-34.9,25-58,31.5-18.3,5.1-38.6,7.7-60,7.7H267.4v-321.9h107.2V1578.3H540.1q-9.7-27-9.7-61.6V1343.5H640.6v170q0,36,13,51.1a41.8,41.8,0,0,0,22.5,13.7,54.1,54.1,0,0,0,12.6,1.4,55.5,55.5,0,0,0,12.8-1.4,41.1,41.1,0,0,0,22.5-13.7q12.8-15.1,12.8-51.1v-170Z M1264.7,1343.6v271.2a50.8,50.8,0,0,1-50.9,50.9h0a50.9,50.9,0,0,1-50.9-50.9V1343.7Z M1127.8,1665.5 L1030.1,1665.5 L1029.3,1514.9 L960.8,1630.2 L914,1630.2 L881.4,1577.7 L881.4,1417.5 L938.9,1511.2 L1038.6,1343.5 L1126.9,1343.5 L1127.8,1665.5Z M2542.8,1343.7l-189.8,322h379.6Zm0,261.9a50.5,50.5,0,1,1,35.7-14.8A50.3,50.3,0,0,1,2542.8,1605.6Z M2230.5,1501l118.3-156.8H2229.9l-59.1,81.3-56.9-81.3H1987.3L2105.9,1504.9,2049,1579.8H1855q-24.2-.33-41.8-9.2a64.6,64.6,0,0,1-28.1-26.3,69.8,69.8,0,0,1-6.6-16h232.9c.38-4.3.78-9.1,1.2-14.2s.6-9.7.6-13.6q0-53.2-23.1-90.5a149.4,149.4,0,0,0-62.1-56.5q-39.1-19.2-86.4-19.2-50.3,0-90.5,21t-63,58.6q-22.8,37.6-22.8,85.5t23.4,85.5q23.4,37.6,65.7,59.2t99.1,21.6h252.2l61.3-84.1,57.6,84.1H2353Zm-446.9-52.8a60.2,60.2,0,0,1,23.4-25.2q15.1-8.8,35.2-8.9t35.2,8.9a62.6,62.6,0,0,1,23.7,24.9,66.7,66.7,0,0,1,7,21.3H1776.8A73.6,73.6,0,0,1,1783.6,1448.2Z M1647.6,1505.3v160.4h-111v-156a59.7,59.7,0,0,0-60.7-59.7c-32.7.55-58.7,27.9-58.7,60.7v155h-111V1505.3a170.7,170.7,0,0,1,170.7-170.7h0A170.7,170.7,0,0,1,1647.6,1505.3Z",SUBS=[[267,2654,"M 846.3,1343.5 L 846.3,1516.7 C 846.3,1518.1 846.3,1519.5 846.3,1520.9 L 846.3,1521 Q 846.2,1528.1 845.6,1534.8 A 168.1,168.1 0 0,1 836.6,1578.3 A 124.3,124.3 0 0,1 805.8,1626.5 C 790.8,1641 770.9,1651.5 747.8,1658 C 729.5,1663.1 709.2,1665.7 687.8,1665.7 L 267.4,1665.7 L 267.4,1343.8 L 374.6,1343.8 L 374.6,1578.3 L 540.1,1578.3 Q 530.4,1551.3 530.4,1516.7 L 530.4,1343.5 L 640.6,1343.5 L 640.6,1513.5 Q 640.6,1549.5 653.6,1564.6 A 41.8,41.8 0 0,0 676.1,1578.3 A 54.1,54.1 0 0,0 688.7,1579.7 A 55.5,55.5 0 0,0 701.5,1578.3 A 41.1,41.1 0 0,0 724,1564.6 Q 736.8,1549.6 736.9,1513.5 L 736.9,1343.5 L 846.3,1343.5"],[881,1369,"M 1127.8,1665.5 L 1030.1,1665.5 L 1029.3,1514.9 L 960.8,1630.2 L 914,1630.2 L 881.4,1577.7 L 881.4,1417.5 L 938.9,1511.2 L 1038.6,1343.5 L 1126.9,1343.5 L 1127.8,1665.5"],[1163,806,"M 1264.7,1343.6 L 1264.7,1614.8 A 50.8,50.8 0 0,1 1213.8,1665.7 L 1213.8,1665.7 A 50.9,50.9 0 0,1 1163,1614.8 L 1163,1343.7 L 1264.7,1343.6"],[1306,1580,"M 1647.6,1505.3 L 1647.6,1665.7 L 1536.6,1665.7 L 1536.6,1509.7 A 59.7,59.7 0 0,0 1475.9,1450 C 1443.1,1450.5 1417.2,1477.9 1417.2,1510.6 L 1417.2,1665.6 L 1306.2,1665.6 L 1306.2,1505.3 A 170.7,170.7 0 0,1 1476.9,1334.6 L 1476.9,1334.6 A 170.7,170.7 0 0,1 1647.6,1505.3"],[1665,3105,"M 2230.5,1501 L 2348.8,1344.3 L 2229.9,1344.3 L 2170.8,1425.6 L 2113.9,1344.3 L 1987.3,1344.3 L 2105.9,1504.9 L 2049,1579.8 L 1855,1579.8 Q 1830.8,1579.5 1813.2,1570.7 A 64.6,64.6 0 0,1 1785.1,1544.4 A 69.8,69.8 0 0,1 1778.5,1528.4 L 2011.4,1528.4 C 2011.8,1524 2012.2,1519.3 2012.6,1514.2 C 2013,1509 2013.2,1504.5 2013.2,1500.5 Q 2013.2,1447.3 1990.1,1410 A 149.4,149.4 0 0,0 1928,1353.5 Q 1888.9,1334.3 1841.6,1334.3 Q 1791.3,1334.3 1751.1,1355.3 Q 1710.8,1376.3 1688.1,1413.9 Q 1665.3,1451.4 1665.3,1499.4 Q 1665.3,1547.3 1688.6,1584.9 Q 1712,1622.4 1754.3,1644 Q 1796.6,1665.6 1853.4,1665.6 L 2105.6,1665.6 L 2167,1581.5 L 2224.6,1665.6 L 2353,1665.6 L 2230.5,1501"],[1777,321,"M 1783.6,1448.2 A 60.2,60.2 0 0,1 1807,1423 Q 1822.1,1414.2 1842.2,1414.2 Q 1862.3,1414.2 1877.4,1423 A 62.6,62.6 0 0,1 1901.1,1447.9 A 66.7,66.7 0 0,1 1908.1,1469.2 L 1776.8,1469.2 A 73.6,73.6 0 0,1 1783.6,1448.2 L 1783.6,1448.2"],[2353,1129,"M 2542.8,1343.7 L 2353,1665.7 L 2732.6,1665.7 L 2542.8,1343.7"],[2492,319,"M 2542.8,1605.6 A 50.5,50.5 0 1,1 2578.5,1590.8 A 50.3,50.3 0 0,1 2542.8,1605.6 L 2542.8,1605.6"]];
var VIEW=[50,924.5,2900,1160],END=3.75;
var fill,subs;
function cl(x){return x<0?0:x>1?1:x}
function seg(t,a,b){return cl((t-a)/(b-a))}
function io(x,n){n=n||4;return x<.5?.5*Math.pow(2*x,n):1-.5*Math.pow(2-2*x,n)}
function mix(a,b,k){return a+(b-a)*k}
function draw(c,W,H,t,white,grid,v){
  v=v||VIEW;
  if(!fill){fill=new Path2D(WORD);subs=SUBS.map(function(s){return[s[0],s[1],new Path2D(s[2])]})}
  var s=Math.min(W/v[2],H/v[3]),ox=(W-v[2]*s)/2-v[0]*s,oy=(H-v[3]*s)/2-v[1]*s;
  var ink=white?'255,255,255':'0,0,0';
  var cam=io(seg(t,2.35,3.7)),th=57*(1-cam)*Math.PI/180,ph=-27*(1-cam)*Math.PI/180,up=io(seg(t,1.25,2.3)),h=330*up;
  var cy=mix(1504.5+130*seg(t,1.25,2.3),1504.5,cam);
  var A=Math.cos(ph),B=Math.sin(ph)*Math.cos(th),C=-Math.sin(ph),D=Math.cos(ph)*Math.cos(th),st=Math.sin(th);
  function M(z){c.setTransform(s*A,s*B,s*C,s*D,ox+s*(1500-A*1500-C*1504.5),oy+s*(cy-B*1500-D*1504.5-z*st))}
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);
  c.lineJoin='round';
  var go=1-io(seg(t,2.3,3.1)),g=io(seg(t,.1,1)),i,k,x,y;
  if(grid&&go>0&&g>0){
    M(0);c.beginPath();
    for(i=-9;i<=9;i++){x=1500+i*322;y=1504.5+i*322;
      c.moveTo(x,1504.5-2900*g);c.lineTo(x,1504.5+2900*g);c.moveTo(1500-2900*g,y);c.lineTo(1500+2900*g,y)}
    c.setTransform(1,0,0,1,0,0);
    c.lineWidth=Math.max(1,3*s);c.strokeStyle='rgba('+ink+','+(white?.15:.13)*go+')';c.stroke();
    // soften the grid towards the edges so no hard cut shows on the page
    c.globalCompositeOperation='destination-in';c.save();c.translate(W/2,H/2);c.scale(W/2,H/2);
    var rg=c.createRadialGradient(0,0,.35,0,0,1);rg.addColorStop(0,'#000');rg.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=rg;c.fillRect(-1,-1,2,2);c.restore();c.globalCompositeOperation='source-over';
  }
  var n=Math.min(150,Math.ceil(h*st*s/.9));
  for(i=0;i<n;i++){k=Math.pow(i/n,1.3);k=Math.round(white?mix(26,112,k):mix(226,120,k));
    M(h*i/n);c.fillStyle='rgb('+k+','+k+','+k+')';c.fill(fill)}
  var f=io(seg(t,1.15,1.6),2);
  M(h);
  if(f>0){c.fillStyle='rgba('+ink+','+f+')';c.fill(fill)}
  if(f<1){c.lineWidth=Math.max(7,1.2/s);c.strokeStyle='rgb('+ink+')';
    subs.forEach(function(q){var a=.4+(q[0]-267)/2300*.35,k=io(seg(t,a,a+.85),3);
      if(k>0){c.setLineDash([q[1]*k,q[1]*1.2]);c.stroke(q[2])}});c.setLineDash([])}
}
class LuminexaLogo extends HTMLElement{
  static get observedAttributes(){return['theme','grid']}
  attributeChangedCallback(){if(this._c)this._paint()}
  connectedCallback(){
    var me=this;
    if(!this._c){
      var r=this.attachShadow({mode:'open'});
      r.innerHTML='<style>:host{display:block;width:100%;max-width:900px;aspect-ratio:5/2}canvas{display:block;width:100%;height:100%}</style><canvas></canvas>';
      this._c=r.querySelector('canvas');this._t=0;
    }
    if(!this.hasAttribute('role'))this.setAttribute('role','img');
    if(!this.hasAttribute('aria-label'))this.setAttribute('aria-label','Luminexa');
    this._ro=new ResizeObserver(function(){me._size()});this._ro.observe(this);
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){this._t=END;this._size();return}
    this._io=new IntersectionObserver(function(e){
      if(e[e.length-1].isIntersecting){me._io.disconnect();me.replay()}},{threshold:.4});
    this._io.observe(this);
  }
  disconnectedCallback(){cancelAnimationFrame(this._f);if(this._ro)this._ro.disconnect();if(this._io)this._io.disconnect()}
  _size(){var b=this.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2),w=Math.round(b.width*d),h=Math.round(b.height*d);
    if(w&&h&&(w!==this._c.width||h!==this._c.height)){this._c.width=w;this._c.height=h}this._paint()}
  _paint(){if(this._c.width)draw(this._c.getContext('2d'),this._c.width,this._c.height,this._t,this.getAttribute('theme')==='white',this.getAttribute('grid')!=='off')}
  replay(){var me=this,t0;cancelAnimationFrame(this._f);
    (function step(n){if(n!==undefined){if(t0===undefined)t0=n;me._t=Math.min((me.clock?me.clock():(n-t0)/1000)*(+me.getAttribute('speed')||1),END);me._paint()}
      if(n===undefined||me._t<END)me._f=requestAnimationFrame(step);else me.dispatchEvent(new CustomEvent('finish'))})()}
}
LuminexaLogo.draw=draw;
if(!customElements.get('luminexa-logo'))customElements.define('luminexa-logo',LuminexaLogo);
})();`;

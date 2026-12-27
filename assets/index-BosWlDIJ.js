(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`badhq:v1`,t={currency:function(){let e=typeof navigator<`u`&&navigator.language||`en-US`,t={cs:`CZK`,sk:`EUR`,de:`EUR`,fr:`EUR`,es:`EUR`,it:`EUR`,nl:`EUR`,fi:`EUR`,pt:`EUR`,pl:`PLN`,hu:`HUF`,sv:`SEK`,da:`DKK`,nb:`NOK`,ja:`JPY`,"en-GB":`GBP`,"en-CA":`CAD`,"en-AU":`AUD`,"en-IN":`INR`,"pt-BR":`BRL`};return t[e]||t[e.split(`-`)[0]]||`USD`}(),theme:`auto`};function n(){return{version:1,settings:{...t},habits:[]}}function r(e,t=0){let n=Number(e);return Number.isFinite(n)&&n>=0?n:t}function i(e){let t=Date.now(),n=(Array.isArray(e.relapses)?e.relapses:[]).map(e=>({at:r(e.at,t),streakMs:r(e.streakMs),note:String(e.note||``).slice(0,200)})),i=n.slice(0,-200);return{id:String(e.id||l()),category:String(e.category||`custom`),name:String(e.name||`Unnamed habit`).slice(0,60),icon:String(e.icon||`custom`),color:String(e.color||`#C6F432`),start:r(e.start,t),createdAt:r(e.createdAt,t),perWeek:r(e.perWeek),moneyPerWeek:r(e.moneyPerWeek),minutesPerWeek:r(e.minutesPerWeek),reason:String(e.reason||``).slice(0,500),bestStreakMs:r(e.bestStreakMs),olderCleanMs:i.reduce((e,t)=>e+t.streakMs,r(e.olderCleanMs)),relapses:n.slice(-200)}}function a(e){return!e||typeof e!=`object`?n():{version:1,settings:{...t,...e.settings||{}},habits:Array.isArray(e.habits)?e.habits.map(i):[]}}var o=function(){try{let t=localStorage.getItem(e);return t?a(JSON.parse(t)):n()}catch{return n()}}(),s=new Set;function c(){try{localStorage.setItem(e,JSON.stringify(o))}catch(e){console.error(`Could not save data`,e)}s.forEach(e=>e(o))}function l(){return typeof crypto<`u`&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2,10)}function u(){return o}function d(e){return s.add(e),()=>s.delete(e)}function f(e){return o.habits.find(t=>t.id===e)}function p(e,t){o={...o,habits:o.habits.map(n=>n.id===e?i({...n,...t,id:e}):n)},c()}function m(e,t=Date.now(),n=``){let r=f(e);if(!r)return;let i=Math.max(Math.min(t,Date.now()),0),a=Math.max(0,i-r.start);p(e,{start:i,bestStreakMs:Math.max(r.bestStreakMs,a),relapses:[...r.relapses,{at:i,streakMs:a,note:n}]})}function h(e){o={...o,settings:{...o.settings,...e}},c()}function g(){return JSON.stringify({app:`bad-hq`,exportedAt:new Date().toISOString(),...o},null,2)}function _(e){let t=JSON.parse(e);if(!t||!Array.isArray(t.habits))throw Error(`This does not look like a Bad HQ backup.`);return o=a(t),c(),o.habits.length}var v=[],y=()=>{};function b(){return location.hash.replace(/^#/,``)||`/`}function x(e=b()){for(let[t,n,r]of v){let i=e.match(t);if(i)return{view:n,params:i.slice(1),opts:r||{}}}return null}function S(){return history.state&&history.state.idx||0}function C(e,{replace:t=!1}={}){if(e===b()&&!t)return;let n={idx:t?S():S()+1};t?history.replaceState(n,``,`#`+e):history.pushState(n,``,`#`+e),y()}function w(e=`/`){S()>0?history.back():C(e,{replace:!0})}var ee=60,te=600,ne={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};function T(e){return String(e??``).replace(/[&<>"']/g,e=>ne[e])}function E(e){document.querySelectorAll(`.toast`).forEach(e=>e.remove());let t=document.createElement(`div`);t.className=`toast`,t.setAttribute(`role`,`status`),t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),2700)}var D=null;function O(){return D?(D(null),!0):!1}function re({title:e,text:t=``,body:n=``,actions:r=[],accent:i}){return O(),new Promise(a=>{let o=document.createElement(`div`);o.className=`overlay`,o.innerHTML=`
      <div class="sheet box" tabindex="-1" role="dialog" aria-modal="true" aria-label="${T(e)}"
        ${i?`style="--accent:${T(i)}"`:``}>
        <h2>${T(e)}</h2>
        ${t?`<p>${T(t)}</p>`:``}
        ${n}
        <div class="actions">
          ${r.map((e,t)=>`<button class="btn ${e.cls||``}" data-i="${t}" type="button">${T(e.label)}</button>`).join(``)}
        </div>
      </div>`;let s=o.querySelector(`.sheet`),c=e=>{D=null,document.removeEventListener(`keydown`,l),o.remove(),a(e)},l=e=>{e.key===`Escape`&&c(null)};o.addEventListener(`click`,e=>{if(e.target===o)return c(null);let t=e.target.closest(`[data-i]`);t&&c({value:r[Number(t.dataset.i)].value,sheet:s})}),document.addEventListener(`keydown`,l),D=c,document.body.appendChild(o),s.focus({preventScroll:!0})})}async function ie(e,t,{yes:n=`Yes`,no:r=`Cancel`,danger:i=!1}={}){let a=await re({title:e,text:t,actions:[{label:r,value:!1,cls:`ghost`},{label:n,value:!0,cls:i?`danger`:`primary`}]});return!!(a&&a.value)}function k(e){let t=new Date(e),n=e=>String(e).padStart(2,`0`);return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}T${n(t.getHours())}:${n(t.getMinutes())}`}function ae(e){let t=new Date(e).getTime();return Number.isFinite(t)?t:Date.now()}var oe={smoking:`<path d="M2.5 14h13v4h-13z"/><path d="M11.5 14v4"/><path d="M18.5 14v4"/><path d="M21.5 14v4"/><path d="M17 10.5c0-2.5 3-2.5 3-5"/><path d="M20.5 9c0-1.6 1.5-2 1.5-3.5"/>`,vaping:`<rect x="9" y="10" width="6" height="12" rx="2"/><path d="M10.5 10V7.5h3V10"/><path d="M12 17.5v.01"/><path d="M5.5 6a2.2 2.2 0 0 1 2.8-2.4 3 3 0 0 1 5.4-.4 2.4 2.4 0 0 1 4 2.6"/>`,alcohol:`<path d="M7 3h10l-.6 5.5a4.4 4.4 0 0 1-8.8 0z"/><path d="M7.4 7h9.2"/><path d="M12 13v8"/><path d="M8 21h8"/>`,sugar:`<circle cx="12" cy="12" r="4"/><path d="M8.6 10 4 7v10l4.6-3"/><path d="M15.4 10 20 7v10l-4.6-3"/><path d="M10.5 10.5l3 3"/>`,soda:`<path d="M6 8h12l-1.6 13H7.6z"/><path d="M12 8l2.2-6H17"/><path d="M6.6 12.5h10.8"/>`,fastfood:`<path d="M4 11a8 6 0 0 1 16 0z"/><path d="M3 14.5h18"/><path d="M4 18h16v.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5z"/><path d="M9 7.5h.01M13 6.5h.01M15.5 8.5h.01"/>`,coffee:`<path d="M4 9h12v6.5a4.5 4.5 0 0 1-4.5 4.5h-3A4.5 4.5 0 0 1 4 15.5z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 2.5v3.5M12 2.5v3.5"/>`,social:`<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18.5h2"/><path d="M12 14l-2.4-2.3a1.6 1.6 0 0 1 2.4-2.1 1.6 1.6 0 0 1 2.4 2.1z"/>`,gaming:`<path d="M6.5 8h11a4.5 4.5 0 0 1 4.5 4.5v2.2a2.8 2.8 0 0 1-5 1.8L15.4 15H8.6L7 16.5a2.8 2.8 0 0 1-5-1.8v-2.2A4.5 4.5 0 0 1 6.5 8z"/><path d="M7 10.5v3M5.5 12h3"/><path d="M15.5 11.5h.01M18 13h.01"/>`,gambling:`<rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01"/>`,porn:`<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3.5 3.5l17 17"/>`,weed:`<path d="M12 21v-6"/><path d="M12 15c-1.4-3-1.4-8 0-12 1.4 4 1.4 9 0 12z"/><path d="M12 15C9 14 6 11 5 7c4 1 6.5 4 7 8z"/><path d="M12 15c3-1 6-4 7-8-4 1-6.5 4-7 8z"/><path d="M12 15c-2.2.6-5 .4-7.5-1.2M12 15c2.2.6 5 .4 7.5-1.2"/>`,nails:`<path d="M9 22V6.5a3 3 0 0 1 6 0V22"/><path d="M10.6 7a1.4 1.4 0 0 1 2.8 0v2.6h-2.8z"/><path d="M9 14.5h6M9 18h6"/>`,shopping:`<path d="M5 7.5h14L18 21H6z"/><path d="M9 10.5V6.5a3 3 0 0 1 6 0v4"/>`,snooze:`<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M5 3.5 2.5 6M19 3.5 21.5 6"/>`,swearing:`<path d="M3.5 4h17v12H9l-5.5 4.5z"/><path d="M9.5 7.5 8.5 13M13 7.5l-1 5.5M7.5 9.3h6M7 11.3h6"/><path d="M16.5 7.5v3M16.5 13v.01"/>`,binge:`<rect x="3" y="6.5" width="18" height="13" rx="2"/><path d="M8 2.5l4 4 4-4"/><path d="M10.5 10.5v5l4-2.5z"/>`,custom:`<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>`,skull:`<path d="M12 3a8 8 0 0 0-5 14.2V21h10v-3.8A8 8 0 0 0 12 3z"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><path d="M10.5 21v-2.5M13.5 21v-2.5"/>`,pill:`<path d="M10.5 3.5a4.95 4.95 0 0 1 7 7l-7 7a4.95 4.95 0 0 1-7-7z"/><path d="M7 7l7 7"/>`,flame:`<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-2.5 4-2.5 6C10 9.5 9.5 8 9.5 6 7 8.5 5 11.5 5 15a7 7 0 0 0 7 7z"/>`,heart:`<path d="M12 20.5 4 12.7a4.8 4.8 0 0 1 8-5.3 4.8 4.8 0 0 1 8 5.3z"/>`,moon:`<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z"/>`,money:`<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v.01M18 14.5v.01"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,back:`<path d="M15 5l-7 7 7 7"/>`,home:`<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>`,gear:`<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>`,edit:`<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>`,trash:`<path d="M4 7h16"/><path d="M9.5 7V4h5v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v5M14 11v5"/>`,reset:`<path d="M4 4v5h5"/><path d="M5 13a7.5 7.5 0 1 0 2-6l-3 3"/>`,check:`<path d="M4.5 12.5l5 5 10-11"/>`,lock:`<rect x="4.5" y="10.5" width="15" height="10.5" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/><path d="M12 14.5v2.5"/>`,clock:`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,repeat:`<path d="M4 10V8a3 3 0 0 1 3-3h12l-3-3M20 14v2a3 3 0 0 1-3 3H5l3 3"/>`,trophy:`<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5"/><path d="M12 14v4M8 21h8M9.5 18h5"/>`,download:`<path d="M12 4v11M7 10.5l5 5 5-5"/><path d="M4.5 20h15"/>`,upload:`<path d="M12 16V5M7 9.5l5-5 5 5"/><path d="M4.5 20h15"/>`,copy:`<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>`};function A(e,{size:t=24,stroke:n=2,cls:r=``}={}){return`<svg class="ic ${r}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${oe[e]||oe.custom}</svg>`}var se=[`custom`,`smoking`,`vaping`,`alcohol`,`sugar`,`soda`,`fastfood`,`coffee`,`social`,`gaming`,`gambling`,`porn`,`weed`,`nails`,`shopping`,`snooze`,`swearing`,`binge`,`skull`,`pill`,`flame`,`heart`,`moon`,`money`],j={tomato:`#FF6A45`,lime:`#C6F432`,cobalt:`#7B93FF`,sun:`#FFCB2E`,bubble:`#FF8FD6`,mint:`#43E2AE`,violet:`#B79BFF`,sky:`#6FD0FF`,orange:`#FFA03A`,latte:`#E2B07E`},ce=Object.values(j),M=[{id:`smoking`,name:`Smoking`,icon:`smoking`,color:j.tomato,alias:`The Ashtray`},{id:`vaping`,name:`Vaping`,icon:`vaping`,color:j.sky,alias:`The Cloud`},{id:`alcohol`,name:`Alcohol`,icon:`alcohol`,color:j.violet,alias:`The Bottle`},{id:`sugar`,name:`Sweets & sugar`,icon:`sugar`,color:j.bubble,alias:`The Sugar Rush`},{id:`soda`,name:`Soda`,icon:`soda`,color:j.orange,alias:`The Fizz`},{id:`fastfood`,name:`Fast food`,icon:`fastfood`,color:j.sun,alias:`The Drive-Thru`},{id:`coffee`,name:`Caffeine`,icon:`coffee`,color:j.latte,alias:`The Jitters`},{id:`social`,name:`Social media`,icon:`social`,color:j.cobalt,alias:`The Feed`},{id:`gaming`,name:`Gaming`,icon:`gaming`,color:j.mint,alias:`The Grind`},{id:`gambling`,name:`Gambling`,icon:`gambling`,color:j.lime,alias:`The House`},{id:`porn`,name:`Porn`,icon:`porn`,color:j.bubble,alias:`The Tab`},{id:`weed`,name:`Cannabis`,icon:`weed`,color:j.mint,alias:`The Green`},{id:`nails`,name:`Nail biting`,icon:`nails`,color:j.sun,alias:`The Nibbler`},{id:`shopping`,name:`Impulse shopping`,icon:`shopping`,color:j.violet,alias:`The Cart`},{id:`snooze`,name:`Snoozing`,icon:`snooze`,color:j.sky,alias:`The Snooze`},{id:`swearing`,name:`Swearing`,icon:`swearing`,color:j.tomato,alias:`The Potty Mouth`},{id:`binge`,name:`Binge watching`,icon:`binge`,color:j.cobalt,alias:`The Autoplay`},{id:`custom`,name:`Something else`,icon:`custom`,color:j.lime,alias:`The Unknown`}];function le(e){return M.find(t=>t.id===e)||M[M.length-1]}var ue=1e3,de=60*ue*60,N=24*de,P=7*N,F=[{ms:de,label:`First hour`,short:`1H`,rank:`Intake`},{ms:12*de,label:`Half a day`,short:`12H`,rank:`Holding cell`},{ms:N,label:`One day`,short:`1D`,rank:`Locked in`},{ms:3*N,label:`Three days`,short:`3D`,rank:`Detox wing`},{ms:P,label:`One week`,short:`1W`,rank:`Low security`},{ms:2*P,label:`Two weeks`,short:`2W`,rank:`Medium security`},{ms:30*N,label:`One month`,short:`1M`,rank:`High security`},{ms:90*N,label:`Three months`,short:`3M`,rank:`Maximum security`},{ms:180*N,label:`Half a year`,short:`6M`,rank:`Solitary`},{ms:365*N,label:`One year`,short:`1Y`,rank:`The Vault`},{ms:730*N,label:`Two years`,short:`2Y`,rank:`Deep Vault`},{ms:1825*N,label:`Five years`,short:`5Y`,rank:`Buried`},{ms:3650*N,label:`Ten years`,short:`10Y`,rank:`Forgotten`}];function I(e,t=Date.now()){return Math.max(0,t-e.start)}function et(e,t=Date.now()){let n=e.relapses.map(e=>[e.at-e.streakMs,e.at]);t>e.start&&n.push([e.start,t]),n.sort((e,t)=>e[0]-t[0]);let r=e.olderCleanMs,i=-1/0;for(let[e,t]of n)t<=i||(r+=t-Math.max(e,i),i=t);return r}function tt(e){let t=Math.floor(e/ue);return{d:Math.floor(t/86400),h:Math.floor(t%86400/3600),m:Math.floor(t%3600/60),s:t%60}}var L=e=>String(e).padStart(2,`0`);function R(e){let{d:t,h:n,m:r,s:i}=tt(e);return t>=365?`${Math.floor(t/365)}y ${t%365}d`:t>0?`${t}d ${n}h`:n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`}function z(e){let t=0;for(let n of F)e>=n.ms&&t++;let n=t>0?F[t-1]:null,r=F[t]||null,i=n?n.ms:0,a=r?Math.min(1,(e-i)/(r.ms-i)):1;return{level:t,prev:n,next:r,pct:a,rank:n?n.rank:`Booking`}}function nt(e,t){let n=t/P;return{money:e.moneyPerWeek*n,minutes:e.minutesPerWeek*n,avoided:e.perWeek*n}}var B=new Map;function V(e,t){let n=Math.abs(e)<100?2:0,r=t+n;if(!B.has(r))try{B.set(r,new Intl.NumberFormat(void 0,{style:`currency`,currency:t,minimumFractionDigits:n,maximumFractionDigits:n}))}catch{B.set(r,{format:e=>`${e.toFixed(n)} ${t}`})}return B.get(r).format(e)}function H(e){let t=Math.floor(e),n=Math.floor(t/1440),r=Math.floor(t%1440/60),i=t%60;return n>0?`${n}d ${r}h`:r>0?`${r}h ${i}m`:`${i}m`}function U(e){return e<10?e.toFixed(1).replace(/\.0$/,``):Math.floor(e).toLocaleString()}function rt(e,t,n){let r=I(e,n),i=z(r),a=nt(e,et(e,n)),o=[];return e.moneyPerWeek>0&&o.push(`${A(`money`,{size:16})}<b>${T(V(a.money,t))}</b>`),e.minutesPerWeek>0&&o.push(`${A(`clock`,{size:16})}<b>${H(a.minutes)}</b>`),e.perWeek>0&&o.push(`${A(`check`,{size:16})}<b>${U(a.avoided)}×</b>`),`
    <div class="case-clock mono" aria-label="Clean time">${function(e){let{d:t,h:n,m:r,s:i}=tt(e);return`<span>${t}<u>d</u></span><span>${L(n)}<u>h</u></span><span>${L(r)}<u>m</u></span><span>${L(i)}<u>s</u></span>`}(r)}</div>
    <div class="bar ${i.pct>=1?`full`:``}"><i style="--p:${i.pct.toFixed(4)}"></i></div>
    <div class="case-next label">
      <span>${i.next?`Next: ${i.next.label}`:`All levels cleared`}</span>
      <span>${Math.floor(i.pct*100)}%</span>
    </div>
    ${o.length?`<div class="case-chips">${o.map(e=>`<span>${e}</span>`).join(``)}</div>`:``}`}function it(e,t){return`<small>LVL</small><b>${z(I(e,t)).level}</b>`}function at(e,t){let n=0,r=0,i=0;for(let a of e){let e=nt(a,et(a,t));n+=e.money,r+=e.minutes,i+=e.avoided}return{moneySaved:n,minutes:r,avoided:i}}function ot(e,t,n){let r=at(e,n);return`
    <div class="ledger-cell big"><span class="label">Saved so far</span><b class="mono">${T(V(r.moneySaved,t))}</b></div>
    <div class="ledger-cell"><span class="label">Reclaimed</span><b class="mono">${H(r.minutes)}</b></div>
    <div class="ledger-cell"><span class="label">Resisted</span><b class="mono">${U(r.avoided)}×</b></div>`}var st=(e,t)=>`
  <div class="topbar">
    <button class="icon-btn" data-back aria-label="Back">${A(`back`)}</button>
    <div class="title"><span class="label">${T(t)}</span><b>${T(e)}</b></div>
    <span class="spacer"></span>
  </div>`;function ct(e,t){e.innerHTML=`
    ${st(`Book a habit`,`Step 1 of 2`)}
    <p class="intro">What are we locking up? Pick a file, or start a blank one.</p>
    <div class="cat-grid">
      ${M.map((e,t)=>`
        <button class="cat box accent-shadow" data-cat="${e.id}" style="--accent:${e.color};--i:${t}">
          <span class="badge">${A(e.icon,{size:28})}</span>
          <span class="cat-name">${T(e.name)}</span>
        </button>`).join(``)}
    </div>`,e.querySelector(`[data-back]`).onclick=()=>w(`/`),e.querySelectorAll(`[data-cat]`).forEach(e=>{e.onclick=()=>t(e.dataset.cat)})}function lt(e,t,n=1){return`
    <div class="stepper" data-step="${n}">
      <button type="button" data-dec aria-label="Less">−</button>
      <input name="${e}" type="number" inputmode="decimal" min="0" step="any" value="${t}" />
      <button type="button" data-inc aria-label="More">+</button>
    </div>`}function ut(e,{habit:t,categoryId:n,onChangeCategory:r}){let{settings:a}=u(),s=!!t,d=le(t?t.category:n),f=t?{...t}:{category:d.id,name:d.id===`custom`?``:d.name,icon:d.icon,color:d.color,start:Date.now(),perWeek:0,moneyPerWeek:0,minutesPerWeek:0,reason:``},m=Math.floor(f.minutesPerWeek/60),h=Math.round(f.minutesPerWeek%60);e.innerHTML=`
    ${st(s?`Edit case`:`Book a habit`,s?`Case file`:`Step 2 of 2`)}
    <form class="habit-form" novalidate style="--accent:${T(f.color)}">
      <div class="preview box accent-shadow hatch">
        <span class="badge" data-preview-icon>${A(f.icon,{size:34})}</span>
        <div class="preview-text">
          <span class="label">${T(d.id===`custom`?`Unknown subject`:d.alias)}</span>
          <b data-preview-name>${T(f.name||`Name it`)}</b>
        </div>
        ${s?``:`<button type="button" class="swap" data-swap aria-label="Change type">${A(`repeat`,{size:20})}</button>`}
      </div>

      <label class="field">
        <span class="label">What are you quitting?</span>
        <input class="input" name="name" maxlength="60" autocomplete="off" placeholder="e.g. Late-night snacking" value="${T(f.name)}" />
      </label>

      <label class="field">
        <span class="label">Last time you did it</span>
        <input class="input" name="start" type="datetime-local" value="${k(f.start)}" max="${k(Date.now())}" />
      </label>
      <div class="quick">
        <button type="button" data-ago="0">Just now</button>
        <button type="button" data-ago="${N}">Yesterday</button>
        <button type="button" data-ago="${P}">A week ago</button>
        <button type="button" data-ago="${30*N}">A month ago</button>
      </div>

      <div class="q-head"><span class="q-num mono">Q1</span><span>How many times a week do you do it?</span></div>
      ${lt(`perWeek`,f.perWeek)}

      <div class="q-head"><span class="q-num mono">Q2</span><span>How much money does it cost you a week?</span></div>
      <div class="input-wrap">
        <input class="input mono" name="moneyPerWeek" type="number" inputmode="decimal" min="0" step="any" value="${f.moneyPerWeek||``}" placeholder="0" />
        <span class="suffix">${T(a.currency)}</span>
      </div>

      <div class="q-head"><span class="q-num mono">Q3</span><span>How much time does it eat a week?</span></div>
      <div class="two">
        <div class="input-wrap">
          <input class="input mono" name="hours" type="number" inputmode="numeric" min="0" step="1" value="${m||``}" placeholder="0" />
          <span class="suffix">hrs</span>
        </div>
        <div class="input-wrap">
          <input class="input mono" name="minutes" type="number" inputmode="numeric" min="0" max="59" step="1" value="${h||``}" placeholder="0" />
          <span class="suffix">min</span>
        </div>
      </div>

      <div class="estimate box" data-estimate></div>

      <label class="field">
        <span class="label">Why are you quitting? (shown on the case file)</span>
        <textarea class="input" name="reason" maxlength="500" placeholder="Write it to your future self...">${T(f.reason)}</textarea>
      </label>

      <div class="field">
        <span class="label">Mugshot</span>
        <div class="icon-pick">
          ${se.map(e=>`<button type="button" data-icon="${e}" class="${e===f.icon?`on`:``}" aria-label="${e}">${A(e,{size:24})}</button>`).join(``)}
        </div>
      </div>

      <div class="field">
        <span class="label">Colour</span>
        <div class="swatches">
          ${ce.map(e=>`<button type="button" data-color="${e}" class="${e.toLowerCase()===f.color.toLowerCase()?`on`:``}" style="background:${e}" aria-label="Colour ${e}"></button>`).join(``)}
        </div>
      </div>

      <button class="btn primary wide big-submit" type="submit">${A(s?`check`:`lock`,{size:22})}${s?`Save changes`:`Lock it up`}</button>
    </form>`;let g=e.querySelector(`form`),_=g.elements,v=e=>{let t=parseFloat(String(e.value).replace(`,`,`.`));return Number.isFinite(t)&&t>0?t:0},y=()=>({name:_.name.value.trim(),start:Math.min(ae(_.start.value),Date.now()),perWeek:v(_.perWeek),moneyPerWeek:v(_.moneyPerWeek),minutesPerWeek:Math.round(v(_.hours)*60+Math.min(v(_.minutes),59)),reason:_.reason.value.trim(),icon:f.icon,color:f.color}),b=e.querySelector(`[data-estimate]`),x=()=>{let t=y(),n=365/7,r=[];t.moneyPerWeek&&r.push(`<b>${T(V(t.moneyPerWeek*n,a.currency))}</b>`),t.minutesPerWeek&&r.push(`<b>${H(t.minutesPerWeek*n)}</b> of your life`),t.perWeek&&r.push(`<b>${U(t.perWeek*n)}</b> times you won't give in`),b.innerHTML=r.length?`<span class="label">One clean year is worth</span><p>${r.join(` + `)}.</p>`:`<span class="label">Estimate</span><p>Answer the questions above to see what a clean year is worth.</p>`,e.querySelector(`[data-preview-name]`).textContent=t.name||`Name it`};g.addEventListener(`input`,x),x(),e.querySelector(`[data-back]`).onclick=()=>w(s?`/habit/${t.id}`:`/`);let S=e.querySelector(`[data-swap]`);S&&(S.onclick=r),e.querySelectorAll(`.stepper`).forEach(e=>{let t=e.querySelector(`input`),n=e=>{let n=Math.max(0,Math.round((v(t)+e)*10)/10);t.value=n,x()};e.querySelector(`[data-dec]`).onclick=()=>n(-1),e.querySelector(`[data-inc]`).onclick=()=>n(1)}),e.querySelectorAll(`[data-ago]`).forEach(e=>{e.onclick=()=>{_.start.value=k(Date.now()-Number(e.dataset.ago))}}),e.querySelectorAll(`[data-icon]`).forEach(t=>{t.onclick=()=>{f.icon=t.dataset.icon,e.querySelectorAll(`[data-icon]`).forEach(e=>e.classList.toggle(`on`,e===t)),e.querySelector(`[data-preview-icon]`).innerHTML=A(f.icon,{size:34})}}),e.querySelectorAll(`[data-color]`).forEach(t=>{t.onclick=()=>{f.color=t.dataset.color,e.querySelectorAll(`[data-color]`).forEach(e=>e.classList.toggle(`on`,e===t)),g.style.setProperty(`--accent`,f.color)}}),g.addEventListener(`submit`,e=>{e.preventDefault();let n=y();if(!n.name)_.name.focus(),E(`Give it a name first`);else if(s)p(t.id,n),E(`Case updated`),w(`/habit/${t.id}`);else{let e=function(e){let t=i({...e,id:l(),createdAt:Date.now()});return o={...o,habits:[...o.habits,t]},c(),t}({...n,category:d.id});E(`Locked up. Clock is running.`),C(`/habit/${e.id}`,{replace:!0})}})}var dt=[[`d`,`Days`],[`h`,`Hours`],[`m`,`Mins`],[`s`,`Secs`]];function en(e){let t=tt(e);return{d:String(t.d).padStart(2,`0`),h:L(t.h),m:L(t.m),s:L(t.s)}}function tn(e){return[...e].map(e=>`<span class="dg">${e}</span>`).join(``)}function nn(e,t){let n=e.children;n.length===t.length?[...t].forEach((t,r)=>{if(n[r].textContent!==t){let i=document.createElement(`span`);i.className=`dg roll`,i.textContent=t,e.replaceChild(i,n[r])}}):e.innerHTML=tn(t)}function rn(e,t,n){let r=nt(e,et(e)),i=Math.max(e.bestStreakMs,n);return[[`money`,`Money saved`,e.moneyPerWeek>0?V(r.money,t):`—`],[`clock`,`Time reclaimed`,e.minutesPerWeek>0?H(r.minutes):`—`],[`check`,`Times resisted`,e.perWeek>0?U(r.avoided):`—`],[`trophy`,`Best streak`,R(i)]].map(([e,t,n])=>`
      <div class="stat box">
        <span class="stat-ic">${A(e,{size:18})}</span>
        <span class="label">${t}</span>
        <b class="mono">${T(n)}</b>
      </div>`).join(``)}var an=21;function on(e){for(let t of e.querySelectorAll(`.stat b`))t.scrollWidth>t.clientWidth&&(t.style.fontSize=`${an*(t.clientWidth-1)/t.scrollWidth}px`)}function sn(e){let t=z(e);return t.next?`
    <div class="next-head">
      <span class="label">Next: <b>${t.next.label}</b> in ${R(t.next.ms-e)}</span>
      <span class="label">${Math.floor(t.pct*100)}%</span>
    </div>
    <div class="bar"><i style="--p:${t.pct.toFixed(4)}"></i></div>`:`<div class="next-head"><span class="label">Every level cleared</span><span class="label">100%</span></div>
      <div class="bar full"><i style="--p:1"></i></div>`}function cn(e){let t=z(e);return F.map((n,r)=>{let i=e>=n.ms,a=r===t.level;return`
      <li class="rung ${i?`done`:``} ${a?`next`:``}">
        <span class="rung-code mono">${n.short}</span>
        <div class="rung-text">
          <b>${n.label}</b>
          <span class="label">Lvl ${r+1} · ${n.rank}</span>
        </div>
        ${i?`<span class="stamp">Cleared</span>`:a?`<span class="rung-eta mono">${R(n.ms-e)}</span>`:`<span class="rung-lock">${A(`lock`,{size:18})}</span>`}
      </li>`}).join(``)}var W;{let e=W||(W={});e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`}var ln=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},un=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,dn=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?un(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||(n.convertFileSrc=e=>e),n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new ln(`"${e}" plugin is not implemented on ${c}`,W.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new ln(`"${e}.${t}()" is not implemented on ${c}`,W.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=ln,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},G=(e=>e.Capacitor=dn(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),K=G.registerPlugin,q=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||(n=[]),n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new G.Exception(e,W.Unimplemented)}unavailable(e=`not available`){return new G.Exception(e,W.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},er=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),tr=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),nr=class extends q{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=tr(n).trim(),r=tr(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=er(e.key),n=er(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};K(`CapacitorCookies`,{web:()=>new nr});var rr=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),ir=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},ar=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,or=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=ir(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},sr=class extends q{async request(e){let t=or(e,e.webFetchExtra),n=ar(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{},s,c;switch(a.includes(`application/json`)&&(o=`json`),o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await rr(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};K(`CapacitorHttp`,{web:()=>new sr});var J;{let e=J||(J={});e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`}var cr;{let e=cr||(cr={});e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`}var lr=class extends q{async setStyle(){this.unavailable(`not available for web`)}async getStyle(){throw this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}},ur=K(`SystemBars`,{web:()=>new lr}),dr=`modulepreload`,ei=function(e,t){return new URL(e,t).href},ti={},ni={},ri=function(e){return e.pathname.endsWith(`.css`)},ii=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Y=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=ei(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=ri(i);return ii(ti,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ni[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:dr,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ni[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ni[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},X=G.isNativePlatform();async function ai(e,t){let[{Filesystem:n,Directory:r,Encoding:i},{Share:a}]=await Promise.all([Y(()=>import(`./esm-bxiaavay.js`),[],import.meta.url),Y(()=>import(`./esm-DRFJQK6w.js`),[],import.meta.url)]),{uri:o}=await n.writeFile({path:e,data:t,directory:r.Cache,encoding:i.UTF8});await a.share({title:`Bad HQ backup`,files:[o],dialogTitle:`Save your Bad HQ backup`})}function oi(){let e=new Date,t=e=>String(e).padStart(2,`0`);return`bad-hq-backup-${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}.json`}async function si(){if(X)return await ai(oi(),g()),`Backup ready`;let e=new Blob([g()],{type:`application/json`}),t=URL.createObjectURL(e),n=document.createElement(`a`);return n.href=t,n.download=oi(),document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e3),`Backup file saved`}async function ci(){let e=g();try{await navigator.clipboard.writeText(e)}catch{let t=document.createElement(`textarea`);t.value=e,t.style.position=`fixed`,t.style.opacity=`0`,document.body.appendChild(t),t.select(),document.execCommand(`copy`),t.remove()}return`Backup copied to clipboard`}var li=[`USD`,`EUR`,`GBP`,`CZK`,`PLN`,`HUF`,`CHF`,`SEK`,`NOK`,`DKK`,`CAD`,`AUD`,`NZD`,`JPY`,`CNY`,`INR`,`BRL`,`MXN`,`TRY`,`UAH`,`ZAR`];async function ui(e){if(await ie(`Restore backup?`,`Everything currently on this device will be replaced by the backup.`,{yes:`Restore`,danger:!0}))try{let t=_(e);E(`Restored ${t} case${t===1?``:`s`}`)}catch(e){E(e.message.includes(`Bad HQ`)?e.message:`That backup could not be read`)}}var Z=132,di=new Map;async function ea(e,t){let n=e+t;if(di.has(n))return di.get(n);let r=`<svg xmlns="http://www.w3.org/2000/svg" width="${Z}" height="${Z}" viewBox="0 0 44 44">
    <rect x="5.5" y="5.5" width="35" height="35" rx="10" fill="#141210"/>
    <rect x="4" y="4" width="35" height="35" rx="10" fill="${t}" stroke="#141210" stroke-width="2"/>
    <g transform="translate(-0.5 -0.5)">${A(e,{size:24}).replace(`<svg`,`<svg x="10" y="10"`).replaceAll(`currentColor`,`#141210`)}</g></svg>`,i=new Image;i.src=`data:image/svg+xml,`+encodeURIComponent(r),await i.decode();let a=document.createElement(`canvas`);a.width=a.height=Z,a.getContext(`2d`).drawImage(i,0,0,Z,Z);let o=a.toDataURL(`image/png`).split(`,`)[1];return di.set(n,o),o}async function ta(){let e=await Promise.all(u().habits.map(async({id:e,name:t,color:n,start:r,icon:i})=>({id:e,name:t,color:n,start:r,badge:await ea(i,n).catch(()=>``)})));return{milestones:F.map(({ms:e,label:t})=>({ms:e,label:t})),habits:e}}var na=document.getElementById(`app`);na.innerHTML=`<main class="shell"></main><nav class="dock" aria-label="Main"></nav>`;var ra=na.querySelector(`.shell`),ia=na.querySelector(`.dock`);{let e=[[/^\/$/,function(e){let{habits:t,settings:n}=u(),r=Date.now();e.innerHTML=`
    <header class="hq-head">
      <div class="hq-logo" aria-label="Bad HQ">
        <span class="bad">Bad</span><span class="hq">HQ</span>
      </div>
      <p class="label">Containment unit for bad habits · ${T(new Date().toLocaleDateString(void 0,{weekday:`short`,day:`numeric`,month:`short`}))}</p>
    </header>

    ${t.length?`
      <section class="ledger box" aria-label="Totals">${ot(t,n.currency,r)}</section>

      <div class="section-head"><span class="label">Locked up · ${String(t.length).padStart(2,`0`)}</span></div>

      <div class="cases">
        ${t.map((e,t)=>{let i=le(e.category);return`
          <a class="case box accent-shadow" href="#/habit/${T(e.id)}" data-id="${T(e.id)}" style="--accent:${T(e.color)}">
            <span class="case-tab mono">Case ${function(e){return String(e+1).padStart(3,`0`)}(t)} · ${T(i.id===`custom`?`Unknown`:i.alias)}</span>
            <div class="case-top">
              <span class="badge">${A(e.icon,{size:30})}</span>
              <div class="case-name">
                <h3>${T(e.name)}</h3>
                <span class="label">Clean for</span>
              </div>
              <span class="lvl" data-level>${it(e,r)}</span>
            </div>
            <div data-live>${rt(e,n.currency,r)}</div>
          </a>`}).join(``)}
      </div>`:`
      <section class="empty box hatch">
        <span class="stamp">Cells empty</span>
        <h2>Nothing locked up yet.</h2>
        <p>Pick a bad habit, tell HQ when you last gave in, and watch the clean time pile up.</p>
        <a class="btn primary" href="#/new">${A(`plus`)} Book a habit</a>
      </section>`}`;let i=e.querySelector(`.ledger`);return{tick(){let t=u(),n=Date.now();i&&(i.innerHTML=ot(t.habits,t.settings.currency,n)),e.querySelectorAll(`.case`).forEach(e=>{let r=t.habits.find(t=>t.id===e.dataset.id);r&&(e.querySelector(`[data-live]`).innerHTML=rt(r,t.settings.currency,n),e.querySelector(`[data-level]`).innerHTML=it(r,n))})}}},{dock:`home`}],[/^\/new$/,function(e){let t=n=>{n?ut(e,{categoryId:n,onChangeCategory:()=>t(null)}):ct(e,e=>{t(e),window.scrollTo(0,0)})};t(null)},{form:!0}],[/^\/habit\/([\w-]+)$/,function(e,t){let n=f(t);if(!n){w(`/`);return}let{settings:r,habits:i}=u(),a=le(n.category),s=i.indexOf(n),l=I(n),d=z(l),p=en(l);e.innerHTML=`
    <div class="topbar">
      <button class="icon-btn" data-back aria-label="Back">${A(`back`)}</button>
      <div class="title"><span class="label">Case ${String(s+1).padStart(3,`0`)}</span><b>Case file</b></div>
      <a class="icon-btn" href="#/habit/${T(n.id)}/edit" aria-label="Edit">${A(`edit`)}</a>
    </div>

    <div class="detail" style="--accent:${T(n.color)}">
      <section class="dossier box accent-shadow hatch">
        <span class="badge big">${A(n.icon,{size:46})}</span>
        <div class="dossier-text">
          <span class="label">${T(a.id===`custom`?`Unknown subject`:a.alias)}</span>
          <h1>${T(n.name)}</h1>
        </div>
        <span class="stamp dossier-stamp" data-rank>Lvl ${d.level} · ${T(d.rank)}</span>
      </section>

      <div class="section-head"><span class="label">Clean for</span></div>
      <div class="odo" role="timer" aria-label="Clean time">
        ${dt.map(([e,t])=>`
          <div class="odo-cell box">
            <b class="mono" data-u="${e}">${tn(p[e])}</b>
            <span class="label">${t}</span>
          </div>`).join(``)}
      </div>
      <p class="since label">Since ${T(new Date(n.start).toLocaleString(void 0,{dateStyle:`medium`,timeStyle:`short`}))}</p>

      <div class="next" data-next>${sn(l)}</div>

      <div class="stats" data-stats>${rn(n,r.currency,l)}</div>

      ${n.reason?`<figure class="note"><span class="label">Why I quit</span><blockquote>${T(n.reason)}</blockquote></figure>`:``}

      <div class="section-head"><span class="label">Security levels</span></div>
      <ol class="ladder box" data-ladder>${cn(l)}</ol>

      ${n.relapses.length?`
        <div class="section-head"><span class="label">Incident log · ${n.relapses.length}</span></div>
        <ul class="log box">
          ${n.relapses.slice().reverse().slice(0,12).map(e=>`
            <li>
              <span class="mono">${T(new Date(e.at).toLocaleDateString(void 0,{day:`numeric`,month:`short`,year:`numeric`}))}</span>
              <span class="log-streak">ended a ${R(e.streakMs)} streak</span>
              ${e.note?`<em>${T(e.note)}</em>`:``}
            </li>`).join(``)}
        </ul>`:``}

      <div class="detail-actions">
        <button class="btn danger wide" data-relapse>${A(`reset`,{size:20})} I slipped up</button>
        <button class="btn ghost wide" data-delete>${A(`trash`,{size:20})} Close this case</button>
      </div>
    </div>`,e.querySelector(`[data-back]`).onclick=()=>w(`/`),e.querySelector(`[data-relapse]`).onclick=async()=>{let e=await re({title:`Incident report`,text:`It happens. Log it, reset the clock, and go again. Your best streak and savings are kept.`,accent:n.color,body:`
        <label class="field"><span class="label">When did it happen?</span>
          <input class="input" name="at" type="datetime-local" value="${k(Date.now())}" max="${k(Date.now())}" /></label>
        <label class="field"><span class="label">What triggered it? (optional)</span>
          <input class="input" name="note" maxlength="200" placeholder="Stress, party, boredom..." /></label>`,actions:[{label:`Cancel`,value:!1,cls:`ghost`},{label:`Reset clock`,value:!0,cls:`danger`}]});if(!e||!e.value)return;let r=ae(e.sheet.querySelector(`[name=at]`).value),i=e.sheet.querySelector(`[name=note]`).value.trim(),a=R(Math.max(0,Math.min(r,Date.now())-f(t).start));m(t,r,i),E(`Logged. You held out ${a}. Again.`)},e.querySelector(`[data-delete]`).onclick=async()=>{await ie(`Close this case?`,`"${n.name}" and its whole history will be deleted from this device. This cannot be undone.`,{yes:`Delete`,danger:!0})&&(function(e){o={...o,habits:o.habits.filter(t=>t.id!==e)},c()}(t),E(`Case closed`))};let h={};e.querySelectorAll(`[data-u]`).forEach(e=>h[e.dataset.u]=e);let g=e.querySelector(`[data-next]`),_=e.querySelector(`[data-stats]`),v=e.querySelector(`[data-ladder]`),y=e.querySelector(`[data-rank]`),b=d.level;return on(_),{tick(){let e=f(t);if(!e)return;let n=I(e),r=en(n);for(let e in h)nn(h[e],r[e]);g.innerHTML=sn(n),_.innerHTML=rn(e,u().settings.currency,n),on(_);let i=z(n);if(i.level!==b)b=i.level,v.innerHTML=cn(n),y.textContent=`Lvl ${i.level} · ${i.rank}`,E(`Level up: ${i.prev?i.prev.label:``} clean!`);else{let e=v.querySelector(`.rung.next .rung-eta`);e&&i.next&&(e.textContent=R(i.next.ms-n))}}}}],[/^\/habit\/([\w-]+)\/edit$/,function(e,t){let n=f(t);n?ut(e,{habit:n}):C(`/`,{replace:!0})},{form:!0}],[/^\/settings$/,function(e){let{settings:t,habits:r}=u(),i=li.includes(t.currency)?li:[t.currency,...li];e.innerHTML=`
    <header class="page-head">
      <span class="label">Back office</span>
      <h1>Setup</h1>
    </header>

    <section class="panel box">
      <h2>${A(`money`,{size:22})} Currency</h2>
      <p>Used for every money total in the app.</p>
      <select class="input" data-currency>
        ${i.map(e=>`<option value="${e}" ${e===t.currency?`selected`:``}>${T(function(e){try{return`${e} · ${new Intl.DisplayNames(void 0,{type:`currency`}).of(e)}`}catch{return e}}(e))}</option>`).join(``)}
      </select>
    </section>

    <section class="panel box">
      <h2>${A(`moon`,{size:22})} Lights</h2>
      <p>Day shift, night shift, or follow your device.</p>
      <div class="seg" data-theme-seg>
        ${[[`auto`,`Auto`],[`light`,`Day`],[`dark`,`Night`]].map(([e,n])=>`<button type="button" data-v="${e}" class="${t.theme===e?`on`:``}">${n}</button>`).join(``)}
      </div>
    </section>

    <section class="panel box">
      <h2>${A(`lock`,{size:22})} Evidence locker</h2>
      <p>Your ${r.length} case${r.length===1?``:`s`} live only on this device. Nothing is uploaded. Make a backup before switching devices.</p>
      <div class="panel-actions">
        <button class="btn" data-save>${A(`download`,{size:20})} Save backup file</button>
        <button class="btn" data-copy>${A(`copy`,{size:20})} Copy backup code</button>
        <label class="btn">${A(`upload`,{size:20})} Restore from file
          <input type="file" accept="application/json,.json,text/plain" class="visually-hidden" data-file />
        </label>
        <button class="btn" data-paste>${A(`edit`,{size:20})} Paste backup code</button>
      </div>
    </section>

    <section class="panel box danger-zone">
      <h2>${A(`skull`,{size:22})} Burn the files</h2>
      <p>Delete every case and setting from this device.</p>
      <button class="btn danger wide" data-wipe>${A(`trash`,{size:20})} Wipe everything</button>
    </section>

    <footer class="about">
      <div class="about-logo"><span>Bad</span><span>HQ</span></div>
      <p class="label">Version 1.0.12 · Works offline · No account · No tracking</p>
    </footer>`,e.querySelector(`[data-currency]`).onchange=e=>{h({currency:e.target.value}),E(`Currency set to ${e.target.value}`)},e.querySelectorAll(`[data-theme-seg] button`).forEach(e=>{e.onclick=()=>h({theme:e.dataset.v})}),e.querySelector(`[data-save]`).onclick=async()=>{try{E(await si())}catch{E(`Could not save the file. Try "Copy backup code".`)}},e.querySelector(`[data-copy]`).onclick=async()=>E(await ci()),e.querySelector(`[data-file]`).onchange=async e=>{let t=e.target.files&&e.target.files[0];e.target.value=``,t&&ui(await function(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result)),r.onerror=()=>n(r.error),r.readAsText(e)})}(t))},e.querySelector(`[data-paste]`).onclick=async()=>{let e=await re({title:`Paste backup`,text:`Paste the backup code you copied earlier.`,body:`<textarea class="input mono backup-paste" name="code" placeholder="{ ... }"></textarea>`,actions:[{label:`Cancel`,value:!1,cls:`ghost`},{label:`Restore`,value:!0,cls:`primary`}]});if(!e||!e.value)return;let t=e.sheet.querySelector(`[name=code]`).value.trim();t&&ui(t)},e.querySelector(`[data-wipe]`).onclick=async()=>{await ie(`Wipe everything?`,`All cases, history and settings will be deleted from this device. This cannot be undone.`,{yes:`Wipe`,danger:!0})&&(o=n(),c(),E(`All files burned`))}},{dock:`settings`}]],t=oa;v=e,y=t}var Q=null,aa=null,$=``;function oa(){O();let e=b(),t=x(e)||x(`/`),n=e===aa,r=window.scrollY;ra.innerHTML=`<div class="view"></div>`;let i=ra.firstElementChild;n?i.style.animation=`none`:$&&i.classList.add($),Q=t.view(i,...t.params)||null,sa(t.opts.dock),n?window.scrollTo(0,r):window.scrollTo(0,0),aa=e}function sa(e){e?(ia.hidden=!1,ia.innerHTML=`
    <a href="#/" class="${e===`home`?`on`:``}">${A(`home`,{size:20})}HQ</a>
    <a href="#/new" class="add" aria-label="Book a new habit">${A(`plus`,{size:26,stroke:3})}</a>
    <a href="#/settings" class="${e===`settings`?`on`:``}">${A(`gear`,{size:20})}Setup</a>`):ia.hidden=!0}var ca=[`/`,`/new`,`/settings`];(function(e){let t=null,n=()=>t=null;document.addEventListener(`touchstart`,e=>{if(n(),e.touches.length>1||e.target.closest(`input, textarea, .overlay`))return;let{clientX:r,clientY:i}=e.touches[0];t={x:r,y:i,at:e.timeStamp}},{passive:!0}),document.addEventListener(`touchcancel`,n,{passive:!0}),document.addEventListener(`touchend`,r=>{if(!t)return;let{clientX:i,clientY:a}=r.changedTouches[0],o=function(e,t,n){return n>te||Math.abs(e)<ee||Math.abs(e)<Math.abs(t)*2?0:e<0?1:-1}(i-t.x,a-t.y,r.timeStamp-t.at);n(),o&&e(o)},{passive:!0})})(e=>{let t=ca.indexOf(b()),n=ca[t+e];t<0||!n||ra.querySelector(`form`)||($=e>0?`from-right`:`from-left`,C(n),$=``)});var la=window.matchMedia(`(prefers-color-scheme: dark)`);function ua(){let e=u().settings.theme,t=e===`dark`||e===`auto`&&la.matches;document.documentElement.dataset.theme=t?`dark`:`light`,document.querySelector(`meta[name="theme-color"]`).content=t?`#13120f`:`#f3eee3`,function(e){X&&ur.setStyle({style:e?J.Dark:J.Light}).catch(()=>{})}(t)}la.addEventListener(`change`,ua),ua(),d(()=>{ua(),x()?.opts.form||oa()}),setInterval(()=>{Q&&Q.tick&&document.visibilityState===`visible`&&Q.tick()},1e3),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&Q&&Q.tick&&Q.tick()}),window.addEventListener(`popstate`,y),document.addEventListener(`click`,e=>{let t=e.target.closest(`a[href^="#/"]`);!t||e.defaultPrevented||e.metaKey||e.ctrlKey||(e.preventDefault(),C(t.getAttribute(`href`).slice(1)))}),history.state||history.replaceState({idx:0},``,location.href),y(),async function(){if(!X&&location.protocol!==`app:`&&`serviceWorker`in navigator)try{let{registerSW:e}=await Y(async()=>{let{registerSW:e}=await import(`./virtual_pwa-register-BAHETUd2.js`);return{registerSW:e}},[],import.meta.url);e({immediate:!0})}catch(e){console.warn(`Offline mode unavailable`,e)}}(),async function(e){if(!X)return;let{App:t}=await Y(async()=>{let{App:e}=await import(`./esm-DjyDENUg.js`);return{App:e}},[],import.meta.url);t.addListener(`backButton`,({canGoBack:n})=>{e()||(n&&history.state&&history.state.idx>0?history.back():b()===`/`?t.minimizeApp():C(`/`,{replace:!0}))})}(O),async function(e){if(!X)return;let{App:t}=await Y(async()=>{let{App:e}=await import(`./esm-DjyDENUg.js`);return{App:e}},[],import.meta.url),n=t=>{let n=/^badhq:\/\/habit\/([\w-]+)$/.exec(t||``);n&&(e(),C(`/habit/${n[1]}`))};t.addListener(`appUrlOpen`,({url:e})=>n(e));let r=await t.getLaunchUrl();r&&n(r.url)}(O),function(){if(!X)return;let e=K(`WidgetBridge`),t=Promise.resolve(),n=()=>{t=t.then(async()=>e.sync({data:JSON.stringify(await ta())})).catch(e=>console.warn(`Widgets not updated`,e))};d(n),n()}();export{K as i,q as n,or as r,Y as t};
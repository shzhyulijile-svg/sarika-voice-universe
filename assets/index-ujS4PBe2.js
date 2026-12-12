(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function t(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(o){if(o.ep)return;o.ep=!0;const i=t(o);fetch(o.href,i)}})();const D="modulepreload",F=function(e,r){return new URL(e,r).href},R={},U=function(r,t,n){let o=Promise.resolve();if(t&&t.length>0){let l=function(d){return Promise.all(d.map(m=>Promise.resolve(m).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const u=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),L=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));o=l(t.map(d=>{if(d=F(d,n),d in R)return;R[d]=!0;const m=d.endsWith(".css"),p=m?'[rel="stylesheet"]':"";if(!!n)for(let w=u.length-1;w>=0;w--){const M=u[w];if(M.href===d&&(!m||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${p}`))return;const f=document.createElement("link");if(f.rel=m?"stylesheet":D,m||(f.as="script"),f.crossOrigin="",f.href=d,L&&f.setAttribute("nonce",L),document.head.appendChild(f),m)return new Promise((w,M)=>{f.addEventListener("load",w),f.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${d}`)))})}))}function i(l){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=l,window.dispatchEvent(u),!u.defaultPrevented)throw l}return o.then(l=>{for(const u of l||[])u.status==="rejected"&&i(u.reason);return r().catch(i)})};/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=(e,r,t=[])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(r).forEach(o=>{n.setAttribute(o,String(r[o]))}),t.length&&t.forEach(o=>{const i=I(...o);n.appendChild(i)}),n};var z=([e,r,t])=>I(e,r,t);/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z=e=>Array.from(e.attributes).reduce((r,t)=>(r[t.name]=t.value,r),{}),K=e=>typeof e=="string"?e:!e||!e.class?"":e.class&&typeof e.class=="string"?e.class.split(" "):e.class&&Array.isArray(e.class)?e.class:"",W=e=>e.flatMap(K).map(t=>t.trim()).filter(Boolean).filter((t,n,o)=>o.indexOf(t)===n).join(" "),X=e=>e.replace(/(\w)(\w*)(_|-|\s*)/g,(r,t,n)=>t.toUpperCase()+n.toLowerCase()),N=(e,{nameAttr:r,icons:t,attrs:n})=>{var f;const o=e.getAttribute(r);if(o==null)return;const i=X(o),l=t[i];if(!l)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);const u=Z(e),[h,L,d]=l,m={...L,"data-lucide":o,...n,...u},p=W(["lucide",`lucide-${o}`,u,n]);p&&Object.assign(m,{class:p});const O=z([h,m,d]);return(f=e.parentNode)==null?void 0:f.replaceChild(O,e)};/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=["svg",a,[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G=["svg",a,[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=["svg",a,[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q=["svg",a,[["path",{d:"M3 10h18V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7"}],["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["path",{d:"M21.29 14.7a2.43 2.43 0 0 0-2.65-.52c-.3.12-.57.3-.8.53l-.34.34-.35-.34a2.43 2.43 0 0 0-2.65-.53c-.3.12-.56.3-.79.53-.95.94-1 2.53.2 3.74L17.5 22l3.6-3.55c1.2-1.21 1.14-2.8.19-3.74Z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ee=["svg",a,[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const te=["svg",a,[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const re=["svg",a,[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ne=["svg",a,[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe=["svg",a,[["line",{x1:"4",x2:"20",y1:"12",y2:"12"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=["svg",a,[["path",{d:"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae=["svg",a,[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce=["svg",a,[["circle",{cx:"8",cy:"18",r:"4"}],["path",{d:"M12 18V2l7 4"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const se=["svg",a,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=["svg",a,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de=["svg",a,[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=["svg",a,[["path",{d:"M7 20h10"}],["path",{d:"M10 20c5.5-2.5.8-6.4 3-10"}],["path",{d:"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"}],["path",{d:"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=["svg",a,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const me=({icons:e={},nameAttr:r="data-lucide",attrs:t={}}={})=>{if(!Object.values(e).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");const n=document.querySelectorAll(`[${r}]`);if(Array.from(n).forEach(o=>N(o,{nameAttr:r,icons:e,attrs:t})),r==="data-lucide"){const o=document.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(i=>N(i,{nameAttr:"icon-name",icons:e,attrs:t})))}},he={ArrowRight:G,ArrowUpRight:J,ArrowDown:Y,Headphones:re,Play:le,Menu:oe,X:fe,Orbit:se,Mic:ie,Music2:ce,Sprout:ue,MoonStar:ae,Coffee:ee,CalendarHeart:Q,Radio:de,Heart:ne,Copy:te},pe=()=>me({icons:he}),E=window.matchMedia("(prefers-reduced-motion: reduce)"),s=document.querySelector("#intro"),v=document.querySelector("#site");let c,k,S,y=!1,q,x=0;const j=[{id:"BV1h34y1i7Ak",title:"姐姐的爱尔兰咖啡",originalTitle:"【中文音声】姐姐的爱尔兰咖啡（上）",category:"voice",label:"沉浸音声",image:"coffee.jpg",duration:"15:57",description:"冬日邂逅，故事从一杯咖啡开始。"},{id:"BV1vGyYBbEHP",title:"夜空下的玫瑰，会想起它的小王子吗？",category:"nature",label:"植物夜话",image:"rose.jpg",duration:"28:52",description:"南法风情，和一朵玫瑰的夜间絮语。"},{id:"BV1Z14y1R757",title:"夏夜最后的烟火",category:"music",label:"温柔翻唱",image:"summer.jpg",duration:"04:40",description:"“谢谢是你，让我不会跌落。”"},{id:"BV1Rd4y1b7Vq",title:"我想变得更好，于是习惯自我否定",category:"radio",label:"树洞电台",image:"radio.jpg",duration:"07:37",description:"一封树洞来信，一次认真的倾听。"},{id:"BV1sHeizCEco",title:"来听一场松茸的生命循环",category:"nature",label:"植物夜话",image:"forest.jpg",duration:"19:31",description:"跟随声音，走进有森林气息的世界。"}];function T(e){const r=e==="all"?j.slice(0,4):j.filter(t=>t.category===e);document.querySelector("#works").innerHTML=r.map((t,n)=>`
    <article class="work-card" style="--index:${n}">
      <button class="work-image-button" data-video="${t.id}" aria-label="收听${t.title}">
        <img src="./assets/${t.image}" width="480" height="300" alt="${t.title}的原作视频封面" loading="lazy" />
        <span class="work-play"><i data-lucide="play"></i></span>
        <span class="work-duration">${t.duration}</span>
      </button>
      <span class="work-category">${t.label}</span>
      <h3><button data-video="${t.id}">${t.title}</button></h3>
      <p>${t.description}</p>
    </article>
  `).join(""),document.querySelector("#works").setAttribute("aria-labelledby",`filter-${e}`),document.querySelector("#filter-status").textContent=`已显示 ${r.length} 部${e==="all"?"精选":r[0].label}作品`,pe()}const g=[...document.querySelectorAll(".filter")];function V(e){g.forEach(r=>{const t=r===e;r.classList.toggle("active",t),r.setAttribute("aria-selected",String(t)),r.tabIndex=t?0:-1}),T(e.dataset.filter)}g.forEach((e,r)=>{e.addEventListener("click",()=>V(e)),e.addEventListener("keydown",t=>{let n;t.key==="ArrowRight"&&(n=(r+1)%g.length),t.key==="ArrowLeft"&&(n=(r-1+g.length)%g.length),t.key==="Home"&&(n=0),t.key==="End"&&(n=g.length-1),n!==void 0&&(t.preventDefault(),g[n].focus(),V(g[n]))})});async function ge(){if(c){c.start();return}if(k){await k,y||c==null||c.start();return}k=U(async()=>{const{createUniverse:e}=await import("./universe-NOXYjJM4.js");return{createUniverse:e}},[],import.meta.url).then(({createUniverse:e})=>{c=e(document.querySelector("#intro-canvas"),E),y||c.start()}).catch(e=>{s.classList.add("fallback"),console.warn("3D opening unavailable. The page remains accessible.",e)}),await k}function C(){if(y)return;y=!0,x++,cancelAnimationFrame(q),s.classList.add("is-leaving"),s.setAttribute("aria-hidden","true"),s.inert=!0,v.inert=!1,document.body.classList.remove("intro-open"),v.classList.remove("site-arriving"),v.offsetWidth,v.classList.add("site-arriving"),c==null||c.stop(),(S!=null&&S.closest("#site")?S:document.querySelector(".header .brand")).focus({preventScroll:!0})}async function H(){const e=++x;if(cancelAnimationFrame(q),S=document.activeElement,y=!1,s.inert=!1,s.removeAttribute("aria-hidden"),s.classList.remove("is-leaving"),s.dataset.stage="stardust",s.style.setProperty("--progress",0),s.style.setProperty("--flash",0),c==null||c.setProgress(0),v.inert=!0,v.classList.remove("site-arriving"),document.body.classList.add("intro-open"),document.querySelector("#skip-intro").focus({preventScroll:!0}),await ge(),e!==x||y)return;let r=0,t;function n(o){if(e!==x||y)return;t!==void 0&&!document.hidden&&(r+=Math.min(o-t,100)),t=o;const i=Math.min(r/(E.matches?1600:6400),1);if(s.style.setProperty("--progress",i),s.style.setProperty("--flash",E.matches?0:Math.max(0,(i-.9)/.1)),s.dataset.stage=E.matches?"name":i<.21?"stardust":i<.49?"moon":i<.82?"name":"departure",c==null||c.setProgress(E.matches?.6:i),i===1){C();return}q=requestAnimationFrame(n)}q=requestAnimationFrame(n)}document.querySelector("#enter-site").addEventListener("click",C);document.querySelector("#skip-intro").addEventListener("click",C);document.querySelector("#replay-intro").addEventListener("click",H);s.addEventListener("keydown",e=>{if(e.key==="Escape"){C();return}if(e.key!=="Tab")return;const r=[...s.querySelectorAll("a,button")].filter(o=>getComputedStyle(o).visibility==="visible"),t=r[0],n=r.at(-1);e.shiftKey&&document.activeElement===t&&(e.preventDefault(),n.focus()),!e.shiftKey&&document.activeElement===n&&(e.preventDefault(),t.focus())});const A=document.querySelector("#menu-button"),P=document.querySelector("#mobile-nav");function B(){A.setAttribute("aria-expanded","false"),P.hidden=!0}A.addEventListener("click",()=>{const e=A.getAttribute("aria-expanded")!=="true";A.setAttribute("aria-expanded",String(e)),P.hidden=!e});P.addEventListener("click",e=>{e.target.closest("a")&&B()});document.addEventListener("keydown",e=>{e.key==="Escape"&&B()});document.addEventListener("click",e=>{!P.contains(e.target)&&!A.contains(e.target)&&B()});const b=document.querySelector("#video-dialog");let $;function _(){b.close()}document.addEventListener("click",e=>{const r=e.target.closest("[data-video]");if(!r)return;const t=j.find(o=>o.id===r.dataset.video);if(!t)return;$=r,document.querySelector("#video-title").textContent=t.originalTitle||t.title,document.querySelector("#video-source").href=`https://www.bilibili.com/video/${t.id}`;const n=document.createElement("iframe");n.src=`https://player.bilibili.com/player.html?bvid=${t.id}&page=1&autoplay=0&high_quality=1&danmaku=0`,n.title=`B 站播放器 · ${t.title}`,n.allow="fullscreen; picture-in-picture; encrypted-media",n.allowFullscreen=!0,n.referrerPolicy="strict-origin-when-cross-origin",n.addEventListener("load",()=>{n.dataset.loaded="true"},{once:!0}),document.querySelector("#video-container").replaceChildren(n),document.body.classList.add("modal-open"),b.showModal()});document.querySelector("#close-video").addEventListener("click",_);b.addEventListener("click",e=>{if(e.target!==b)return;const r=b.getBoundingClientRect();(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)&&_()});b.addEventListener("close",()=>{document.querySelector("#video-container").replaceChildren(),document.body.classList.remove("modal-open"),$==null||$.focus({preventScroll:!0})});document.querySelector("#share-button").addEventListener("click",async()=>{const e=document.querySelector("#share-status"),t=["localhost","127.0.0.1",""].includes(location.hostname)?"https://space.bilibili.com/44062985":`${location.origin}${location.pathname}`,n=`融一块糖，为你画一枚月亮。来听酥壳 Sarika 的声音，给今天留一点温柔。 ${t}`;try{navigator.share?(await navigator.share({title:"遇见酥壳 Sarika",text:"在耳机里，收集一点温柔。",url:t}),e.textContent="愿这份温柔，也抵达你在意的人。"):(await navigator.clipboard.writeText(n),e.textContent="分享文案和链接已复制，可以发给朋友啦。")}catch(o){e.textContent=o.name==="AbortError"?"":"暂时无法复制，请通过页内的 B 站主页链接分享。"}});const ye=[...document.querySelectorAll("section[id]")],ve=new IntersectionObserver(e=>{for(const r of e)r.isIntersecting&&document.querySelectorAll(".nav-link").forEach(t=>{const n=t.hash===`#${r.target.id}`;t.classList.toggle("active",n),n?t.setAttribute("aria-current","location"):t.removeAttribute("aria-current")})},{rootMargin:"-15% 0px -55% 0px"});ye.forEach(e=>ve.observe(e));T("all");H();

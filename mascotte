/* Mascotte animée (SVG + CSS) : états '', 'parle', 'content', 'triste' */
const Mascotte=(()=>{
const css=`.mas{display:inline-block;animation:mas-idle 3s ease-in-out infinite;transform-origin:50% 90%}
.mas .oeil{transform-box:fill-box;transform-origin:center;animation:mas-blink 4s infinite}
.mas .bo,.mas .bt{opacity:0}.mas .bs{opacity:1}
.mas.content{animation:mas-jump .6s ease-in-out 2}.mas.content .bs{opacity:0}.mas.content .bo{opacity:1}
.mas.content .bras{transform-box:fill-box;animation:mas-wave .3s ease-in-out 4 alternate}
.mas.triste{animation:mas-tilt 1s ease-in-out forwards}.mas.triste .bs{opacity:0}.mas.triste .bt{opacity:1}
.mas.parle .bs{opacity:0}.mas.parle .bo{opacity:1;animation:mas-talk .25s steps(2) infinite}
@keyframes mas-idle{50%{transform:translateY(-4px)}}
@keyframes mas-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes mas-jump{40%{transform:translateY(-22px) rotate(-4deg)}70%{transform:translateY(0) rotate(3deg)}}
@keyframes mas-wave{to{transform:translateY(-8px)}}
@keyframes mas-tilt{to{transform:rotate(-8deg) translateY(3px)}}
@keyframes mas-talk{50%{opacity:0}}`;
if(typeof document!=='undefined'){const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);}
const oeil=x=>`<g class="oeil"><ellipse cx="${x}" cy="62" rx="10" ry="12" fill="#fff"/><circle cx="${x+2}" cy="64" r="5.5" fill="#0f172a"/><circle cx="${x+4}" cy="61" r="2" fill="#fff"/></g>`;
function html(t=100,etat=''){
  return `<svg class="mas ${etat}" width="${t}" height="${t}" viewBox="0 0 120 120" aria-hidden="true">
<defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient></defs>
<ellipse cx="60" cy="112" rx="30" ry="5" fill="#0002"/>
<circle class="bras" cx="18" cy="74" r="10" fill="#1d4ed8"/><circle class="bras" cx="102" cy="74" r="10" fill="#1d4ed8"/>
<ellipse cx="60" cy="68" rx="42" ry="40" fill="url(#mg)"/>
<path d="M21 52Q60 18 99 52" fill="none" stroke="#008751" stroke-width="7"/>
<path d="M22 59Q60 25 98 59" fill="none" stroke="#fcd116" stroke-width="7"/>
<path d="M23 66Q60 32 97 66" fill="none" stroke="#e8112d" stroke-width="7"/>
${oeil(44)}${oeil(76)}
<circle cx="32" cy="82" r="5" fill="#f9a8d4" opacity=".6"/><circle cx="88" cy="82" r="5" fill="#f9a8d4" opacity=".6"/>
<path class="bs" d="M48 84Q60 94 72 84" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
<path class="bo" d="M48 82Q60 102 72 82Z" fill="#7f1d1d"/>
<path class="bt" d="M48 91Q60 80 72 91" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
</svg>`;
}
function etat(el,e){if(!el)return;el.setAttribute('class','mas');void el.getBoundingClientRect();el.setAttribute('class','mas '+e);}
return {html,etat};
})();
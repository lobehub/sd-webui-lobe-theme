import{a as e,Z as t,G as a,B as r}from"./main-315qw3kk.js";const o=26,s=r(({css:e,token:t})=>({bar:e`
    position: fixed;
    z-index: 900;
    inset-block-end: 0;
    inset-inline: 0;

    display: flex;
    gap: 18px;
    align-items: center;

    height: ${26}px;
    padding-inline: 14px;

    font-size: 11.5px;
    font-variant-numeric: tabular-nums;
    color: ${t.colorTextSecondary};

    background: color-mix(in srgb, ${t.colorBgLayout} 88%, transparent);
    backdrop-filter: blur(10px) saturate(1.3);
    border-block-start: 1px solid ${t.colorBorderSecondary};
  `,floating:e`
    position: fixed;
    z-index: 900;
    inset-block-end: 12px;
    inset-inline-start: 50%;
    transform: translateX(-50%);

    display: flex;
    gap: 14px;
    align-items: center;

    height: 30px;
    padding-inline: 14px;

    font-size: 11.5px;
    font-variant-numeric: tabular-nums;
    color: ${t.colorTextSecondary};

    background: color-mix(in srgb, ${t.colorBgElevated} 85%, transparent);
    backdrop-filter: blur(12px) saturate(1.4);
    border: 1px solid ${t.colorBorderSecondary};
    border-radius: 999px;
    box-shadow: ${t.boxShadowSecondary};
  `,gpu:e`
    overflow: hidden;
    margin-inline-start: auto;
    color: ${t.colorTextTertiary};
    text-overflow: ellipsis;
    white-space: nowrap;
  `,item:e`
    display: flex;
    gap: 6px;
    align-items: center;
    white-space: nowrap;
  `,label:e`
    font-weight: 600;
    color: ${t.colorTextTertiary};
    letter-spacing: 0.02em;
  `,meter:e`
    position: relative;

    overflow: hidden;

    width: 34px;
    height: 4px;

    background: ${t.colorFillSecondary};
    border-radius: 2px;

    & > i {
      position: absolute;
      inset-block: 0;
      inset-inline-start: 0;
      border-radius: 2px;
      transition:
        width 600ms ${t.motionEaseOut},
        background 600ms;
    }
  `,value:e`
    min-width: 30px;
    color: ${t.colorText};
  `})),i=e=>(e/1024**3).toFixed(e>=100*1024**3?0:1),n=e.memo(({items:r,position:o,warnTemp:n})=>{const{styles:l,theme:c}=s(),{t:p}=t(),[d,u]=e.useState();e.useEffect(()=>{let e,t=!1;const a=async()=>{if(!document.hidden)try{const e=await fetch("/lobe/system");e.ok&&u(await e.json())}catch{}t||(e=window.setTimeout(a,2e3))};return a(),()=>{t=!0,window.clearTimeout(e)}},[]),e.useEffect(()=>{if("bottom"===o)return document.body.classList.add("lobe-statusbar"),()=>document.body.classList.remove("lobe-statusbar")},[o]);const m=d?.gpus[0],b=[];for(const e of r){if(!d)break;switch(e){case"cpu":null!==d.cpu&&b.push({key:e,label:"CPU",percent:d.cpu,text:`${Math.round(d.cpu)}%`});break;case"ram":d.ram&&b.push({key:e,label:"RAM",percent:d.ram.used/d.ram.total*100,text:`${i(d.ram.used)}/${i(d.ram.total)} GB`});break;case"gpu":m&&null!==m.util&&b.push({key:e,label:"GPU",percent:m.util,text:`${m.util}%`});break;case"vram":m&&m.vram_total&&b.push({key:e,label:"VRAM",percent:m.vram_used/m.vram_total*100,text:`${i(m.vram_used)}/${i(m.vram_total)} GB`});break;case"temp":if(m&&null!==m.temp){const t=m.temp>=n?c.colorError:m.temp>=n-10?c.colorWarning:void 0;b.push({color:t,key:e,label:p("statusBar.temp"),text:`${m.temp}°C`})}break;case"power":m&&null!==m.power&&b.push({key:e,label:p("statusBar.power"),percent:m.power_limit?m.power/m.power_limit*100:void 0,text:`${Math.round(m.power)} W`});break;case"disk":d.disk&&b.push({key:e,label:p("statusBar.disk"),percent:d.disk.used/d.disk.total*100,text:`${i(d.disk.total-d.disk.used)} GB ${p("statusBar.free")}`})}}return a.jsxs("div",{className:"bottom"===o?l.bar:l.floating,id:"lobe-statusbar",children:[!d&&a.jsx("span",{children:p("statusBar.waiting")}),b.map(e=>{return a.jsxs("span",{className:l.item,children:[a.jsx("span",{className:l.label,children:e.label}),void 0!==e.percent&&a.jsx("span",{className:l.meter,children:a.jsx("i",{style:{background:(t=e.percent,t>=90?c.colorError:t>=70?c.colorWarning:c.colorSuccess),width:`${Math.min(100,Math.max(2,e.percent))}%`}})}),a.jsx("span",{className:l.value,style:e.color?{color:e.color,fontWeight:600}:void 0,children:e.text})]},e.key);var t}),"bottom"===o&&m&&a.jsx("span",{className:l.gpu,children:m.name}),"bottom"===o&&d&&!m&&a.jsx("span",{className:l.gpu,children:p("statusBar.noGpu")})]})});export{o as STATUS_BAR_HEIGHT,n as default};

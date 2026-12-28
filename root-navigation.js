// Preserve an explicit local no-ad test/privacy choice when moving from the
// hostname landing page to the project. No network request is made here.
const key='clearlayer.ads.off';
let off=new URL(location.href).searchParams.get('ads')==='off';
try{if(off)sessionStorage.setItem(key,'1');else off=sessionStorage.getItem(key)==='1';}catch{}
if(off)for(const link of document.querySelectorAll('a[href]')){
 try{const url=new URL(link.href,location.href);if(url.origin===location.origin&&url.pathname.startsWith('/gemini-veo-watermark-remover/')){url.searchParams.set('ads','off');link.href=url.href;}}catch{}
}


(()=>{const chain=document.getElementById('routeChain'),end=document.getElementById('destinationHeading');if(!chain||!end)return;const align=()=>{if(!chain.offsetHeight)return;const a=chain.getBoundingClientRect(),b=end.getBoundingClientRect();chain.style.setProperty('--chain-end',Math.max(0,a.bottom-b.top-10)+'px');};const ro=new ResizeObserver(align);ro.observe(chain);ro.observe(end);new MutationObserver(align).observe(document.getElementById('stopList'),{childList:true});align();})();


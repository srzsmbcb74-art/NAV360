
(()=>{const w=document.getElementById('welcomeDialog');let seen=false;try{seen=localStorage.getItem('nav360WelcomeSeenV2')==='1'}catch{};if(!seen){w.showModal();w.addEventListener('cancel',e=>e.preventDefault());}w.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||window.openAccount)return;if(b.id==='welcomeGuest'){try{localStorage.setItem('nav360WelcomeSeenV2','1')}catch{};w.close();}else{window.navWelcomePending=b.id==='welcomeSignup'?'signup':'login';b.textContent='Loading account…';}});})();


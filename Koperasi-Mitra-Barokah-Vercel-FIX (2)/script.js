
(function(){
 const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
 const s=JSON.parse(localStorage.getItem("mb_session")||"null");
 if(!s){location.href="login.html";return}
 window.MB_SESSION=s;
 if($("#sessionName"))$("#sessionName").textContent=s.name||s.username;
 if($("#sessionRole"))$("#sessionRole").textContent=s.role==="unitusaha"?"Kepala Unit Usaha":s.role;
 const roles={manager:["role-manager","role-admin","role-kasir","role-unitusaha"],admin:["role-admin","role-kasir","role-unitusaha"],kasir:["role-kasir"],unitusaha:["role-unitusaha"],pengawas:[]};
 if(s.role!=="manager")$$("[class*='role-']").forEach(el=>{const c=[...el.classList].filter(x=>x.startsWith("role-"));if(c.length&&!c.some(x=>(roles[s.role]||[]).includes(x)))el.classList.add("role-hidden")});
 window.navigate=function(p){$$(".page").forEach(x=>x.classList.remove("active"));$("#page-"+p)?.classList.add("active");$$("[data-page]").forEach(x=>x.classList.toggle("active",x.dataset.page===p));if($("#pageTitle"))$("#pageTitle").textContent=$("#page-"+p)?.querySelector("h1")?.textContent||p;window.scrollTo(0,0)};
 $$("[data-page]").forEach(x=>x.onclick=()=>navigate(x.dataset.page));
 window.logout=()=>{localStorage.removeItem("mb_session");location.href="login.html"};
 window.showToast=m=>{const t=$("#toast");if(!t)return;t.textContent=m;t.classList.add("show");clearTimeout(window.__t);window.__t=setTimeout(()=>t.classList.remove("show"),2500)};
 window.toggleUserMenu=()=>$("#userDropdown")?.classList.toggle("show");
 $("#hamburger")?.addEventListener("click",()=>$("#sidebar")?.classList.toggle("open"));
})();

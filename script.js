const body=document.body;
const themeBtn=document.getElementById("themeBtn");
const langBtn=document.getElementById("langBtn");
const menuBtn=document.getElementById("menuBtn");
const nav=document.getElementById("navLinks");

function setTheme(mode){
  body.classList.toggle("dark",mode==="dark");
  themeBtn.textContent=mode==="dark"?"☀":"☾";
  localStorage.setItem("nmsc-theme",mode);
}
function setLanguage(lang){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-ar][data-en]").forEach(el=>{
    el.innerHTML=el.dataset[lang];
  });
  langBtn.textContent=lang==="ar"?"EN":"ع";
  localStorage.setItem("nmsc-language",lang);
}
themeBtn.addEventListener("click",()=>setTheme(body.classList.contains("dark")?"light":"dark"));
langBtn.addEventListener("click",()=>setLanguage(document.documentElement.lang==="ar"?"en":"ar"));
menuBtn.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
setTheme(localStorage.getItem("nmsc-theme")||"light");
setLanguage(localStorage.getItem("nmsc-language")||"ar");
document.getElementById("year").textContent=new Date().getFullYear();

const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const images = [
 {id:1,title:"Архитектура будущего",cat:"Архитектура",author:"studio.form",height:270,url:"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=700"},
 {id:2,title:"Тихое утро в горах",cat:"Природа",author:"nature.archive",height:340,url:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700"},
 {id:3,title:"Минимализм в деталях",cat:"Дизайн",author:"mono.design",height:220,url:"https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=700"},
 {id:4,title:"Легенда на дороге",cat:"Авто",author:"motion.lab",height:300,url:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700"},
 {id:5,title:"Форма и пространство",cat:"Архитектура",author:"arch.daily",height:250,url:"https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=700"},
 {id:6,title:"Технологии завтра",cat:"Технологии",author:"future.everyday",height:320,url:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=700"},
 {id:7,title:"Цветовая история",cat:"Дизайн",author:"visual.notes",height:230,url:"https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=700"},
 {id:8,title:"Городские маршруты",cat:"Путешествия",author:"urban.roamer",height:310,url:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700"},
 {id:9,title:"Новая классика",cat:"Мода",author:"the.style.edit",height:350,url:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700"},
 {id:10,title:"Свет и бетон",cat:"Архитектура",author:"arch.daily",height:260,url:"https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=700"},
 {id:11,title:"Побег к океану",cat:"Природа",author:"earth.frames",height:300,url:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700"},
 {id:12,title:"Рабочее пространство",cat:"Дизайн",author:"workspace.club",height:240,url:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700"},
 {id:13,title:"Скорость и стиль",cat:"Авто",author:"motion.lab",height:280,url:"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=700"},
 {id:14,title:"Цифровой мир",cat:"Технологии",author:"future.everyday",height:320,url:"https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700"},
 {id:15,title:"Палитра природы",cat:"Природа",author:"earth.frames",height:260,url:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700"},
 {id:16,title:"Городская эстетика",cat:"Архитектура",author:"urban.roamer",height:340,url:"https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=700"}
];
let saved = JSON.parse(localStorage.getItem("vgs_saved") || "[]");
let customPosts = JSON.parse(localStorage.getItem("vgs_posts") || "[]");
let currentCategory = "Все", currentView = "home", searchTerm = "";
let toastTimer;
const allImages = () => [...customPosts, ...images];
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2400)}
function saveData(){localStorage.setItem("vgs_saved",JSON.stringify(saved));localStorage.setItem("vgs_posts",JSON.stringify(customPosts))}
function card(item){const isSaved=saved.includes(item.id);return `<article class="pin-card" data-id="${item.id}"><div class="pin-image-wrap"><img class="pin-image" src="${item.url}" alt="${item.title}" loading="lazy" style="height:${item.height||270}px" onerror="this.style.display='none';this.parentElement.style.minHeight='180px';this.parentElement.style.background='linear-gradient(135deg,#29233c,#263b45)'"><div class="pin-overlay"></div><button class="pin-save" data-save="${item.id}">${isSaved?"Сохранено":"Сохранить"}</button></div><div class="pin-meta"><div><b>${escapeHTML(item.title)}</b><small>${escapeHTML(item.author||"mustafo")} · ${escapeHTML(item.cat)}</small></div><button class="pin-more" data-save="${item.id}" title="Сохранить"><i data-lucide="${isSaved?"bookmark-check":"bookmark"}"></i></button></div></article>`}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderFeed(){
 let data=allImages().filter(x=>(currentCategory==="Все"||x.cat===currentCategory)&&(`${x.title} ${x.cat} ${x.author}`.toLowerCase().includes(searchTerm)));
 if(currentView==="saved")data=data.filter(x=>saved.includes(x.id));
 if(currentView==="trending")data=data.filter((x,i)=>[1,4,6,9,13,15].includes(x.id));
 $("#feed").innerHTML=data.map(card).join("");$("#emptyState").classList.toggle("hidden",data.length>0);$("#feed").classList.toggle("hidden",data.length===0);
 $("#savedCount").textContent=saved.length;$("#postCount").textContent=customPosts.length;
 if(window.lucide)lucide.createIcons();
}
function setView(view){
 currentView=view;$("#hero").classList.toggle("hidden",!["home","explore","trending","saved"].includes(view));
 $("#sectionTitle").textContent=({home:"Открой свой поток",explore:"Исследуй идеи",trending:"Сейчас популярно",saved:"Твои сохранения"})[view]||"Открой свой поток";
 $("#sectionEyebrow").textContent=({home:"ПОДБОРКА ДЛЯ ТЕБЯ",explore:"ИССЛЕДУЙ ВСЕЛЕННУЮ VGS",trending:"ВЫБОР СООБЩЕСТВА",saved:"ТВОЯ ЛИЧНАЯ ГАЛЕРЕЯ"})[view]||"ПОДБОРКА ДЛЯ ТЕБЯ";
 const studio=view==="studio",profile=view==="profile",chat=view==="chat";
 $("#studioView").classList.toggle("hidden",!studio);$("#profileView").classList.toggle("hidden",!profile);$("#chatView").classList.toggle("hidden",!chat);
 $("#categoryChips").classList.toggle("hidden",studio||profile||chat);$("#sectionTitle").parentElement.parentElement.classList.toggle("hidden",studio||profile||chat);
 $("#feed").classList.toggle("hidden",studio||profile||chat);$("#emptyState").classList.add("hidden");
 $("#pageCrumb").textContent=({home:"Главная",explore:"Обзор",trending:"В тренде",saved:"Сохранённое",studio:"VGS Studio",profile:"Профиль",chat:"Сообщения"})[view]||"Главная";
 $$(".nav-item,.mobile-nav button").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 if(profile){$("#profileFeed").innerHTML=allImages().filter(x=>saved.includes(x.id)).map(card).join("");$("#savedCount").textContent=saved.length}
 if(!studio&&!profile&&!chat)renderFeed();
 if(window.lucide)lucide.createIcons();
 window.scrollTo({top:0,behavior:"smooth"});
}
function toggleSave(id){id=Number(id);saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];saveData();renderFeed();if(currentView==="profile")$("#profileFeed").innerHTML=allImages().filter(x=>saved.includes(x.id)).map(card).join("");toast(saved.includes(id)?"Добавлено в сохранённое":"Удалено из сохранённого")}
$$("[data-view]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
$("#feed").addEventListener("click",e=>{const b=e.target.closest("[data-save]");if(b){e.stopPropagation();toggleSave(b.dataset.save)}});
$("#profileFeed").addEventListener("click",e=>{const b=e.target.closest("[data-save]");if(b)toggleSave(b.dataset.save)});
$("#categoryChips").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;currentCategory=b.dataset.category;$$(".chip").forEach(c=>c.classList.toggle("active",c===b));renderFeed()});
$("#searchInput").addEventListener("input",e=>{searchTerm=e.target.value.toLowerCase().trim();if(currentView==="studio"||currentView==="profile"||currentView==="chat")setView("home");renderFeed()});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus()}if(e.key==="Escape")$("#createModal").classList.add("hidden")});
$("#resetSearch").onclick=()=>{$("#searchInput").value="";searchTerm="";currentCategory="Все";$$(".chip").forEach((c,i)=>c.classList.toggle("active",i===0));renderFeed()};
$("#seeAll").onclick=()=>setView("explore");$("#heroExplore").onclick=()=>setView("explore");$("#heroStudio").onclick=()=>setView("studio");$("#studioShortcut").onclick=()=>setView("studio");
$("#themeToggle").onclick=()=>{document.body.classList.toggle("light");localStorage.setItem("vgs_theme",document.body.classList.contains("light")?"light":"dark");toast("Тема изменена")};
if(localStorage.getItem("vgs_theme")==="light")document.body.classList.add("light");
$("#mobileMenu").onclick=()=>$("#sidebar").classList.toggle("open");
$("#createButton").onclick=()=>$("#createModal").classList.remove("hidden");
$$("[data-close]").forEach(b=>b.onclick=()=>$("#createModal").classList.add("hidden"));
$("#createModal").addEventListener("click",e=>{if(e.target.id==="createModal")$("#createModal").classList.add("hidden")});
$("#postForm").onsubmit=e=>{e.preventDefault();const url=$("#postImage").value.trim();if(!/^https?:\/\//i.test(url)){toast("Нужна корректная ссылка на изображение");return}customPosts.unshift({id:Date.now(),title:$("#postTitle").value.trim(),cat:$("#postCategory").value,author:"Mustafo",height:270,url});saveData();e.target.reset();$("#createModal").classList.add("hidden");setView("home");toast("Публикация добавлена!")};
$("#generateConcept").onclick=()=>{const p=$("#aiPrompt").value.trim();if(!p){toast("Сначала опиши свою идею");return}$("#conceptOutput").classList.remove("hidden");$("#conceptOutput").innerHTML=`<b>ТВОЙ КОНЦЕПТ</b><br><br><b>${escapeHTML(p)}</b><br><br>Направление: современный визуальный стиль · Композиция: выразительный главный объект · Палитра: глубокие оттенки с ярким акцентом · Настроение: кинематографичное и атмосферное.<br><br><small>Это демонстрационный текстовый концепт. Для настоящей генерации изображений потребуется подключить AI API.</small>`;toast("Концепт готов")};
$("#makeMoodboard").onclick=()=>{setView("home");currentCategory="Дизайн";$$(".chip").forEach(c=>c.classList.toggle("active",c.dataset.category==="Дизайн"));renderFeed();toast("Подборка для мудборда открыта")};
$("#posterIdeas").onclick=()=>{$("#aiPrompt").value="Постер в стиле минимализм, контрастная типографика и выразительная композиция";setView("studio");toast("Идея добавлена в Studio")};
$("#addCollection").onclick=()=>{const name=prompt("Название новой коллекции:");if(!name||!name.trim())return;const b=document.createElement("button");b.className="collection-link";b.dataset.collection=name.trim();b.innerHTML=`<span class="collection-color"></span>${escapeHTML(name.trim())}`;$("#collectionList").append(b);b.onclick=()=>{toast("Коллекция «"+name.trim()+"» создана. Сохраняй в неё идеи в следующем обновлении.")};toast("Коллекция создана")};
$$(".collection-link").forEach(b=>b.onclick=()=>{currentCategory="Все";setView("saved");toast("Коллекция: "+b.dataset.collection)});
$("#notifications").onclick=()=>toast("Пока новых уведомлений нет");
$("#editProfile").onclick=()=>{const n=prompt("Как тебя называть?","Mustafo");if(n&&n.trim()){$(".profile-info h2").textContent=n.trim();toast("Имя профиля обновлено до перезагрузки страницы")}};
$("#chatForm").onsubmit=e=>{e.preventDefault();const input=$("#chatInput"),msg=input.value.trim();if(!msg)return;const div=document.createElement("div");div.className="message sent";div.textContent=msg;$("#chatMessages").append(div);input.value="";$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;setTimeout(()=>{const reply=document.createElement("div");reply.className="message received";reply.textContent="Классная мысль! Продолжай делиться идеями в VGS.";$("#chatMessages").append(reply);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight},700)};
renderFeed();if(window.lucide)lucide.createIcons();

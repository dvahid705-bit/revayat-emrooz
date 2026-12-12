const articles = [
 {id:1,category:"جامعه",title:"روایت یک شهر؛ وقتی جزئیات، تصویر بزرگ‌تری می‌سازند",excerpt:"نگاهی به نقش روایت‌های محلی در فهم بهتر اتفاق‌های روزمره.",date:"نمونه نمایشی",symbol:"شهر",body:"این یک مطلب نمونه برای نمایش ساختار رسانه است. برای انتشار عمومی، متن باید با اطلاعات واقعی، بررسی‌شده و منابع معتبر جایگزین شود. روایت امروز تلاش می‌کند میان سرعت انتشار و دقت در خبررسانی تعادل برقرار کند."},
 {id:2,category:"جهان",title:"جهان در قاب تازه؛ پرسش‌هایی فراتر از تیترها",excerpt:"چگونه زمینه‌های یک رویداد به درک دقیق‌تر خبر کمک می‌کنند؟",date:"نمونه نمایشی",symbol:"جهان",body:"این متن نمونه است و ادعای خبری واقعی ندارد. در نسخه نهایی، گزارش‌های بین‌المللی باید با ذکر منبع، تاریخ و تفکیک خبر از تحلیل منتشر شوند."},
 {id:3,category:"فرهنگ",title:"قصه‌هایی که در میان شلوغی خبرها شنیده نمی‌شوند",excerpt:"نگاهی کوتاه به آدم‌ها، تجربه‌ها و روایت‌های کمتر دیده‌شده.",date:"نمونه نمایشی",symbol:"فرهنگ",body:"این بخش برای انتشار گزارش‌های فرهنگی در نظر گرفته شده است. محتوای واقعی باید پس از گفت‌وگو، تحقیق و راستی‌آزمایی در این قسمت قرار بگیرد."},
 {id:4,category:"یادداشت",title:"خبرها می‌گذرند؛ مسئولیت روایت باقی می‌ماند",excerpt:"یادداشتی درباره دقت، انصاف و احترام به مخاطب در رسانه.",date:"یادداشت نمونه",symbol:"یادداشت",body:"رسانه فقط پنجره‌ای برای دیدن اتفاق‌ها نیست؛ مسئولیتی است برای دقیق دیدن و منصفانه روایت کردن. این یادداشت نمونه است و می‌تواند با نوشته سردبیر جایگزین شود."},
 {id:5,category:"جامعه",title:"از یک پرسش ساده تا گزارشی که باید جدی گرفته شود",excerpt:"چرا پرسیدن سؤال درست، بخش مهمی از روزنامه‌نگاری است؟",date:"نمونه نمایشی",symbol:"پرسش",body:"این متن برای نمایش کارت گزارش و صفحه جزئیات است. لطفاً پیش از انتشار، اطلاعات و نقل‌قول‌ها را مستقل بررسی کنید."},
 {id:6,category:"جهان",title:"آن‌سوی تصویر؛ اهمیت بررسی منبع و زمینه",excerpt:"چند نکته درباره خواندن مسئولانه خبرها در فضای آنلاین.",date:"نمونه نمایشی",symbol:"تحلیل",body:"این مطلب نمونه است. نسخه نهایی باید بر پایه داده‌های قابل اتکا و پیوند به منابع اصلی تنظیم شود."}
];
let activeFilter = "همه";
const grid = document.getElementById("newsGrid");
const search = document.getElementById("searchInput");
function render(){
 const q=search.value.trim().toLowerCase();
 const filtered=articles.filter(a=>(activeFilter==="همه"||a.category===activeFilter) && (a.title+" "+a.excerpt+" "+a.category).toLowerCase().includes(q));
 grid.innerHTML=filtered.map(a=>`<article class="news-card" tabindex="0" role="button" data-id="${a.id}" aria-label="خواندن ${a.title}">
  <div class="card-art">${a.symbol}</div><div class="card-content"><span class="card-category">${a.category}</span><h3>${a.title}</h3><p>${a.excerpt}</p><div class="card-meta"><span>${a.date}</span><span>ادامه روایت ←</span></div></div></article>`).join("");
 document.getElementById("emptyState").hidden=filtered.length>0;
}
document.getElementById("filters").addEventListener("click",e=>{
 const b=e.target.closest("button[data-filter]");if(!b)return;
 activeFilter=b.dataset.filter;
 document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render();
});
search.addEventListener("input",render);
function openArticle(id){
 const a=articles.find(x=>x.id===Number(id));if(!a)return;
 document.getElementById("dialogCategory").textContent=a.category;
 document.getElementById("dialogTitle").textContent=a.title;
 document.getElementById("dialogMeta").textContent=a.date+" · تحریریه روایت امروز";
 document.getElementById("dialogBody").textContent=a.body;
 document.getElementById("articleDialog").showModal();
}
grid.addEventListener("click",e=>{const c=e.target.closest(".news-card");if(c)openArticle(c.dataset.id)});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("news-card")){e.preventDefault();openArticle(e.target.dataset.id)}});
document.getElementById("dialogClose").addEventListener("click",()=>document.getElementById("articleDialog").close());
document.getElementById("articleDialog").addEventListener("click",e=>{if(e.target.id==="articleDialog")e.target.close()});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("navInner").classList.toggle("mobile-open"));
document.getElementById("todayDate").textContent=new Intl.DateTimeFormat("fa-IR",{weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(new Date());
render();

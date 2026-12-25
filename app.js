var LANGS = new Array(
  { c: "RU", n: "Русский", l1: "Все Дни Рождения здесь!", l2: "Больше не нужно гадать, что подарить", l3: "Маг<span class='i-heart-wrap'>ı<span class='heart-dot'>♥</span></span>я желаний", l4: "Исполни мечту!!!", b: "НАЧАТЬ" },
  { c: "KZ", n: "Қазақша", l1: "Барлық Туған Күндер осында!", l2: "Не сыйлаймын деп бас қатырмаңыз", l3: "Тілектер сиқыры", l4: "Арманды орында!!!", b: "БАСТАУ" },
  { c: "EN", n: "English", l1: "ALL Birthdays in one place!", l2: "No need to guess about gifts", l3: "W<span class='i-heart-wrap'>ı<span class='heart-dot'>♥</span></span>sh magic", l4: "Make dreams come true!!!", b: "GET STARTED" },
  { c: "ES", n: "Español", l1: "¡Todos los cumpleaños aquí!", l2: "Ya no tienes que adivinar qué regalar", l3: "Magia de los deseos", l4: "¡Haz realidad un sueño!", b: "COMENZAR" },
  { c: "DE", n: "Deutsch", l1: "Alle Geburtstage an einem Ort!", l2: "Kein Rätselraten mehr bei Geschenken", l3: "Wunschmagie", l4: "Erfülle einen Traum!!!", b: "STARTEN" },
  { c: "FR", n: "Français", l1: "Tous les anniversaires ici !", l2: "Plus besoin de deviner quoi offrir", l3: "Magie des vœux", l4: "Réalise un rêve !!!", b: "COMMENCER" },
  { c: "TR", n: "Türkçe", l1: "Tüm Doğum Günleri burada!", l2: "Ne hediye alacağını düşünmene gerek yok", l3: "Dilek büyüsü", l4: "Bir hayali gerçekleştir!!!", b: "BAŞLA" },
  { c: "AR", n: "العربية", l1: "جميع أعياد الميلاد هنا!", l2: "لا داعي للتخمين بشأن الهدايا", l3: "سحر الأمنيات", l4: "حقق حلماً!!!", b: "ابدأ" },
  { c: "ZH", n: "中文", l1: "所有生日都在这里！", l2: "再也不用猜测送什么礼物了", l3: "愿望魔法", l4: "实现梦想！！！", b: "开始" },
  { c: "HI", n: "हिन्दी", l1: "सभी जन्मदिन यहाँ हैं!", l2: "अब उपहार के बारे में अनुमान न लगाएं", l3: "इच्छाओं का जादू", l4: "सपना पूरा करें!!!", b: "शुरू करें" },
  { c: "JA", n: "日本語", l1: "すべての誕生日がここに！", l2: "プレゼントに迷う必要はありません", l3: "願いの魔法", l4: "夢を叶えよう！！！", b: "始める" },
  { c: "KO", n: "한국어", l1: "모든 생일이 여기에!", l2: "더 이상 선물을 고민하지 마세요", l3: "소원의 마법", l4: "꿈을 이루어주세요!!!", b: "시작하기" }
);

function initSnow() {
  var box = document.getElementById("snow-layer");
  if (!box) return;
  var positions = new Array(3, 7, 12, 18, 42, 58, 82, 88, 93, 97);
  var html = "";
  for (var i = 0; i < positions.length; i++) {
    var left = positions.at(i);
    var dur = 8 + (i % 5) * 2;
    var delay = (i % 4) * 1.8;
    var size = (left > 30 && left < 70) ? 12 : 16;
    html += "<span class='flake' style='left:" + left + "%;font-size:" + size + "px;animation-duration:" + dur + "s;animation-delay:" + delay + "s'>❄</span>";
  }
  box.innerHTML = html;
}

var lMenu = document.getElementById("lang-menu");
if (lMenu) {
  for (var i = 0; i < LANGS.length; i++) {
    (function(x) {
      var b = document.createElement("button");
      b.className = "lang-item";
      b.innerText = x.c + " — " + x.n;
      b.onclick = function() {
        document.getElementById("cur-lang").innerText = "👑 " + x.c + " ▾";
        document.getElementById("c-l1").innerText = x.l1;
        document.getElementById("c-l2").innerText = x.l2;
        document.getElementById("c-l3").innerHTML = x.l3;
        document.getElementById("c-l4").innerText = x.l4;
        document.getElementById("c-btn").innerText = x.b;
        lMenu.classList.add("hidden");
      };
      lMenu.appendChild(b);
    })(LANGS.at(i));
  }
}

function toggleLang() {
  if (lMenu) lMenu.classList.toggle("hidden");
}

var mageLvl = Number(localStorage.getItem("gv_mlvl") || 0);
var pendingFulfillers = JSON.parse(localStorage.getItem("gv_pend") || "null") || new Array();
var showSecret = false;
var radarFilter = "all";
var branchKid = 12;
var shortFamilyOnly = false;
var activeChatRoom = "general";

var wishes = JSON.parse(localStorage.getItem("gv_wishes") || "null") || new Array(
  { id: 1, sec: false, name: "Новый iPhone 18 Pro", cost: "$1300", bookedBy: "" },
  { id: 2, sec: false, name: "Джинсы классические", cost: "$120", bookedBy: "Настенька" },
  { id: 3, sec: false, name: "Автомобиль RRL 322", cost: "Мечта", bookedBy: "" }
);

function getFutureDate(days) {
  var d = new Date(Date.now() + days * 86400000);
  var m = String(d.getMonth() + 1).padStart(2, "0");
  var day = String(d.getDate()).padStart(2, "0");
  return "1997-" + m + "-" + day;
}

var people = JSON.parse(localStorage.getItem("gv_people") || "null") || new Array(
  { id: 1, grp: "clan", name: "Ксения дочь", date: getFutureDate(0), time: "01:40", wish: "Золотой браслет", bookedBy: "" },
  { id: 2, grp: "clan", name: "Камилла дочь", date: getFutureDate(6), time: "13:40", wish: "Планшет для рисования", bookedBy: "Мама" },
  { id: 3, grp: "clan", name: "Рита дочь", date: getFutureDate(22), time: "16:40", wish: "Велосипед", bookedBy: "" },
  { id: 4, grp: "friends", name: "Вася друг", date: getFutureDate(2), time: "19:00", wish: "Набор для барбекю", bookedBy: "" },
  { id: 5, grp: "colleagues", name: "Таня коллега", date: getFutureDate(8), time: "10:15", wish: "Кофемашина", bookedBy: "" }
);

var chatRooms = {
  general: new Array(
    { who: "Анастасия (Маг 9)", ava: "icon.png.jpg", txt: "Исполнила желание в общем круге — мой уровень вырос до 9!" },
    { who: "Руслан", ava: "icon.png.jpg", txt: "Всем привет! Кто готов исполнить мечту сегодня?" }
  ),
  clan: new Array(
    { who: "Настенька ❤️", ava: "icon.png.jpg", txt: "Родные, у Ксении сегодня ДР! Я уже заглянула в её Карту Желаний." },
    { who: "Ритуля ❤️", ava: "icon.png.jpg", txt: "Давайте обсудим время сбора и подарок!" }
  ),
  friends: new Array(
    { who: "Вася друг", ava: "icon.png.jpg", txt: "Друзья, скоро собираемся на выходных!" }
  ),
  colleagues: new Array(
    { who: "Таня коллега", ava: "icon.png.jpg", txt: "Коллеги, не забудьте про поздравление в пятницу." }
  ),
  secret: new Array(
    { who: "Система GolVert 🔒", ava: "icon.png.jpg", txt: "Именинник заблокирован в этой комнате навсегда! Обсуждайте сюрприз свободно." }
  )
};

var newsFeed = new Array(
  { title: "Анастасия утвердилась в МАГ 9 уровня! ✨", txt: "Исполнила 9 заветных желаний родных и друзей.", videoUrl: "" },
  { title: "🎥 ВИДЕО ОТЗЫВ: «МНЕ ПОДАРИЛИ МЕЧТУ!»", txt: "Счастливый именинник поблагодарил свой Род за исполнение желания №1!", videoUrl: "" }
);

function enterApp() {
  document.getElementById("scr-cover").classList.add("hidden");
  document.getElementById("snow-layer").classList.add("hidden");
  document.getElementById("app-main").classList.remove("hidden");
  document.getElementById("bottom-nav").classList.remove("hidden");
  switchTab("acc");
}

function switchTab(t) {
  var tabs = new Array("acc", "tree", "chat", "news", "search");
  for (var i = 0; i < tabs.length; i++) {
    var x = tabs.at(i);
    document.getElementById("tab-" + x).classList.add("hidden");
    document.getElementById("nav-" + x).classList.remove("active");
  }
  document.getElementById("tab-" + t).classList.remove("hidden");
  document.getElementById("nav-" + t).classList.add("active");
}

function renderMage() {
  var b = document.getElementById("mage-badge");
  b.className = "lvl-pillar " + (mageLvl >= 10 ? "lvl-10" : "lvl-" + mageLvl);
  b.innerHTML = mageLvl >= 10 ? mageLvl + "<br/><small style='font-size:8px'>ВЫСШ</small>" : String(mageLvl);
  var btn = document.getElementById("btn-mage");
  if (pendingFulfillers.length > 0) btn.classList.add("notify");
  else btn.classList.remove("notify");
}

function renderWishes() {
  var html = "";
  var num = 0;
  for (var i = 0; i < wishes.length; i++) {
    var w = wishes.at(i);
    if (w.sec === showSecret) {
      num++;
      var bookTag = w.bookedBy ? "<span style='color:#2ecc71;font-size:11px;font-weight:800'> • 🔒 Забронировал: " + w.bookedBy + "</span>" : "";
      html += "<div style='display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.1)'>" +
        "<div><b>" + num + ". " + w.name + "</b>" + bookTag + "<br/><small style='color:var(--gold)'>" + w.cost + "</small></div>" +
        "<div style='display:flex;gap:5px'>" +
        "<button class='btn-gold' style='font-size:11px;padding:6px 9px' onclick='openFulfill(" + w.id + "," + num + ")'>Исполнить</button>" +
        "<button class='btn-red-rim' style='font-size:11px;padding:6px 8px' onclick='delWish(" + w.id + ")'>🗑</button>" +
        "</div></div>";
    }
  }
  document.getElementById("wishes-list").innerHTML = html || "<p style='font-size:12px;color:var(--mut)'>Список пока пуст.</p>";
}

function toggleSecretWishes() {
  showSecret = !showSecret;
  document.getElementById("wishes-title").innerText = showSecret ? "🔒 ТАЙНАЯ КАРТА ЖЕЛАНИЙ" : "МОЯ КАРТА ЖЕЛАНИЙ";
  renderWishes();
}

function promptAddWish() {
  var n = prompt("Введите название мечты (например: Новый iPhone 18 Pro):");
  if (!n || !n.trim()) return;
  var c = prompt("Примерная стоимость:", "$500");
  wishes.push({ id: Date.now(), sec: showSecret, name: n.trim(), cost: c || "Мечта", bookedBy: "" });
  localStorage.setItem("gv_wishes", JSON.stringify(wishes));
  renderWishes();
}

function delWish(id) {
  wishes = wishes.filter(function(w) { return w.id !== id; });
  localStorage.setItem("gv_wishes", JSON.stringify(wishes));
  renderWishes();
}

function openFulfill(id, num) {
  var w = wishes.find(function(x) { return x.id === id; });
  if (!w) return;
  var dLink = document.getElementById("reg-destream").value.trim() || "https://destream.net";
  document.getElementById("modal-root").innerHTML =
    "<div class='modal open'><div class='modal-box'>" +
    "<button class='modal-close' onclick='closeModal()'>✕</button>" +
    "<h3 style='color:var(--light);margin-bottom:8px'>🎁 Исполнить желание №" + num + "</h3>" +
    "<p style='font-size:13px;color:var(--mut);margin-bottom:12px'>Мечта: <b>" + w.name + "</b> (" + w.cost + "). Выберите действие:</p>" +
    "<button class='btn-green-rim' style='width:100%;margin-bottom:8px' onclick='sendDirectMsg();closeModal()'>1. Написать в личку и обсудить детали</button>" +
"2. Перевести донат через Destream (Подарок №" + num + ")" +
"🔒 Забронировать подарок за собой (без дублей)" +
"";
}
function bookWish(id) {
var who = document.getElementById("reg-nam").value.trim() || "Друг Клана";
var w = wishes.find(function(x) { return x.id === id; });
if (w) {
w.bookedBy = who;
localStorage.setItem("gv_wishes", JSON.stringify(wishes));
renderWishes();
}
closeModal();
alert("🔒 Подарок забронирован за вами! Теперь другие участники увидят бронь.");
}
function registerFulfill(id) {
var sender = prompt("Укажите ваше Имя аккаунта, чтобы владелец подтвердил повышение вашего Статуса Мага:", "Александр (Маг)");
if (sender && sender.trim()) {
pendingFulfillers.push(sender.trim());
localStorage.setItem("gv_pend", JSON.stringify(pendingFulfillers));
renderMage();
}
closeModal();
}
function openMageConfirm() {
if (pendingFulfillers.length === 0) {
alert("✨ Уровень Мага повышается только после того, как другой участник нажмёт «Исполнить желание» и вы подтвердите получение подарка или доната.");
return;
}
var listHtml = "";
for (var i = 0; i < pendingFulfillers.length; i++) {
var name = pendingFulfillers.at(i);
listHtml += "" +
"👤 " + name + "" +
"✅ Подтвердить (+1 Уровень)" +
"";
}
document.getElementById("modal-root").innerHTML =
"" +
"✕" +
"✨ Подтверждение исполнения желания" +
"Подтвердите получение подарка/доната, чтобы повысить уровень Мага дарителю:" +
listHtml + "";
}
function confirmOneMage(idx) {
var who = pendingFulfillers.at(idx);
pendingFulfillers.splice(idx, 1);
localStorage.setItem("gv_pend", JSON.stringify(pendingFulfillers));
mageLvl += 1;
localStorage.setItem("gv_mlvl", String(mageLvl));
renderMage();
closeModal();
alert("🎉 Вы подтвердили подарок от «" + who + "»! Уровень Мага повышен до " + mageLvl + "!");
}
function saveAccount() {
var dLink = document.getElementById("reg-destream").value.trim();
if (dLink.indexOf("http") === 0) {
var btn = document.getElementById("destream-btn");
btn.href = dLink;
btn.innerText = "Донат ↗";
}
alert("✅ Данные аккаунта сохранены в систему GolVert!");
}
function loadAva(inp) {
if (inp.files && inp.files.item(0)) {
var r = new FileReader();
r.onload = function(e) { document.getElementById("ava-img").src = e.target.result; };
r.readAsDataURL(inp.files.item(0));
}
}
function sendDirectMsg() {
switchTab("chat");
document.getElementById("chat-input").focus();
}
function daysTo(ds) {
var n = new Date();
n.setHours(0, 0, 0, 0);
var p = ds.split("-");
var nx = new Date(n.getFullYear(), Number(p.at(1)) - 1, Number(p.at(2)));
if (nx < n) nx.setFullYear(n.getFullYear() + 1);
return Math.round((nx - n) / 86400000);
}
function renderRadar() {
var list = people.filter(function(p) { return radarFilter === "all" || p.grp === radarFilter || p.grp === "clan"; });
list.sort(function(a, b) { return daysTo(a.date) - daysTo(b.date); });
var html = "";
for (var i = 0; i < list.length; i++) {
var p = list.at(i);
var left = daysTo(p.date);
var age = new Date().getFullYear() - Number(p.date.split("-").at(0));
var cls = "dot-green";
var statusTxt = "До ДР осталось " + left + " дн.";
if (left === 0) {
cls = "dot-red blink";
statusTxt = "🎉 СЕГОДНЯ ДР! Исполнилось " + age + " лет! До ДР осталось 0 дн.";
} else if (left <= 3) {
cls = "dot-red";
statusTxt = "🔥 До ДР осталось " + left + " дн. (" + age + " лет)";
} else if (left <= 9) {
cls = "dot-yellow";
statusTxt = "🟡 До ДР осталось " + left + " дн. (" + age + " лет)";
}
var bInfo = p.bookedBy ? " • 🔒 Бронь: " + p.bookedBy : "";
html += "" +
"" +
"" + p.name + " • " + p.date + " (" + p.time + ")" +
"" + statusTxt + " • 🎁 " + p.wish + bInfo + "";
}
document.getElementById("radar-list").innerHTML = html;
}
function openPersonWish(id) {
var p = people.find(function(x) { return x.id === id; });
if (!p) return;
document.getElementById("modal-root").innerHTML =
"" +
"✕" +
"🎁 Карта желаний: " + p.name + "" +
"Мечта: " + p.wish + "Статус брони: " + (p.bookedBy ? "🔒 Забронировал " + p.bookedBy : "Свободно") + "" +
"🔒 Забронировать подарок за собой" +
"💬 Обсудить в чате с роднёй" +
"";
}
function bookPersonGift(id) {
var who = document.getElementById("reg-nam").value.trim() || "Я (Владелец)";
var p = people.find(function(x) { return x.id === id; });
if (p) {
p.bookedBy = who;
localStorage.setItem("gv_people", JSON.stringify(people));
renderRadar();
}
closeModal();
}
function setRadarFilter(f) {
radarFilter = f;
document.getElementById("f-all").classList.toggle("active", f === "all");
document.getElementById("f-fr").classList.toggle("active", f === "friends");
document.getElementById("f-co").classList.toggle("active", f === "colleagues");
renderRadar();
}
function promptAddPerson() {
var n = prompt("Имя и чин (например: Ксения дочь или Вася друг):");
if (!n || !n.trim()) return;
var d = prompt("Дата рождения в формате ГГГГ-ММ-ДД:", getFutureDate(3));
if (!d) return;
var g = prompt("Группа: clan (Род), friends (Друзья) или colleagues (Коллеги):", "clan");
var w = prompt("Главная мечта именинника:", "Сюрприз");
people.push({ id: Date.now(), grp: g || "clan", name: n.trim(), date: d.trim(), time: "12:00", wish: w || "Сюрприз", bookedBy: "" });
localStorage.setItem("gv_people", JSON.stringify(people));
renderRadar();
}
function selectKid(n) { branchKid = n; renderTree(); }
function toggleTreeScope() {
shortFamilyOnly = !shortFamilyOnly;
document.getElementById("btn-scope").innerText = shortFamilyOnly ? "🌳 Развернуть весь Род" : "👪 Свернуть до ближней семьи";
renderTree();
}
function claimInTree() {
alert("🔗 Поиск по Древам Рода: введите ваше ФИО и дату рождения в поиске (вкладка 🔍), чтобы найти себя в ветви родственника и подтвердить объединение аккаунтов в единый Род!");
}
function renderTree() {
var son = branchKid === 12 ? "Абдулла (12-й сын)" : "Рафкат (" + branchKid + "-й сын) и жена Ася";
var kidList = new Array(1, 2, 3, 4, 5, 6, 7, 8, 9, 12);
var nums = "";
for (var i = 0; i < kidList.length; i++) {
var n = kidList.at(i);
nums += "" + n + "";
}
var near =
"Родители и БлижниеМама НазиляОтец Равиль" +
"Моя Семья, Братья и СёстрыСупруга / Сестра + Муж👑 Я (Детей: 3)" +
"Дети и ВнукиДочери: Ксения, Камилла, РитаВнуки: Марсель, Эвелина, Амели";
var ancestors =
"1. Пращуры (Детей: 12)Прабабушка Бибифакия" + nums + "Прадед Хабибрахман" +
"2. Деды и БабушкиБабушка Марзия" + son + "";
document.getElementById("tree-canvas").innerHTML = shortFamilyOnly ? near : (ancestors + near);
}
function setChatRoom(room, btn) {
activeChatRoom = room;
var tabs = document.querySelectorAll("#tab-chat .ctab");
for (var i = 0; i < tabs.length; i++) tabs.at(i).classList.remove("active");
if (btn) btn.classList.add("active");
var names = { general: "ОБЩИЙ ЧАТ СООБЩЕСТВА", clan: "РОДОВОЙ ЧАТ КЛАНА", friends: "ЧАТ ДРУЗЕЙ", colleagues: "ЧАТ КОЛЛЕГ", secret: "🔒 СЕКРЕТНЫЙ ЧАТ БЕЗ ИМЕНИННИКА" };
document.getElementById("room-name").innerText = names[room] || room;
renderChat();
}
function createSecretChat() {
var w = prompt("Кого заблокировать в Секретном чате навсегда (имя именинника)?", "Ксения дочь");
if (w && w.trim()) {
chatRooms.secret.unshift({ who: "Система GolVert 🔒", ava: "icon.png.jpg", txt: "Именинник «" + w.trim() + "» заблокирован в этом чате навсегда!" });
setChatRoom("secret", null);
}
}
function renderChat() {
var list = chatRooms[activeChatRoom] || new Array();
var html = "";
for (var i = 0; i < list.length; i++) {
var m = list.at(i);
html += "" + m.who + "" + m.txt + "";
}
document.getElementById("chat-contacts").innerHTML = html;
}
function sendMsg() {
var inp = document.getElementById("chat-input");
if (!inp.value.trim()) return;
var myName = document.getElementById("reg-nam").value.trim() || "Я (Владелец)";
var myAva = document.getElementById("ava-img").src;
chatRooms[activeChatRoom].push({ who: myName, ava: myAva, txt: inp.value.trim() });
inp.value = "";
renderChat();
}
function renderNews() {
var html = "";
for (var i = 0; i < newsFeed.length; i++) {
var n = newsFeed.at(i);
var vid = n.videoUrl ? "" : "";
html += "" + n.title + "" + n.txt + "" + vid + "";
}
document.getElementById("news-list").innerHTML = html;
}
function uploadVideoFile(inp) {
if (inp.files && inp.files.item(0)) {
var url = URL.createObjectURL(inp.files.item(0));
var caption = prompt("Подпись к вашему видео-отзыву:", "Мне подарили мечту! Благодарю свой Род!");
newsFeed.unshift({ title: "🎥 ВИДЕО ОТЗЫВ: «МНЕ ПОДАРИЛИ МЕЧТУ!»", txt: caption || "Счастливый момент!", videoUrl: url });
renderNews();
}
}
function renderSearch() {
var q = document.getElementById("search-q").value.toLowerCase();
var html = "";
for (var i = 0; i < people.length; i++) {
var p = people.at(i);
if (p.name.toLowerCase().indexOf(q) !== -1 || p.wish.toLowerCase().indexOf(q) !== -1) {
html += "" +
"" + p.name + "🎁 " + p.wish + "" +
"" +
"Карта" +
"Это я (Слить род)" +
"";
}
}
document.getElementById("search-list").innerHTML = html;
}
function openSpirit() {
document.getElementById("spirit-orb").classList.add("awake");
document.getElementById("modal-root").innerHTML =
"" +
"✕" +
"" +
"🕯 Дух GolVert’a" +
"Свеча горит! Я знаю всю архитектуру GolVert: как привязать Destream, повысить Статус Мага, забронировать подарок в Горизонте Событий или объединить Родовое Древо." +
"" +
"Спросить Духа" +
"";
}
function askSpirit() {
var q = document.getElementById("sp-q").value.trim().toLowerCase();
if (!q) return;
var ans = "Загляни в Древо Рода — там в Горизонте Событий на фоне чёрной дыры видны все ближайшие ДР (40–9–3–1 дн.), а любой подарок можно забронировать за собой без дублей!";
if (q.indexOf("destream") !== -1 || q.indexOf("донат") !== -1 || q.indexOf("ссылк") !== -1) {
ans = "Нажми кнопку Destream в 7-м пункте анкеты, зарегистрируй свою ссылку и вставь её в поле — после нажатия «Завершить регистрацию» любой сможет перевести тебе донат на мечту!";
} else if (q.indexOf("маг") !== -1 || q.indexOf("уров") !== -1) {
ans = "Уровень Мага (от 0 чёрного до 10+ Высшего) растёт только за реальное исполнение желаний: когда кто-то нажмёт «Исполнить» в твоей карте, кнопка СТАТУС МАГ замигает для подтверждения.";
} else if (q.indexOf("древ") !== -1 || q.indexOf("род") !== -1 || q.indexOf("слит") !== -1) {
ans = "В Древе Рода можно свернуть схему до ближней семьи или раскрыть ветви детей по цифрам. А через Поиск можно найти себя в древе родственника и объединиться в единый Род!";
}
document.getElementById("sp-ans").innerText = "🕯 " + ans;
document.getElementById("sp-q").value = "";
}
function closeModal() {
document.getElementById("modal-root").innerHTML = "";
document.getElementById("spirit-orb").classList.remove("awake");
}
initSnow();
renderMage();
renderWishes();
renderRadar();
renderTree();
renderChat();
renderNews();
renderSearch();

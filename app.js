var BOOSTY_URL = "https://boosty.to" + "/gv.golvert/posts/d272d2a8-23c6-4066-88f2-c3718b7e338e";
var GUMROAD_URL = "https://golvert." + "https://gumroad.com";

var LANGS = [
  { c: "RU", n: "Русский", l1: "Все Дни Рождения здесь!", l2: "Больше не нужно гадать, что подарить", l3: "Маг<span class='heart-i'>i</span>я желаний", l4: "Исполни мечту!!!", b: "НАЧАТЬ" },
  { c: "KZ", n: "Қазақша", l1: "Барлық Туған Күндер осында!", l2: "Не сыйлаймын деп бас қатырмаңыз", l3: "Тілектер сиқыры", l4: "Арманды орында!!!", b: "БАСТАУ" },
  { c: "EN", n: "English", l1: "ALL Birthdays in one place!", l2: "No need to guess about gifts", l3: "W<span class='heart-i'>i</span>sh magic", l4: "Make dreams come true!!!", b: "GET STARTED" },
  { c: "ES", n: "Español", l1: "¡Todos los cumpleaños aquí!", l2: "Ya no tienes que adivinar qué regalar", l3: "Magia de los deseos", l4: "¡Haz realidad un sueño!", b: "COMENZAR" },
  { c: "DE", n: "Deutsch", l1: "Alle Geburtstage an einem Ort!", l2: "Kein Rätselraten mehr bei Geschenken", l3: "Wunschmagie", l4: "Erfülle einen Traum!!!", b: "STARTEN" },
  { c: "FR", n: "Français", l1: "Tous les anniversaires ici !", l2: "Plus besoin de deviner quoi offrir", l3: "Magie des vœux", l4: "Réalise un rêve !!!", b: "COMMENCER" },
  { c: "TR", n: "Türkçe", l1: "Tüm Doğum Günleri burada!", l2: "Ne hediye alacağını düşünmene gerek yok", l3: "Dilek büyüsü", l4: "Bir hayali gerçekleştir!!!", b: "BAŞLA" },
  { c: "AR", n: "العربية", l1: "جميع أعياد الميلاد هنا!", l2: "لا داعي للتخمين بشأن الهدايا", l3: "سحر الأمنيات", l4: "حقق حلماً!!!", b: "ابدأ" },
  { c: "ZH", n: "中文", l1: "所有生日都在这里！", l2: "再也不用猜测送什么礼物了", l3: "愿望魔法", l4: "实现梦想！！！", b: "开始" },
  { c: "HI", n: "हिन्दी", l1: "सभी जन्मदिन यहाँ हैं!", l2: "अब उपहार के बारे में अनुमान न लगाएं", l3: "इच्छाओं का जादू", l4: "सपना पूरा करें!!!", b: "शुरू करें" },
  { c: "JA", n: "日本語", l1: "すべての誕生日がここに！", l2: "プレゼントに迷う必要はありません", l3: "願いの魔法", l4: "夢を叶えよう！！！", b: "始める" },
  { c: "KO", n: "한국어", l1: "모든 생일이 여기에!", l2: "더 이상 선물을 고민하지 마세요", l3: "소원의 마법", l4: "꿈을 이루어주세요!!!", b: "시작하기" }
];

var lMenu = document.getElementById("lang-menu");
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

function toggleLang() {
  lMenu.classList.toggle("hidden");
}

var mageLvl = Number(localStorage.getItem("gv_mlvl") || 0);
var showSecret = false;
var radarFilter = "all";
var branchKid = 12;

var wishes = [
  { id: 1, sec: false, name: "1. Новый iPhone 18 Pro", cost: "$1300" },
  { id: 2, sec: false, name: "2. Джинсы классические", cost: "$120" },
  { id: 3, sec: false, name: "3. Автомобиль RRL 322", cost: "Мечта" }
];

function getFutureDate(days) {
  var d = new Date(Date.now() + days * 86400000);
  var m = String(d.getMonth() + 1).padStart(2, "0");
  var day = String(d.getDate()).padStart(2, "0");
  return "1997-" + m + "-" + day;
}

var people = [
  { id: 1, grp: "clan", name: "Ксения дочь", date: getFutureDate(0), time: "01:40", wish: "Золотой браслет" },
  { id: 2, grp: "clan", name: "Камилла дочь", date: getFutureDate(6), time: "13:40", wish: "Планшет" },
  { id: 3, grp: "clan", name: "Рита дочь", date: getFutureDate(22), time: "16:40", wish: "Велосипед" },
  { id: 4, grp: "friends", name: "Вася друг", date: getFutureDate(2), time: "19:00", wish: "Набор для барбекю" },
  { id: 5, grp: "colleagues", name: "Таня коллега", date: getFutureDate(8), time: "10:15", wish: "Кофемашина" }
];

var news = [
  { title: "Анастасия утвердилась в МАГ 9 уровня (IX мерность)! ✨", txt: "Исполнила 9 желаний родных и друзей." },
  { title: "🎥 ВИДЕО ОТЗЫВ: «МНЕ ПОДАРИЛИ МЕЧТУ!»", txt: "Счастливый именинник поблагодарил семью за исполнение желания №1!" },
  { title: "Сегодня День Рождения у Мамы! 🎂", txt: "Светофор напомнил заранее — подарок вручён!" }
];

var msgs = [
  { who: "Я (Заметки)", txt: "Личные заметки аккаунта", cnt: 0 },
  { who: "Настенька ❤️", txt: "Обсудим подарок для Ксении?", cnt: 2 },
  { who: "Ритуля ❤️", txt: "Я уже посмотрела её Карту Желаний!", cnt: 1 }
];

function enterApp() {
  document.getElementById("scr-cover").classList.add("hidden");
  document.getElementById("app-main").classList.remove("hidden");
  document.getElementById("bottom-nav").classList.remove("hidden");
  switchTab("acc");
}

function switchTab(t) {
  var tabs = ["acc", "tree", "chat", "news", "search"];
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
  b.className = "mage-lvl " + (mageLvl >= 10 ? "lvl-10" : "lvl-" + mageLvl);
  b.innerText = mageLvl >= 10 ? mageLvl + " Высший" : String(mageLvl);
}

function renderWishes() {
  var html = "";
  var num = 0;
  for (var i = 0; i < wishes.length; i++) {
    var w = wishes.at(i);
    if (w.sec === showSecret) {
      num++;
      html += "<div style='display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.1)'>" +
        "<div><b>" + w.name + "</b><br/><small style='color:var(--gold)'>" + w.cost + "</small></div>" +
        "<button class='btn-gold' style='font-size:11px;padding:7px 10px' onclick='openFulfill(\"" + w.name + "\"," + num + ")'>Исполнить желание</button>" +
        "</div>";
    }
  }
  document.getElementById("wishes-list").innerHTML = html;
}

function toggleSecretWishes() {
  showSecret = !showSecret;
  document.getElementById("wishes-title").innerText = showSecret ? "🔒 Тайная Карта Желаний (Только для вас)" : "✨ Моя Карта Желаний!!!";
  renderWishes();
}

function promptAddWish() {
  var n = prompt("Введите название новой мечты:");
  if (!n || !n.trim()) return;
  var c = prompt("Примерная стоимость:", "$500");
  wishes.push({ id: Date.now(), sec: showSecret, name: (wishes.length + 1) + ". " + n.trim(), cost: c || "Мечта" });
  renderWishes();
}

function closeRootModal() {
  document.getElementById("modal-root").innerHTML = "";
  document.getElementById("spirit-orb").classList.remove("awake");
}

function openFulfill(name, num) {
  var link = document.getElementById("reg-card").value.trim();
  var targetUrl = link.indexOf("http") === 0 ? link : BOOSTY_URL;
  document.getElementById("modal-root").innerHTML =
    "<div class='modal open'><div class='modal-box'>" +
    "<button class='modal-close' onclick='closeRootModal()'>✕</button>" +
    "<h3 style='color:var(--light);margin-bottom:8px'>🎁 Исполнить желание</h3>" +
    "<p style='font-size:13px;color:var(--mut);margin-bottom:12px'>Подарок: «" + name + "». Переведите средства с пометкой: «Подарок №" + num + " из списка желаний» или напишите в личку.</p>" +
    "<button class='btn-green-rim' style='margin-bottom:8px' onclick='switchTab(\"chat\");closeRootModal()'>1. Написать в личку и обсудить детали</button>" +
    "<a href='" + targetUrl + "' target='_blank' class='btn-gold' style='display:block;text-align:center;text-decoration:none;margin-bottom:10px' onclick='sendMageSignal()'>2. Перевести по ссылке с пометкой подарка</a>" +
    "<div style='border-top:1px solid rgba(255,255,255,.15);padding-top:10px;text-align:center'>" +
    "<p style='font-size:11px;color:var(--mut);margin-bottom:6px'>Официальные кассы GolVert (Full Mage):</p>" +
    "<div style='display:flex;gap:6px'>" +
    "<a href='" + BOOSTY_URL + "' target='_blank' class='btn-gold' style='flex:1;text-decoration:none;font-size:11px'>РФ / СБП (990 ₽)</a>" +
    "<a href='" + GUMROAD_URL + "' target='_blank' class='btn-red-rim' style='flex:1;text-decoration:none;font-size:11px'>Мир / РК ($10)</a>" +
    "</div></div></div></div>";
}

function sendMageSignal() {
  document.getElementById("btn-mage").classList.add("notify");
  closeRootModal();
}

function openMageConfirm() {
  document.getElementById("modal-root").innerHTML =
    "<div class='modal open'><div class='modal-box' style='text-align:center'>" +
    "<button class='modal-close' onclick='closeRootModal()'>✕</button>" +
    "<h3 style='color:var(--light);margin-bottom:8px'>✨ Подтверждение Статуса Мага</h3>" +
    "<p style='font-size:13px;color:#fff;margin-bottom:14px'>Поступил сигнал об исполнении желания из вашего списка! Подтвердить переход Мага на следующий уровень?</p>" +
    "<button class='btn-gold' style='width:100%' onclick='confirmMageUp()'>✅ Подтвердить (Повысить уровень Мага)</button>" +
    "</div></div>";
}

function confirmMageUp() {
  mageLvl += 1;
  localStorage.setItem("gv_mlvl", String(mageLvl));
  document.getElementById("btn-mage").classList.remove("notify");
  renderMage();
  closeRootModal();
  alert("🎉 Поздравляем! Уровень Мага повышен до " + mageLvl + "!");
}

function saveAccount() { alert("✅ Новый аккаунт успешно прописан в систему GolVert!"); }

function loadAva(inp) {
  if (inp.files && inp.files.item(0)) {
    var r = new FileReader();
    r.onload = function(e) { document.getElementById("ava-img").src = e.target.result; };
    r.readAsDataURL(inp.files.item(0));
  }
}

function daysTo(ds) {
  var n = new Date();
  n.setHours(0, 0, 0, 0);
  var p = ds.split("-");
  var nx = new Date(n.getFullYear(), Number(p.at(1)) - 1, Number(p.at(2)));
  if (nx < n) nx.setFullYear(n.getFullYear() + 1);

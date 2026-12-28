var BOOSTY_URL = "https://boosty.to" + "/gv.golvert/posts/d272d2a8-23c6-4066-88f2-c3718b7e338e";
var GUMROAD_URL = "https://golvert.gumroad.com";
var SUPABASE_URL = "https://khkizlitubgewkwnzbx.supabase.co";
var SUPABASE_ANON_KEY = "sb_publishable_qq6M0WTp1DMXOCQkFoUDlQ_w_w9iRKd";
var sb = (window.supabase && window.supabase.createClient) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
var LANGS = new Array(
  { c: "RU", n: "Русский", l1: "Все Дни Рождения здесь!", l2: "Больше не нужно гадать, что подарить", l3: "Магия желаний", l4: "Исполни мечту!!!", b: "НАЧАТЬ" },
  { c: "KZ", n: "Қазақша", l1: "Барлық Туған Күндер осында!", l2: "Не сыйлаймын деп бас қатырмаңыз", l3: "Тілектер сиқыры", l4: "Арманды орында!!!", b: "БАСТАУ" },
  { c: "EN", n: "English", l1: "ALL Birthdays in one place!", l2: "No need to guess about gifts", l3: "Wish magic", l4: "Make dreams come true!!!", b: "GET STARTED" },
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

function mk(tag, cls, txt) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined && txt !== null) e.textContent = txt;
  return e;
}

function setMagicTitle(text) {
  var el = document.getElementById("c-l3");
  if (!el) return;
  el.textContent = "";
  var idx = text.indexOf("и");
  if (idx === -1) idx = text.indexOf("i");
  if (idx === -1) { el.textContent = text; return; }
  el.appendChild(document.createTextNode(text.slice(0, idx)));
  var wrap = mk("span", "i-red-pulse", "ı");
  wrap.appendChild(mk("span", "heart-dot", "♥"));
  el.appendChild(wrap);
  el.appendChild(document.createTextNode(text.slice(idx + 1)));
}

function initSnow() {
  var box = document.getElementById("snow-layer");
  if (!box) return;
  box.textContent = "";
  var pos = new Array(2, 5, 9, 13, 17, 22, 38, 46, 54, 62, 78, 83, 87, 91, 95, 98);
  for (var i = 0; i < pos.length; i++) {
    var left = pos.at(i);
    var f = mk("span", "flake", "❄");
    f.style.left = left + "%";
    f.style.fontSize = (left > 30 && left < 70 ? 15 : 22) + "px";
    f.style.animationDuration = (7 + (i % 5) * 1.8) + "s";
    f.style.animationDelay = ((i % 6) * 1.1) + "s";
    box.appendChild(f);
  }
}

var lMenu = document.getElementById("lang-menu");
if (lMenu) {
  for (var i = 0; i < LANGS.length; i++) {
    (function (x) {
      var b = mk("button", "lang-item", x.c + " — " + x.n);
      b.onclick = function () {
        document.getElementById("cur-lang").textContent = "👑 " + x.c + " ▾";
        document.getElementById("c-l1").textContent = x.l1;
        document.getElementById("c-l2").textContent = x.l2;
        setMagicTitle(x.l3);
        document.getElementById("c-l4").textContent = x.l4;
        document.getElementById("c-btn").textContent = x.b;
        lMenu.classList.add("hidden");
      };
      lMenu.appendChild(b);
    })(LANGS.at(i));
  }
}

function toggleLang() {
  if (lMenu) lMenu.classList.toggle("hidden");
}

var isFullMage = localStorage.getItem("gv_full") === "1";
var mageLvl = Number(localStorage.getItem("gv_mlvl") || 0);
var pendingFulfillers = JSON.parse(localStorage.getItem("gv_pend") || "null") || new Array();
var showSecret = false;
var radarFilter = "all";
var extendedTree = false;
var activeBranchChild = 1;
var activeChatRoom = "general";

var wishes = JSON.parse(localStorage.getItem("gv_wishes") || "null") || new Array();
var treeNodes = JSON.parse(localStorage.getItem("gv_nodes") || "null") || new Array(
  { id: "p1", role: "Прадед", name: "", date: "", time: "", city: "", phone: "", grp: "clan" },
  { id: "p2", role: "Прабабушка", name: "", date: "", time: "", city: "", phone: "", grp: "clan" },
  { id: "g1", role: "Дед", name: "", date: "", time: "", city: "", phone: "", grp: "clan" },
  { id: "g2", role: "Бабушка", name: "", date: "", time: "", city: "", phone: "", grp: "clan" },
  { id: "f1", role: "Отец", name: "", date: "", time: "", city: "", phone: "", grp: "clan" },
  { id: "f2", role: "Мать", name: "", date: "", time: "", city: "", phone: "", grp: "clan" },
  { id: "me", role: "Я (Владелец)", name: "", date: "", time: "", city: "", phone: "", grp: "clan" },
  { id: "sp1", role: "Жена 1 / Супруг", name: "", date: "", time: "", city: "", phone: "", grp: "clan" },
  { id: "sib1", role: "Брат / Сестра", name: "", date: "", time: "", city: "", phone: "", grp: "clan" },
  { id: "ch1", role: "Дети (Брак 1)", name: "", date: "", time: "", city: "", phone: "", grp: "clan" },
  { id: "gc1", role: "Внуки", name: "", date: "", time: "", city: "", phone: "", grp: "clan" }
);

var chatRooms = { general: new Array(), clan: new Array(), friends: new Array(), colleagues: new Array(), secret: new Array() };
var newsFeed = new Array();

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

function openModalBox() {
  var root = document.getElementById("modal-root");
  root.textContent = "";
  var overlay = mk("div", "modal open");
  var box = mk("div", "modal-box");
  var closeBtn = mk("button", "modal-close", "✕");
  closeBtn.onclick = closeModal;
  box.appendChild(closeBtn);
  overlay.appendChild(box);
  root.appendChild(overlay);
  return box;
}

function closeModal() {
  document.getElementById("modal-root").textContent = "";
  document.getElementById("spirit-orb").classList.remove("awake");
}

function openPhotoChoice() {
  var box = openModalBox();
  box.style.textAlign = "center";
  var h = mk("h3", "", "📷 Загрузить фото профиля");
  h.style.cssText = "color:var(--light);margin-bottom:12px";
  var bCam = mk("button", "btn-gold", "📸 Сделать фото (Камера телефона / ПК)");
  bCam.style.cssText = "width:100%;margin-bottom:8px";
  bCam.onclick = function () { closeModal(); openLiveCamera(); };
  var bGal = mk("button", "btn-green-rim", "🖼 Открыть галерею / выбрать файл");
  bGal.style.width = "100%";
  bGal.onclick = function () { closeModal(); document.getElementById("inp-gal").click(); };
  box.appendChild(h);
  box.appendChild(bCam);
  box.appendChild(bGal);
}

function openLiveCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    document.getElementById("inp-cam").click();
    return;
  }
  var box = openModalBox();
  box.style.textAlign = "center";
  var vid = mk("video");
  vid.autoplay = true;
  vid.playsInline = true;
  vid.style.cssText = "width:100%;border-radius:14px;margin-bottom:10px;background:#000";
  var snap = mk("button", "btn-gold", "📸 Снять кадр");
  snap.style.width = "100%";
  box.appendChild(vid);
  box.appendChild(snap);

  navigator.mediaDevices.getUserMedia({ video: true }).then(function (stream) {
    vid.srcObject = stream;
    snap.onclick = function () {
      var c = document.createElement("canvas");
      c.width = vid.videoWidth || 320;
      c.height = vid.videoHeight || 320;
      c.getContext("2d").drawImage(vid, 0, 0);
      var img = document.getElementById("ava-img");
      img.src = c.toDataURL("image/jpeg");
      img.classList.remove("hidden");
      document.getElementById("photo-placeholder").classList.add("hidden");
      stream.getTracks().forEach(function (t) { t.stop(); });
      closeModal();
    };
  }).catch(function () {
    closeModal();
    document.getElementById("inp-cam").click();
  });
}

function loadAva(inp) {
  if (inp.files && inp.files.item(0)) {
    var r = new FileReader();
    r.onload = function (e) {
      var img = document.getElementById("ava-img");
      img.src = e.target.result;
      img.classList.remove("hidden");
      document.getElementById("photo-placeholder").classList.add("hidden");
    };
    r.readAsDataURL(inp.files.item(0));
  }
}

function openPaywall() {
  var box = openModalBox();
  box.style.textAlign = "center";
  var h = mk("h3", "", "👑 Полный доступ GolVert (Full Mage)");
  h.style.cssText = "color:var(--light);margin-bottom:8px";
  var p = mk("p", "", "Бесплатно доступно до 3 желаний. Оформите полный доступ навсегда, чтобы открыть Тайную Карту Желаний и безлимит:");
  p.style.cssText = "font-size:13px;color:var(--mut);margin-bottom:12px";

  var aRu = mk("a", "btn-gold", "Оплатить РФ / СБП — 990 ₽");
  aRu.href = BOOSTY_URL;
  aRu.target = "_blank";
  aRu.style.cssText = "display:block;text-decoration:none;margin-bottom:8px";

  var aGl = mk("a", "btn-red-rim", "Казахстан и Мир — $10");aGl.href = GUMROAD_URL;
aGl.target = "_blank";
aGl.style.cssText = "display:block;text-decoration:none;margin-bottom:10px";
var inp = mk("input", "inp");
inp.placeholder = "Введите ключ активации после оплаты";
var bAct = mk("button", "btn-green-rim", "Активировать полный доступ");
bAct.style.width = "100%";
bAct.onclick = function () {
var code = inp.value.trim().toUpperCase();
if (code === "MAGE777" || code === "GOLVERT2026") {
isFullMage = true;
localStorage.setItem("gv_full", "1");
closeModal();
alert("🎉 Полный доступ Full Mage активирован!");
} else {
alert("Неверный ключ активации");
}
};
box.appendChild(h);
box.appendChild(p);
box.appendChild(aRu);
box.appendChild(aGl);
box.appendChild(inp);
box.appendChild(bAct);
}
function switchWishBoard(sec) {
if (sec && !isFullMage) { openPaywall(); return; }
showSecret = sec;
document.getElementById("tab-board-main").className = "board-tab" + (!sec ? " active-main" : "");
document.getElementById("tab-board-sec").className = "board-tab" + (sec ? " active-secret" : "");
renderWishes();
}
function openAddWishModal() {
var currentCount = wishes.filter(function (w) { return w.sec === showSecret; }).length;
if (!isFullMage && currentCount >= 3) { openPaywall(); return; }
var box = openModalBox();
var h = mk("h3", "", "✨ Добавить желание для визуализации");
h.style.cssText = "color:var(--light);margin-bottom:10px";
var iName = mk("input", "inp");
iName.placeholder = "Название желания";
var iCost = mk("input", "inp");
iCost.placeholder = "Стоимость (для ориентира)";
var iPic = mk("input", "inp");
iPic.type = "file";
iPic.accept = "image/*";
var bSave = mk("button", "btn-gold", "Сохранить желание");
bSave.style.width = "100%";
bSave.onclick = function () {
if (!iName.value.trim()) return;
var finishSave = function (picData) {
wishes.push({ id: Date.now(), sec: showSecret, name: iName.value.trim(), cost: iCost.value.trim() || "Мечта", pic: picData, bookedBy: "" });
localStorage.setItem("gv_wishes", JSON.stringify(wishes));
closeModal();
renderWishes();
};
if (iPic.files && iPic.files.item(0)) {
var r = new FileReader();
r.onload = function (e) { finishSave(e.target.result); };
r.readAsDataURL(iPic.files.item(0));
} else {
finishSave("");
}
};
box.appendChild(h);
box.appendChild(iName);
box.appendChild(iCost);
box.appendChild(iPic);
box.appendChild(bSave);
}
function renderWishes() {
var box = document.getElementById("wishes-list");
box.textContent = "";
var num = 0;
for (var i = 0; i < wishes.length; i++) {
(function (w) {
if (w.sec !== showSecret) return;
num++;
var cur = num;
var row = mk("div");
row.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.1)";
var left = mk("div");
left.style.cssText = "display:flex;align-items:center;gap:8px";
if (w.pic) {
var im = mk("img");
im.src = w.pic;
im.style.cssText = "width:46px;height:46px;border-radius:10px;object-fit:cover;border:1px solid var(--gold)";
left.appendChild(im);
}
var txt = mk("div");
txt.appendChild(mk("b", "", cur + ". " + w.name));
if (w.bookedBy) {
var bt = mk("span", "", " • 🔒 Бронь: " + w.bookedBy);
bt.style.cssText = "color:#2ecc71;font-size:11px;font-weight:800";
txt.appendChild(bt);
}
txt.appendChild(document.createElement("br"));
var cs = mk("small", "", w.cost);
cs.style.color = "var(--gold)";
txt.appendChild(cs);
left.appendChild(txt);
var right = mk("div");
right.style.cssText = "display:flex;gap:5px";
var bFul = mk("button", "btn-gold", "Исполнить");
bFul.style.cssText = "font-size:11px;padding:6px 9px";
bFul.onclick = function () { openFulfill(w.id, cur); };
var bDel = mk("button", "btn-red-rim", "🗑");
bDel.style.cssText = "font-size:11px;padding:6px 8px";
bDel.onclick = function () {
wishes = wishes.filter(function (x) { return x.id !== w.id; });
localStorage.setItem("gv_wishes", JSON.stringify(wishes));
renderWishes();
};
right.appendChild(bFul);
right.appendChild(bDel);
row.appendChild(left);
row.appendChild(right);
box.appendChild(row);
})(wishes.at(i));
}
}
function openFulfill(id, num) {
var w = wishes.find(function (x) { return x.id === id; });
if (!w) return;
var dLink = document.getElementById("reg-destream").value.trim() || "https://destream.net";
var box = openModalBox();
box.appendChild(mk("h3", "", "🎁 Исполнить желание №" + num));
var p = mk("p", "", "Мечта: " + w.name + ". Выберите способ:");
p.style.cssText = "font-size:13px;color:var(--mut);margin:8px 0 12px";
box.appendChild(p);
var bChat = mk("button", "btn-green-rim", "1. Написать в личку и обсудить");
bChat.style.cssText = "width:100%;margin-bottom:8px";
bChat.onclick = function () { sendDirectMsg(); closeModal(); };
var aPay = mk("a", "btn-gold", "2. Перевести донат через Destream");
aPay.href = dLink.indexOf("http") === 0 ? dLink : "https://destream.net";
aPay.target = "_blank";
aPay.style.cssText = "display:block;text-align:center;text-decoration:none;margin-bottom:8px";
aPay.onclick = function () {
var who = prompt("Ваше имя для подтверждения повышения Статуса Мага:");
if (who && who.trim()) {
pendingFulfillers.push(who.trim());
localStorage.setItem("gv_pend", JSON.stringify(pendingFulfillers));
renderMage();
}
closeModal();
};
var bBook = mk("button", "btn-red-rim", "🔒 Забронировать подарок за собой");
bBook.style.width = "100%";
bBook.onclick = function () {
w.bookedBy = document.getElementById("reg-nam").value.trim() || "Участник Клана";
localStorage.setItem("gv_wishes", JSON.stringify(wishes));
renderWishes();
closeModal();
};
box.appendChild(bChat);
box.appendChild(aPay);
box.appendChild(bBook);
}
function renderMage() {
  var lvl = Number(mageLvl) || 0;
  if (lvl < 0) lvl = 0;
  var b = document.getElementById("mage-badge");
  b.className = "lvl-pillar " + (lvl >= 10 ? "lvl-10" : "lvl-" + lvl);
  b.textContent = lvl >= 10 ? lvl + " ВЫСШ" : String(lvl);
  var btn = document.getElementById("btn-mage");
  if (pendingFulfillers.length > 0) btn.classList.add("notify");
  else btn.classList.remove("notify");
}
function openMageConfirm() {
if (pendingFulfillers.length === 0) {
  alert("✨ Уровень Мага равен " + (Number(mageLvl) || 0) + ". Повышение происходит только после того, как другой пользователь исполнит желание и вы подтвердите получение подарка или доната.");
return;
}
var box = openModalBox();
box.appendChild(mk("h3", "", "✨ Подтверждение исполнения желания"));
for (var i = 0; i < pendingFulfillers.length; i++) {
(function (idx, name) {
var row = mk("div");
row.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:8px;background:rgba(0,0,0,.3);border-radius:10px;margin-top:8px";
row.appendChild(mk("span", "", "👤 " + name));
var ok = mk("button", "btn-gold", "✅ +1 Уровень");
ok.onclick = function () {
pendingFulfillers.splice(idx, 1);
localStorage.setItem("gv_pend", JSON.stringify(pendingFulfillers));
mageLvl += 1;
localStorage.setItem("gv_mlvl", String(mageLvl));
renderMage();
closeModal();
};
row.appendChild(ok);
box.appendChild(row);
})(i, pendingFulfillers.at(i));
}
}
async function saveAccount() {
  var fam = document.getElementById("reg-fam").value.trim();
  var nam = document.getElementById("reg-nam").value.trim();
  var patEl = document.getElementById("reg-pat") || document.getElementById("reg-otch");
  var pat = patEl ? patEl.value.trim() : "";
  var date = document.getElementById("reg-date").value;
  var time = document.getElementById("reg-time").value;
  var city = document.getElementById("reg-city").value.trim();
  var chinEl = document.getElementById("reg-chin");
  var chin = chinEl ? chinEl.value.trim() : "";
  var phoneEl = document.getElementById("reg-phone");
  var phone = phoneEl ? phoneEl.value.trim() : "";
  var dLink = document.getElementById("reg-destream").value.trim();

  if (dLink.indexOf("http") === 0) {
    var btn = document.getElementById("destream-btn");
    if (btn) {
      btn.href = dLink;
      btn.textContent = "Донат ↗";
    }
  }

  var me = treeNodes.find(function (n) { return n.id === "me"; });
  if (me) {
    var full = (fam + " " + nam).trim();
    if (full) me.name = full;
    me.date = date;
    me.time = time;
    me.city = city;
    if (phone) me.phone = phone;
    localStorage.setItem("gv_nodes", JSON.stringify(treeNodes));
    renderTree();
    renderRadar();
  }

  if (sb) {
    try {
      var sess = await sb.auth.getUser();
      var uid = sess && sess.data && sess.data.user ? sess.data.user.id : null;
      if (!uid) {openAuthModal();return;
      }      await sb.from("profiles").upsert({
          id: uid,
          last_name: fam,
          first_name: nam,
          middle_name: pat,
          birth_date: date,
          birth_time: time,
          birth_place: city,
          rank_chin: chin,
          phone: phone || null,
          destream_url: dLink,
          mage_lvl: Number(mageLvl) || 0,
          updated_at: new Date().toISOString()
        });
      }
    } catch (e) {
      console.warn("Supabase save warning:", e);
    }
  }

  alert("✅ Аккаунт сохранён и синхронизирован с Древом Рода!");
function openAuthModal() {
  var box = openModalBox();
  box.style.textAlign = "center";
  var h = mk("h3", "", "🔐 Вход или регистрация GolVert");
  h.style.cssText = "color:var(--light);margin-bottom:8px";
  var p = mk("p", "", "Войдите или создайте аккаунт, чтобы профиль и Древо Рода сохранялись в облаке Supabase.");
  p.style.cssText = "font-size:12px;color:var(--mut);margin-bottom:10px";

  var iEmail = mk("input", "inp");
  iEmail.type = "email";
  iEmail.placeholder = "Email";

  var iPass = mk("input", "inp");
  iPass.type = "password";
  iPass.placeholder = "Пароль (мин. 6 символов)";

  var status = mk("div", "", "");
  status.style.cssText = "font-size:12px;color:var(--gold);margin:8px 0;min-height:16px";

  var bLogin = mk("button", "btn-gold", "Войти");
  bLogin.style.cssText = "width:100%;margin-bottom:8px";
  bLogin.onclick = async function () {
    if (!sb) { status.textContent = "Supabase не инициализирован"; return; }
    var res = await sb.auth.signInWithPassword({ email: iEmail.value.trim(), password: iPass.value });
    if (res.error) { status.textContent = "❌ " + res.error.message; return; }
    status.textContent = "✅ Вход выполнен";
    closeModal();
    saveAccount();
  };

  var bReg = mk("button", "btn-green-rim", "Зарегистрироваться");
  bReg.style.width = "100%";
  bReg.onclick = async function () {
    if (!sb) { status.textContent = "Supabase не инициализирован"; return; }
    var res = await sb.auth.signUp({ email: iEmail.value.trim(), password: iPass.value });
    if (res.error) { status.textContent = "❌ " + res.error.message; return; }
    status.textContent = "✅ Аккаунт создан! Проверьте почту (если включено подтверждение) или войдите.";
  };

  box.appendChild(h);
  box.appendChild(p);
  box.appendChild(iEmail);
  box.appendChild(iPass);
  box.appendChild(status);
  box.appendChild(bLogin);
  box.appendChild(bReg);
}
function sendDirectMsg() {
switchTab("chat");
document.getElementById("chat-input").focus();
}
function daysTo(ds) {
if (!ds) return 999;
var n = new Date();
n.setHours(0, 0, 0, 0);
var p = ds.split("-");
var nx = new Date(n.getFullYear(), Number(p.at(1)) - 1, Number(p.at(2)));
if (nx < n) nx.setFullYear(n.getFullYear() + 1);
return Math.round((nx - n) / 86400000);
}
function renderRadar() {
var box = document.getElementById("radar-list");
box.textContent = "";
var list = treeNodes.filter(function (n) {
if (!n.name || !n.date) return false;
var left = daysTo(n.date);
if (left > 40) return false;
return radarFilter === "all" || n.grp === radarFilter || n.grp === "clan";
});
list.sort(function (a, b) { return daysTo(a.date) - daysTo(b.date); });
if (list.length === 0) {
var emp = mk("p", "", "Заполните даты рождения в Древе Рода ниже — здесь появятся напоминания за 40, 9, 3 и 0 дней.");
emp.style.cssText = "font-size:12px;color:var(--mut);text-align:center;padding:8px 0";
box.appendChild(emp);
return;
}
for (var i = 0; i < list.length; i++) {
(function (p) {
var left = daysTo(p.date);
var cls = "dot-green";
if (left === 0) cls = "dot-red blink";
else if (left <= 3) cls = "dot-red";
else if (left <= 9) cls = "dot-yellow";
var row = mk("div", "radar-row");
row.onclick = function () { switchTab("acc"); };
row.appendChild(mk("div", "dot " + cls));
var info = mk("div");
var top = mk("div", "", p.name + " (" + p.role + ") • " + p.date + (p.time ? " " + p.time : ""));
top.style.cssText = "font-weight:800;font-size:13px";
var sub = mk("div", "", "До ДР осталось: " + left + " дн.");
sub.style.cssText = "font-size:12px;color:var(--light);font-weight:800";
info.appendChild(top);
info.appendChild(sub);
row.appendChild(info);
box.appendChild(row);
})(list.at(i));
}
}
function setRadarFilter(f) {
radarFilter = f;
document.getElementById("f-all").classList.toggle("active", f === "all");
document.getElementById("f-fr").classList.toggle("active", f === "friends");
document.getElementById("f-co").classList.toggle("active", f === "colleagues");
renderRadar();
}
function openAddCircleMember() {
var box = openModalBox();
box.appendChild(mk("h3", "", "+ Добавить в круг общения"));
var sel = mk("select", "inp");
var opts = new Array(new Array("clan", "🌳 Род"), new Array("friends", "🤝 Друг"), new Array("colleagues", "💼 Коллега"));
for (var i = 0; i < opts.length; i++) {
var o = opts.at(i);
var opt = mk("option", "", o.at(1));
opt.value = o.at(0);
sel.appendChild(opt);
}
var iName = mk("input", "inp");
iName.placeholder = "ФИО / Имя";
var iDate = mk("input", "inp");
iDate.type = "date";
var iTime = mk("input", "inp");
iTime.type = "time";
var iCity = mk("input", "inp");
iCity.placeholder = "Место рождения";
var iPhone = mk("input", "inp");
iPhone.placeholder = "Номер телефона";
var bSave = mk("button", "btn-gold", "Сохранить");
bSave.style.width = "100%";
bSave.onclick = function () {
if (!iName.value.trim()) return;
treeNodes.push({
id: "n" + Date.now(),
role: sel.value === "friends" ? "Друг" : (sel.value === "colleagues" ? "Коллега" : "Родственник"),
name: iName.value.trim(),
date: iDate.value,
time: iTime.value,
city: iCity.value.trim(),
phone: iPhone.value.trim(),
grp: sel.value
});
localStorage.setItem("gv_nodes", JSON.stringify(treeNodes));
closeModal();
renderRadar();
renderTree();
};
box.appendChild(sel);
box.appendChild(iName);
box.appendChild(iDate);
box.appendChild(iTime);
box.appendChild(iCity);
box.appendChild(iPhone);
box.appendChild(bSave);
}
function editTreeNode(nodeId) {
var n = treeNodes.find(function (x) { return x.id === nodeId; });
if (!n) return;
var box = openModalBox();
box.appendChild(mk("h3", "", "🧬 " + n.role));
var iName = mk("input", "inp");
iName.placeholder = "ФИО";
iName.value = n.name;
var iDate = mk("input", "inp");
iDate.type = "date";
iDate.value = n.date;
var iTime = mk("input", "inp");
iTime.type = "time";
iTime.value = n.time;
var iCity = mk("input", "inp");
iCity.placeholder = "Место рождения";
iCity.value = n.city;
var iPhone = mk("input", "inp");
iPhone.placeholder = "Номер телефона";
iPhone.value = n.phone;
var bSave = mk("button", "btn-gold", "Сохранить в Древо и Горизонт Событий");
bSave.style.cssText = "width:100%;margin-bottom:8px";
bSave.onclick = function () {
n.name = iName.value.trim();
n.date = iDate.value;
n.time = iTime.value;
n.city = iCity.value.trim();
n.phone = iPhone.value.trim();
localStorage.setItem("gv_nodes", JSON.stringify(treeNodes));
closeModal();
renderTree();
renderRadar();
};
var bInv = mk("a", "btn-green-rim", "📲 Отправить приглашение на телефон");
bInv.style.cssText = "display:block;text-align:center;text-decoration:none;margin-bottom:8px";
var inviteText = encodeURIComponent("Привет! Я добавил(а) тебя в наше Родовое Древо GolVert. Зайди и заполни свою Карту Желаний: " + location.href);
bInv.href = "https://wa.me/" + iPhone.value.replace(/\D/g, "") + "?text=" + inviteText;
bInv.onclick = function () {
  var ph = iPhone.value.replace(/\D/g, "");
  bInv.href = "https://wa.me/" + ph + "?text=" + inviteText;
};
bInv.target = "_blank";
var bAddSpouse = mk("button", "ctab", "+ Добавить Жену 2 / Мужа 2 и ветвь детей");
bAddSpouse.style.width = "100%";
bAddSpouse.onclick = function () {
var num = treeNodes.filter(function (x) { return x.role.indexOf("Жена") !== -1 || x.role.indexOf("Муж") !== -1; }).length + 1;
treeNodes.push({ id: "sp" + Date.now(), role: "Жена " + num + " / Муж " + num, name: "", date: "", time: "", city: "", phone: "", grp: "clan" });
treeNodes.push({ id: "ch" + Date.now(), role: "Дети (Брак " + num + ")", name: "", date: "", time: "", city: "", phone: "", grp: "clan" });
localStorage.setItem("gv_nodes", JSON.stringify(treeNodes));
closeModal();
renderTree();
};
box.appendChild(iName);
box.appendChild(iDate);
box.appendChild(iTime);
box.appendChild(iCity);
box.appendChild(iPhone);
box.appendChild(bSave);
box.appendChild(bInv);
box.appendChild(bAddSpouse);
}
function toggleTreeScope() {
extendedTree = !extendedTree;
document.getElementById("btn-scope").textContent = extendedTree ? "👪 Уровень: СЕМЬЯ" : "🌳 Расширенное Древо";
renderTree();
}
function renderSpousePair(label, leftId, rightId, showKidNums) {
var wrap = mk("div", "gen-level");
wrap.appendChild(mk("div", "gen-label", label));
if (showKidNums) {
var bar = mk("div", "kids-bar");
for (var k = 1; k <= 5; k++) {
(function (num) {
var b = mk("span", "kid-num" + (activeBranchChild === num ? " active" : ""), "Ребёнок " + num);
b.onclick = function () { activeBranchChild = num; renderTree(); };
bar.appendChild(b);
})(k);
}
wrap.appendChild(bar);
}
var nL = treeNodes.find(function (x) { return x.id === leftId; }) || { id: leftId, role: "Супруга", name: "" };
var nR = treeNodes.find(function (x) { return x.id === rightId; }) || { id: rightId, role: "Супруг", name: "" };
var pair = mk("div", "spouse-pair");
var halfL = mk("div", "spouse-half", nL.role + ": " + (nL.name || "нажмите"));
halfL.onclick = function () { editTreeNode(nL.id); };
var div = mk("div", "spouse-divider");
var halfR = mk("div", "spouse-half", nR.role + ": " + (nR.name || "нажмите"));
halfR.onclick = function () { editTreeNode(nR.id); };
pair.appendChild(halfL);
pair.appendChild(div);
pair.appendChild(halfR);
wrap.appendChild(pair);
return wrap;
}
function renderTree() {
var canvas = document.getElementById("tree-canvas");
canvas.textContent = "";
canvas.appendChild(renderSpousePair("1. Прадеды (Корни Рода)", "p2", "p1", false));
canvas.appendChild(renderSpousePair("2. Деды и Бабушки", "g2", "g1", extendedTree));
canvas.appendChild(renderSpousePair("3. Отец и Мать", "f2", "f1", false));
canvas.appendChild(renderSpousePair("4. Я и Супруга / Супруг", "sp1", "me", false));
for (var i = 0; i < treeNodes.length; i++) {
(function (nd) {
if (nd.id !== "sp1" && nd.id !== "ch1" && (nd.role.indexOf("Жена") !== -1 || nd.role.indexOf("Дети (Брак") !== -1)) {
var row = mk("div", "single-node", nd.role + ": " + (nd.name || "нажмите"));
row.onclick = function () { editTreeNode(nd.id); };
canvas.appendChild(row);
}
})(treeNodes.at(i));
}
var extraIds = new Array("sib1", "ch1", "gc1");
for (var j = 0; j < extraIds.length; j++) {
var nd = treeNodes.find(function (x) { return x.id === extraIds.at(j); });
if (nd) {
var row = mk("div", "single-node", nd.role + ": " + (nd.name || "нажмите"));
row.onclick = function () { editTreeNode(nd.id); };
canvas.appendChild(row);
}
}
}
function setChatRoom(room, btn) {
activeChatRoom = room;
var tabs = document.querySelectorAll("#tab-chat .ctab");
for (var i = 0; i < tabs.length; i++) tabs.item(i).classList.remove("active");
if (btn) btn.classList.add("active");
var names = { general: "ОБЩИЙ ЧАТ СООБЩЕСТВА", clan: "РОДОВОЙ ЧАТ КЛАНА", friends: "ЧАТ ДРУЗЕЙ", colleagues: "ЧАТ КОЛЛЕГ", secret: "🔒 СЕКРЕТНЫЙ ЧАТ БЕЗ ИМЕНИННИКА" };
document.getElementById("room-name").textContent = names[room] || room;
renderChat();
}
function createSecretChat() {
var w = prompt("Кого заблокировать в Секретном чате навсегда (имя именинника)?");
if (w && w.trim()) {
chatRooms.secret.unshift({ who: "Система GolVert 🔒", ava: "icon.png.jpg", txt: "Именинник «" + w.trim() + "» заблокирован навсегда!" });
setChatRoom("secret", null);
}
}
function renderChat() {
var box = document.getElementById("chat-contacts");
box.textContent = "";
var list = chatRooms[activeChatRoom] || new Array();
if (list.length === 0) {
var emp = mk("p", "", "В этом канале пока нет сообщений. Напишите первым!");
emp.style.cssText = "font-size:12px;color:var(--mut);text-align:center;padding:10px";
box.appendChild(emp);
return;
}
for (var i = 0; i < list.length; i++) {
var m = list.at(i);
var row = mk("div", "msg-row");
var img = mk("img", "msg-ava");
img.src = m.ava || "icon.png.jpg";
var body = mk("div");
var who = mk("div", "", m.who);
who.style.cssText = "font-weight:800;font-size:13px;color:var(--gold)";
var txt = mk("div", "", m.txt);
txt.style.fontSize = "13px";
body.appendChild(who);
body.appendChild(txt);
row.appendChild(img);
row.appendChild(body);
box.appendChild(row);
}
}
function sendMsg() {
var inp = document.getElementById("chat-input");
if (!inp.value.trim()) return;
var myName = document.getElementById("reg-nam").value.trim() || "Я";
var avaEl = document.getElementById("ava-img");
var myAva = (!avaEl.classList.contains("hidden") && avaEl.src) ? avaEl.src : "icon.png.jpg";
chatRooms[activeChatRoom].push({ who: myName, ava: myAva, txt: inp.value.trim() });
inp.value = "";
renderChat();
}
function renderNews() {
var box = document.getElementById("news-list");
box.textContent = "";
if (newsFeed.length === 0) {
var emp = mk("p", "", "Запишите видео с камеры или загрузите видеофайл после получения подарка!");
emp.style.cssText = "font-size:12px;color:var(--mut);text-align:center;padding:12px";
box.appendChild(emp);
return;
}
for (var i = 0; i < newsFeed.length; i++) {
var n = newsFeed.at(i);
var card = mk("div", "card");
var h = mk("h3", "", n.title);
h.style.cssText = "color:var(--light);font-size:15px;margin-bottom:4px";
var p = mk("p", "", n.txt);
p.style.cssText = "font-size:13px;color:var(--mut)";
card.appendChild(h);
card.appendChild(p);
if (n.videoUrl) {
var v = mk("video");
v.src = n.videoUrl;
v.controls = true;
v.style.cssText = "width:100%;border-radius:12px;margin-top:8px";
card.appendChild(v);
}
box.appendChild(card);
}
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
var box = document.getElementById("search-list");
box.textContent = "";
for (var i = 0; i < treeNodes.length; i++) {
(function (p) {
if (!p.name) return;
if (p.name.toLowerCase().indexOf(q) === -1 && (p.phone || "").indexOf(q) === -1) return;
var card = mk("div", "card");
card.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px";
var left = mk("div");
left.appendChild(mk("b", "", p.name + " (" + p.role + ")"));
left.appendChild(document.createElement("br"));
var sm = mk("small", "", (p.phone ? "📞 " + p.phone : "Древо Рода"));
sm.style.color = "var(--gold)";
left.appendChild(sm);
var bMerge = mk("button", "btn-green-rim", "Это я (Слить род)");
bMerge.style.cssText = "font-size:11px;padding:6px 9px";
bMerge.onclick = function () { alert("✅ Запрос на синхронизацию с ветвью «" + p.name + "» отправлен!"); };
card.appendChild(left);
card.appendChild(bMerge);
box.appendChild(card);
})(treeNodes.at(i));
}
}
function openSpirit() {
document.getElementById("spirit-orb").classList.add("awake");
var box = openModalBox();
box.style.textAlign = "center";
var img = mk("img");
img.src = "spirit.jpg.HEIC";
img.onerror = function () { this.src = "icon.png.jpg"; };
img.style.cssText = "width:96px;height:96px;border-radius:50%;margin:0 auto 8px;display:block;object-fit:cover";
var h = mk("h3", "", "🕯 Дух GolVert’a — Хранитель и Наставник");
h.style.color = "var(--light)";
var ans = mk("p", "", "Свеча горит! Задай любой вопрос о том, как пользоваться GolVert: про Destream, Статус Мага, Тайную карту, Горизонт Событий, Древо Рода или Секретный чат.");
ans.style.cssText = "font-size:13px;color:var(--mut);margin:8px 0 12px;line-height:1.45";
var inp = mk("input", "inp");
inp.placeholder = "Напишите ваш вопрос Духу GolVert’a...";
var btn = mk("button", "btn-gold", "Получить инструкцию Духа");
btn.style.width = "100%";
btn.onclick = function () {
var q = inp.value.trim().toLowerCase();
if (!q) return;
var reply = "Инструкция GolVert: 1) Заполните 7 пунктов анкеты и привяжите ссылку Destream. 2) Внесите родных в Древо Рода снизу вверх — включится Горизонт Событий (40-9-3-0 дн.). 3) Исполняйте желания близких, чтобы повышать свой Статус Мага от 0 до 10+ Высшего!";
          if (q.indexOf("маг") !== -1 || q.indexOf("уров") !== -1 || q.indexOf("статус") !== -1 || q.indexOf("накрут") !== -1) {
      reply = "Как работает Статус Мага и оплата через Destream: переход по ссылке доната сам по себе не повышает уровень — это защита от накрутки. Когда ты нажимаешь «Исполнить» и переводишь деньги через Destream, в системе фиксируется заявка на проверку (а если ты в GolVert, владельцу желания приходит сигнал, и кнопка «СТАТУС МАГ» начинает мигать красным). Владелец сверяет поступление в своём Destream и только вручную подтверждает повышение — тогда твой уровень растёт на шаг (например, с 0 чёрного на 1 красный). Без подтверждения со стороны одариваемого статус изменить нельзя.";
    } else if (/^(привет|здравствуй|хай|hello|hi|салам|добрый|ку)\b/.test(q)) {
      reply = "Приветствую, странник! Я без Телесный ДууУУх GolVert — Хранитель дат, желаний и честных Магов. Заглянул по делу или проверить, не запылился ли твой уровень?";
    } else if (/(как\s*дела|как\s*ты|чё\s*как|что\s*нового|жив\s*ли|настроени)/.test(q)) {
      reply = "Я без Телесный ДууУУх GolVert — мне ни кофе не нужен, ни сон: пока в ленте горят свечи и сбываются желания, у меня всё ровно. А как сам?";
    } else if (/(кто\s*ты|ты\s*кто|что\s*за\s*дух|откуда\s*ты|бот|ии|ai)/.test(q)) {
      reply = "Я без Телесный ДууУУх GolVert. Без плоти, без прописки, зато с памятью о каждом дне рождения и каждом подтверждённом переводе.";
    } else if (/(спасибо|благодар|красав|отлично|супер|круто|молодец)/.test(q)) {
      reply = "Всегда на связи. Помни главное правило: слова — дым, а подтверждённый перевод в Destream — дело.";
    } else if (/(шутк|анекдот|пошут|скучн)/.test(q)) {
      reply = "Без Телесный ДууУУх GolVert заходит в бар… и проходит сквозь стойку. Бармен говорит: «С вас донат», а я отвечаю: «Сначала сверь Destream, потом наливай».";
    } else if (q.indexOf("destream") !== -1 || q.indexOf("донат") !== -1 || q.indexOf("ссылк") !== -1 || q.indexOf("перевод") !== -1) {
      reply = "Инструкция по Destream (пункт 7 анкеты): нажмите кнопку «Destream» справа от 7-й строки, зарегистрируйте свою личную ссылку на сайте и вставьте её обратно.";
    } else if (q.indexOf("древ") !== -1 || q.indexOf("род") !== -1 || q.indexOf("жен") !== -1 || q.indexOf("пригла") !== -1) {
      reply = "Инструкция по Древу Рода: заполняйте ячейки снизу вверх (от Прадедов до Детей и Внуков). Супруги объединены через вертикальную линию."; 
} else if (q.indexOf("горизонт") !== -1 || q.indexOf("светофор") !== -1 || q.indexOf("брон") !== -1) {
reply = "Инструкция по Горизонту Событий: 🟢 Зелёный — от 40 до 9 дней до ДР; 🟡 Жёлтый — от 9 до 3 дней; 🔴 Красный — от 3 до 1 дня; 🔴✨ Мигающий красный — с 00:00 дня рождения. Нажмите на именинника, чтобы открыть Карту Желаний и поставить «Бронь» на подарок, чтобы никто не подарил дубликат!";
} else if (q.indexOf("чат") !== -1 || q.indexOf("секрет") !== -1 || q.indexOf("видео") !== -1) {
reply = "Инструкция по Чатам и Ленте: переключайте комнаты ОБЩИЙ, РОДОВОЙ, ДРУЗЬЯ, КОЛЛЕГИ или создайте «Секретный чат без именинника» (виновник торжества блокируется там навсегда). А в Ленте вы можете записать видео-отзыв с камеры или загрузить файл!";
}
ans.textContent = "🕯 " + reply;
inp.value = "";
};
box.appendChild(img);
box.appendChild(h);
box.appendChild(ans);
box.appendChild(inp);
box.appendChild(btn);
}
initSnow();
renderMage();
renderWishes();
renderRadar();
renderTree();
renderChat();
renderNews();
renderSearch();
// === АВТОМАТИЧЕСКАЯ ОТПРАВКА ПО КЛАВИШЕ ENTER ===
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Enter') return;
  var el = e.target;
  if (!el || (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA')) return;
  // В многострочном поле (<textarea>) Shift+Enter переносит строку, Enter отправляет.
  if (el.tagName === 'TEXTAREA' && e.shiftKey) return;
  // Ищем ближайший контейнер (модалку, форму, строку чата/ввода)
  var box = el.closest('.modal-content, .chat-input-row, .wish-form, form, .card, .input-group') || el.parentElement;
  if (!box) return;
  // Ищем кнопку действия, пропуская кнопки закрытия (× / ✕)
  var btn = box.querySelector('button[type="submit"], button.btn-primary, button.send-btn') || Array.from(box.querySelectorAll('button')).find(function (b) { return !b.classList.contains('close') && b.textContent.trim() !== '×' && b.textContent.trim() !== '✕'; });
  if (btn && !btn.disabled) {
    e.preventDefault();
    btn.click();
  }
});


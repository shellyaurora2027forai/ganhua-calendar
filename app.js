/* 幹話日曆 PWA — 全部邏輯 */
(function () {
  'use strict';

  // ---------- 幹話庫 ----------
  var QUOTES = [
    "我上班領的不是薪水，是精神賠償金。",
    "我不是懶，我只是進入了省電模式。",
    "錢難賺、屎難吃，但老闆的話最難聽。",
    "我的夢想是財富自由，現實是財務自由落體。",
    "別人的 Blue Monday，我的是 Blue 一整週。",
    "睡覺是為了走更長遠的路，所以我決定先睡個夠。",
    "不是我不努力，是床太舒服、世界太殘忍。",
    "今天也要假裝很忙，這樣才沒人敢叫我做事。",
    "錢沒有不見，它只是變成了我喜歡的樣子。",
    "計畫趕不上變化，變化趕不上老闆一句話。",
    "成年人的崩潰，都是從一句『在嗎』開始的。",
    "我很好，就是心很累、錢很少、假很短。",
    "工作使我快樂？不，是下班使我快樂。",
    "努力不一定成功，但不努力一定很輕鬆。",
    "我的電量和薪水一樣，永遠在低電量模式。",
    "減肥從明天開始，而明天永遠不會來。",
    "會議的用途，是決定下次開會的時間。",
    "我的人生格言是：先躺平，再說。",
    "別人靠努力，我靠運氣，可惜我沒運氣。",
    "星期一的我，連 WiFi 都連不上心情。"
  ];

  // ---------- 星座 ----------
  var ZODIACS = [
    ['aries', '牡羊座', '♈'], ['taurus', '金牛座', '♉'], ['gemini', '雙子座', '♊'],
    ['cancer', '巨蟹座', '♋'], ['leo', '獅子座', '♌'], ['virgo', '處女座', '♍'],
    ['libra', '天秤座', '♎'], ['scorpio', '天蠍座', '♏'], ['sagittarius', '射手座', '♐'],
    ['capricorn', '摩羯座', '♑'], ['aquarius', '水瓶座', '♒'], ['pisces', '雙魚座', '♓']
  ];
  function zodiacByKey(k) {
    for (var i = 0; i < ZODIACS.length; i++) if (ZODIACS[i][0] === k) return ZODIACS[i];
    return ZODIACS[7];
  }

  var HPHRASES = [
    '貴人運旺，適合把拖很久的事做個了結。',
    '腦袋特別清楚，談正事、做決定都順。',
    '情緒有點起伏，深呼吸、少回已讀就好。',
    '財務上宜守不宜攻，別衝動下單。',
    '桃花悄悄來，對人好一點不吃虧。',
    '工作上會有小驚喜，努力被看見。',
    '今天適合耍廢充電，別太為難自己。',
    '溝通是關鍵，把話說清楚能少走冤枉路。'
  ];
  var HCOLORS = ['夜幕藍', '蜜桃橘', '薄荷綠', '葡萄紫', '櫻花粉', '奶油黃', '霧灰', '珊瑚紅'];
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) & 0x7fffffff; return h; }
  function horoscope(zkey, d) {
    var seed = hash(zkey + '-' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate());
    function star(salt) { return 1 + ((seed >> salt) % 5); }
    return {
      overall: star(0), love: star(5), wealth: star(11),
      text: HPHRASES[seed % HPHRASES.length], color: HCOLORS[(seed >> 3) % HCOLORS.length]
    };
  }
  function starStr(n) { return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n); }

  // ---------- 狗狗吉祥物 ----------
  var DOG = '<svg width="116" height="110" viewBox="0 0 126 120">' +
    '<ellipse cx="63" cy="111" rx="34" ry="5" fill="#00000010"/>' +
    '<text x="86" y="24" font-family="system-ui" font-size="19" font-weight="700" fill="#b0a2e6">?</text>' +
    '<text x="99" y="17" font-family="system-ui" font-size="13" font-weight="700" fill="#c7bdf0">?</text>' +
    '<text x="108" y="26" font-family="system-ui" font-size="11" font-weight="700" fill="#d6cff4">?</text>' +
    '<path d="M31 52 Q17 35 29 23 Q45 33 43 56 Z" fill="#efeaf2" stroke="#ded6e4" stroke-width="2"/>' +
    '<path d="M95 52 Q109 35 97 23 Q81 33 83 56 Z" fill="#efeaf2" stroke="#ded6e4" stroke-width="2"/>' +
    '<ellipse cx="63" cy="65" rx="42" ry="39" fill="#fff" stroke="#e7ddea" stroke-width="2.5"/>' +
    '<path d="M59 45 Q41 45 39 63 Q39 77 53 77 Q61 67 61 49 Z" fill="#3a3340"/>' +
    '<path d="M67 45 Q85 45 87 63 Q87 77 73 77 Q65 67 65 49 Z" fill="#3a3340"/>' +
    '<ellipse cx="51" cy="61" rx="6" ry="7.5" fill="#fff"/><ellipse cx="75" cy="61" rx="6" ry="7.5" fill="#fff"/>' +
    '<circle cx="51" cy="63" r="3" fill="#1d1726"/><circle cx="75" cy="63" r="3" fill="#1d1726"/>' +
    '<circle cx="52" cy="61.5" r="1" fill="#fff"/><circle cx="76" cy="61.5" r="1" fill="#fff"/>' +
    '<ellipse cx="63" cy="81" rx="8" ry="6" fill="#2e2730"/>' +
    '<path d="M63 87 v6" stroke="#2e2730" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M63 93 q-6 4 -11 1 M63 93 q6 4 11 1" stroke="#2e2730" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '</svg>';

  // ---------- 本機儲存 ----------
  var DEF = { zodiac: 'scorpio', showYiji: true, weekStart: 0 };
  function loadSettings() {
    try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem('gh_settings') || '{}')); }
    catch (e) { return Object.assign({}, DEF); }
  }
  function saveSettings() { try { localStorage.setItem('gh_settings', JSON.stringify(S)); } catch (e) {} }
  function loadNotes() {
    try { return JSON.parse(localStorage.getItem('gh_notes') || '[]'); } catch (e) { return []; }
  }
  function saveNotes() { try { localStorage.setItem('gh_notes', JSON.stringify(NOTES)); } catch (e) {} }

  var S = loadSettings();
  var NOTES = loadNotes();

  // ---------- 農曆（lunar-javascript）----------
  function lunarOf(d) {
    try {
      var solar = Solar.fromYmd(d.getFullYear(), d.getMonth() + 1, d.getDate());
      var lunar = solar.getLunar();
      var jq = '';
      try { jq = lunar.getJieQi(); if (!jq) jq = lunar.getNextJieQi().getName(); } catch (e) { jq = ''; }
      var fest = [];
      try { fest = (solar.getFestivals() || []).concat(lunar.getFestivals() || []); } catch (e) {}
      return {
        ganzhi: lunar.getYearInGanZhi() + '年',
        month: lunar.getMonthInChinese() + '月',
        day: lunar.getDayInChinese(),
        yi: safeArr(function () { return lunar.getDayYi(); }),
        ji: safeArr(function () { return lunar.getDayJi(); }),
        chong: '沖' + safeStr(function () { return lunar.getDayChongShengXiao(); }),
        sha: '煞' + safeStr(function () { return lunar.getDaySha(); }),
        jieqi: jq,
        fest: fest
      };
    } catch (e) {
      return { ganzhi: '', month: '', day: '', yi: [], ji: [], chong: '', sha: '', jieqi: '', fest: [] };
    }
  }
  function safeArr(f) { try { return f() || []; } catch (e) { return []; } }
  function safeStr(f) { try { return f() || ''; } catch (e) { return ''; } }

  // ---------- 狀態 ----------
  var tab = 'cal';
  var calView = 'month';
  var cursor = new Date();
  var selected = new Date();
  var funIndex = -1;

  function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function dailyQuote(d) {
    var days = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2000, 0, 1)) / 86400000);
    return ((days % QUOTES.length) + QUOTES.length) % QUOTES.length;
  }
  function dowLabels() { return S.weekStart === 1 ? ['一', '二', '三', '四', '五', '六', '日'] : ['日', '一', '二', '三', '四', '五', '六']; }
  function leadingBlank(first) { var wd = first.getDay(); return S.weekStart === 1 ? (wd === 0 ? 6 : wd - 1) : wd; }

  var app = document.getElementById('app');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---------- 畫面：日曆 ----------
  function viewCalendar() {
    var seg = '<div class="seg">' +
      segBtn('年', 'year') + segBtn('月', 'month') + segBtn('日', 'day') + '</div>';
    var head = '<div class="appbar"><h1>日曆</h1>' + seg + '</div>';
    if (calView === 'year') return head + yearBody();
    if (calView === 'day') return head + dayBody();
    return head + monthBody();
  }
  function segBtn(label, v) { return '<button data-view="' + v + '" class="' + (calView === v ? 'on' : '') + '">' + label + '</button>'; }

  function monthBody() {
    var y = cursor.getFullYear(), m = cursor.getMonth();
    var first = new Date(y, m, 1);
    var blanks = leadingBlank(first);
    var dim = new Date(y, m + 1, 0).getDate();
    var today = new Date();
    var cells = '';
    for (var i = 0; i < 42; i++) {
      var dn = i - blanks + 1;
      if (dn < 1 || dn > dim) { cells += '<div></div>'; continue; }
      var date = new Date(y, m, dn);
      var L = lunarOf(date);
      var isToday = sameDay(date, today);
      var isSun = date.getDay() === 0;
      var dot = (L.fest && L.fest.length) ? '<span class="fest"></span>' : '';
      cells += '<div class="cell' + (isSun ? ' sun' : '') + (isToday ? ' today' : '') + '" data-day="' + dn + '">' +
        dot + '<span class="g">' + dn + '</span><span class="l">' + esc(L.day) + '</span></div>';
    }
    var dows = dowLabels().map(function (d) { return '<span style="color:' + (d === '日' ? 'var(--red)' : '') + '">' + d + '</span>'; }).join('');
    return '<div class="mrow"><button class="arrow" data-nav="pm">‹</button><b>' + y + ' 年 ' + (m + 1) + ' 月</b><button class="arrow" data-nav="nm">›</button></div>' +
      '<div class="dow">' + dows + '</div><div class="mgrid">' + cells + '</div>';
  }

  function yearBody() {
    var y = cursor.getFullYear();
    var today = new Date();
    var out = '<div class="mrow"><button class="arrow" data-nav="py">‹</button><b>' + y + ' 年</b><button class="arrow" data-nav="ny">›</button></div><div class="ygrid">';
    for (var m = 0; m < 12; m++) {
      var first = new Date(y, m, 1);
      var blanks = leadingBlank(first);
      var dim = new Date(y, m + 1, 0).getDate();
      var g = '';
      for (var i = 0; i < 42; i++) {
        var dn = i - blanks + 1;
        var isT = dn >= 1 && dn <= dim && y === today.getFullYear() && m === today.getMonth() && dn === today.getDate();
        g += '<span class="' + (isT ? 't' : '') + '">' + (dn >= 1 && dn <= dim ? dn : '') + '</span>';
      }
      out += '<div class="ymini" data-month="' + m + '"><div class="mn">' + (m + 1) + '月</div><div class="mg">' + g + '</div></div>';
    }
    return out + '</div>';
  }

  function dayBody() {
    var d = selected;
    var L = lunarOf(d);
    var z = zodiacByKey(S.zodiac);
    var h = horoscope(z[0], d);
    var wd = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
    if (funIndex < 0) funIndex = dailyQuote(d);

    var fun = '<div class="funcard"><span class="pin">📌 ' + (d.getMonth() + 1) + '/' + d.getDate() + ' 今日幹話</span>' +
      DOG + '<div class="q">「' + esc(QUOTES[funIndex]) + '」</div>' +
      '<div class="funbtns"><button class="b-more" data-act="more">🎲 換一則</button>' +
      '<button class="b-share" data-act="share">分享 ↗</button></div></div>';

    var dhead = '<div class="dhead"><div class="big">' + d.getDate() + '</div>' +
      '<div class="sub">' + d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月 · 星期' + wd + '</div>' +
      '<div class="lun">農曆 ' + esc(L.month + L.day) + '</div></div>';

    var yiji = '';
    if (S.showYiji) {
      yiji = '<div class="card"><div class="ct">📜 農民曆 · ' + esc(L.ganzhi) + '</div>' +
        '<div class="yiji"><div class="col"><span class="tag yi">宜</span><p>' + fmtList(L.yi) + '</p></div>' +
        '<div class="col"><span class="tag ji">忌</span><p>' + fmtList(L.ji) + '</p></div></div>' +
        '<div class="meta-row"><span>沖煞：<b>' + esc(L.chong + ' ' + L.sha) + '</b></span>' +
        (L.jieqi ? '<span>節氣：<b>' + esc(L.jieqi) + '</b></span>' : '') + '</div>' +
        (L.fest && L.fest.length ? '<div class="meta-row"><span>節日：<b>' + esc(L.fest.join('、')) + '</b></span></div>' : '') +
        '</div>';
    }

    var horo = '<div class="card"><div class="ct">' + z[2] + ' ' + z[1] + ' · 今日運勢</div>' +
      hrow('整體', h.overall) + hrow('愛情', h.love) + hrow('財運', h.wealth) +
      '<p class="tiny" style="font-size:12px;color:#7a6f86;line-height:1.7;margin-top:6px">' + esc(h.text) + ' 幸運色：' + esc(h.color) + '。</p>' +
      '<p class="tiny">＊離線娛樂用，非專業占星</p></div>';

    var back = '<button class="linkbtn" data-act="back">← 回到月檢視</button>';
    return fun + dhead + yiji + horo + back;
  }
  function fmtList(a) { return (!a || !a.length) ? '—' : a.slice(0, 6).join(' · '); }
  function hrow(label, v) { return '<div class="horo-item"><span>' + label + '</span><span class="stars">' + starStr(v) + '</span></div>'; }

  // ---------- 畫面：筆記 ----------
  function viewNotes() {
    var head = '<div class="appbar notehead"><h1>筆記</h1><button class="addbtn" data-act="add">＋</button></div>';
    if (!NOTES.length) return head + '<div class="empty">還沒有筆記，點右上角 ＋ 新增一則</div>';
    var list = NOTES.slice().sort(function (a, b) { return b.updated - a.updated; }).map(function (n) {
      var tmp = document.createElement('div'); tmp.innerHTML = n.body || '';
      var preview = (tmp.textContent || '').replace(/\s+/g, ' ').trim();
      return '<div class="nitem" data-id="' + n.id + '">' +
        '<div class="nt">' + esc(n.title.trim() || '(無標題)') + '</div>' +
        (preview ? '<div class="np">' + esc(preview) + '</div>' : '') +
        '<div class="nd">' + fmtDate(new Date(n.updated)) + '　（左滑可刪除）</div></div>';
    }).join('');
    return head + '<div class="nlist">' + list + '</div>';
  }
  function fmtDate(d) {
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  // ---------- 畫面：設定 ----------
  function viewSettings() {
    var opts = ZODIACS.map(function (z) { return '<option value="' + z[0] + '"' + (z[0] === S.zodiac ? ' selected' : '') + '>' + z[1] + z[2] + '</option>'; }).join('');
    return '<div class="appbar"><h1>設定</h1></div>' +
      '<div class="set-row"><span>我的星座</span><select id="setZodiac">' + opts + '</select></div>' +
      '<div class="set-row"><span>顯示農民曆宜忌</span><button class="sw' + (S.showYiji ? '' : ' off') + '" id="setYiji"></button></div>' +
      '<div class="set-row"><span>每週起始日</span><select id="setWeek"><option value="0"' + (S.weekStart === 0 ? ' selected' : '') + '>星期日</option><option value="1"' + (S.weekStart === 1 ? ' selected' : '') + '>星期一</option></select></div>' +
      '<p class="tiny" style="text-align:center;margin-top:16px">幹話日曆 PWA · v0.1</p>';
  }

  // ---------- 繪製 ----------
  function render() {
    app.innerHTML = tab === 'cal' ? viewCalendar() : tab === 'note' ? viewNotes() : viewSettings();
    document.querySelectorAll('nav button').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === tab); });
    bind();
    app.scrollTop = 0;
  }

  function bind() {
    document.querySelectorAll('[data-view]').forEach(function (b) { b.onclick = function () { calView = b.dataset.view; render(); }; });
    var navBtns = {
      pm: function () { cursor = new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1); },
      nm: function () { cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1); },
      py: function () { cursor = new Date(cursor.getFullYear() - 1, 0, 1); },
      ny: function () { cursor = new Date(cursor.getFullYear() + 1, 0, 1); }
    };
    document.querySelectorAll('[data-nav]').forEach(function (b) { b.onclick = function () { navBtns[b.dataset.nav](); render(); }; });
    document.querySelectorAll('.cell[data-day]').forEach(function (c) {
      c.onclick = function () { selected = new Date(cursor.getFullYear(), cursor.getMonth(), +c.dataset.day); funIndex = -1; calView = 'day'; render(); };
    });
    document.querySelectorAll('.ymini[data-month]').forEach(function (c) {
      c.onclick = function () { cursor = new Date(cursor.getFullYear(), +c.dataset.month, 1); calView = 'month'; render(); };
    });
    document.querySelectorAll('[data-act]').forEach(function (b) {
      b.onclick = function () {
        var a = b.dataset.act;
        if (a === 'more') { var n = funIndex; while (QUOTES.length > 1 && n === funIndex) n = Math.floor(Math.random() * QUOTES.length); funIndex = n; render(); }
        else if (a === 'share') shareQuote();
        else if (a === 'back') { calView = 'month'; render(); }
        else if (a === 'add') openEditor(null);
      };
    });
    document.querySelectorAll('.nitem[data-id]').forEach(function (it) {
      it.onclick = function () { openEditor(it.dataset.id); };
      enableSwipeDelete(it);
    });
    var sz = document.getElementById('setZodiac');
    if (sz) sz.onchange = function () { S.zodiac = sz.value; saveSettings(); };
    var sw = document.getElementById('setWeek');
    if (sw) sw.onchange = function () { S.weekStart = +sw.value; saveSettings(); };
    var yj = document.getElementById('setYiji');
    if (yj) yj.onclick = function () { S.showYiji = !S.showYiji; saveSettings(); yj.classList.toggle('off', !S.showYiji); };
  }

  function shareQuote() {
    var text = '「' + QUOTES[funIndex] + '」— 幹話日曆';
    if (navigator.share) { navigator.share({ text: text }).catch(function () {}); }
    else if (navigator.clipboard) { navigator.clipboard.writeText(text).then(function () { toast('已複製幹話'); }).catch(function () { toast('長按文字可複製'); }); }
    else toast('長按文字可複製');
  }

  // 左滑刪除
  function enableSwipeDelete(el) {
    var sx = 0, dx = 0, on = false;
    el.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; dx = 0; on = true; }, { passive: true });
    el.addEventListener('touchmove', function (e) { if (!on) return; dx = e.touches[0].clientX - sx; if (dx < 0) el.style.transform = 'translateX(' + Math.max(dx, -90) + 'px)'; }, { passive: true });
    el.addEventListener('touchend', function () {
      on = false;
      if (dx < -60) { if (confirm('刪除這則筆記？')) { deleteNote(el.dataset.id); return; } }
      el.style.transform = '';
    });
  }
  function deleteNote(id) { NOTES = NOTES.filter(function (n) { return n.id !== id; }); saveNotes(); render(); }

  // ---------- 筆記編輯器 ----------
  var editor = document.getElementById('editor');
  var eTitle = document.getElementById('eTitle');
  var eBody = document.getElementById('eBody');
  var editingId = null;

  function openEditor(id) {
    editingId = id;
    var n = id ? NOTES.filter(function (x) { return x.id === id; })[0] : null;
    eTitle.value = n ? n.title : '';
    eBody.innerHTML = n ? n.body : '';
    editor.classList.remove('hidden');
    setTimeout(function () { eTitle.focus(); }, 60);
  }
  function closeEditor() { editor.classList.add('hidden'); }

  document.getElementById('eCancel').onclick = closeEditor;
  document.getElementById('eSave').onclick = function () {
    var title = eTitle.value.trim();
    var body = eBody.innerHTML.trim();
    var plain = (eBody.textContent || '').trim();
    if (!title && !plain) { // 空的不存
      if (editingId) deleteNote(editingId);
      closeEditor(); if (tab === 'note') render(); return;
    }
    if (editingId) {
      NOTES.forEach(function (x) { if (x.id === editingId) { x.title = title; x.body = body; x.updated = Date.now(); } });
    } else {
      NOTES.push({ id: 'n' + Date.now() + Math.random().toString(36).slice(2, 6), title: title, body: body, updated: Date.now() });
    }
    saveNotes(); closeEditor(); render();
  };

  // 格式工具列
  document.querySelectorAll('.etool button').forEach(function (b) {
    b.onclick = function (ev) {
      ev.preventDefault();
      var fx = b.dataset.fx;
      eBody.focus();
      if (fx === 'B') document.execCommand('bold');
      else if (fx === 'U') document.execCommand('underline');
      else if (fx === 'HL') toggleHighlight();
      else if (fx === 'IMG') document.getElementById('imgPick').click();
      else if (fx === 'MIC') toast('語音功能下一版加入');
      else if (fx === 'PEN') toast('手寫功能下一版加入');
    };
  });
  // 避免點工具列時失去選取
  document.querySelector('.etool').addEventListener('mousedown', function (e) { e.preventDefault(); });

  function toggleHighlight() {
    try {
      if (document.queryCommandSupported && document.queryCommandSupported('hiliteColor')) {
        document.execCommand('hiliteColor', false, '#fff3a0');
      } else {
        document.execCommand('backColor', false, '#fff3a0');
      }
    } catch (e) { toast('此裝置不支援螢光筆'); }
  }

  document.getElementById('imgPick').onchange = function () {
    var f = this.files && this.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () {
      eBody.focus();
      document.execCommand('insertHTML', false, '<img src="' + reader.result + '">');
    };
    reader.readAsDataURL(f);
    this.value = '';
  };

  // ---------- 底部導覽 ----------
  document.querySelectorAll('nav button').forEach(function (b) {
    b.onclick = function () { tab = b.dataset.tab; if (tab === 'cal' && calView === 'day') { } render(); };
  });

  // ---------- Toast ----------
  var toastEl = document.getElementById('toast'), toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 1800); }

  // ---------- 啟動 ----------
  if (typeof Solar === 'undefined') {
    app.innerHTML = '<div class="empty">農曆函式庫載入失敗，請連網後重開一次。</div>';
  } else {
    render();
  }
})();

/* 🎧 Listening Fun: phần nghe thêm, CHỈ vài em thấy (cô 31/12/2026). Dùng chung cho trang chủ A1 KID và trang bài nghe.
   Bài có live: true thì các em trong WHO thấy; live: false → chỉ tài khoản thử của cô (đổi xong nhớ tăng ?v= ở 2 trang nạp file này).
   WHO = mã của tên đăng nhập (không ghi tên em ra đây vì kho code công khai). Thêm em: chạy A1FUN.code('tên đăng nhập') trong Console rồi dán vào. */
window.A1FUN = (function () {
  var WHO = ["1oikd1g","1p1csy5"];
  var TESTERS = ['thedukeofgamers'];
  var LESSONS = [{ id: 1, title: 'Seven guitars', min: 6, live: true },
    { id: 2, title: 'Max and the ball', min: 5, href: 'story.html?n=2', live: true },
    { id: 3, title: 'Monster party', min: 5, href: 'story.html?n=3', live: true },
    { id: 4, title: 'Hide and seek', min: 5, href: 'story.html?n=4', live: true },
    { id: 5, title: "Kiwi's show", min: 5, href: 'story.html?n=5', live: false }];
  function code(s) { s = 'a1fun:' + String(s || '').toLowerCase(); var x = 2166136261; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x.toString(36); }
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function tester(m) { return !!m && TESTERS.indexOf(String(m.user || '').toLowerCase()) >= 0; }
  function list(m) { return LESSONS.filter(function (l) { return l.live || tester(m); }); }
  function key(m, id) { return 'a1fun-' + code(m && m.user) + '-' + id; }
  function day(t) { var d = new Date(t); return d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate(); }
  /* Xong bài này thì HÔM SAU bài kế mới mở (lời hứa với phụ huynh, cô 31/12). Bài đã làm dở thì vẫn vào được. */
  function ready(m, id) {
    var L = list(m), i = L.map(function (l) { return l.id; }).indexOf(id); if (i < 0) return false; if (i === 0 || tester(m)) return true;
    if (get(key(m, id))) return true; var p = get(key(m, L[i - 1].id)); return !!(p && p.done && day(p.done) < day(Date.now()));
  }
  return {
    LESSONS: LESSONS, code: code, get: get, set: set, tester: tester,
    allowed: function (m) { return tester(m) || (!!m && WHO.indexOf(code(m.user)) >= 0); },
    list: list, ready: ready, key: key,
    /* bài kế của bài id: null = chưa có */
    next: function (m, id) { var L = list(m), i = L.map(function (l) { return l.id; }).indexOf(id); return L[i + 1] || null; }
  };
})();

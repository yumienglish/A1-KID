/* 🎧 Listening Fun: phần nghe thêm, CHỈ vài em thấy (cô 31/12/2026). Dùng chung cho trang chủ A1 KID và trang bài nghe.
   LIVE = false → chỉ tài khoản thử của cô thấy. Cô duyệt xong đổi thành true (nhớ tăng ?v= ở 2 trang nạp file này).
   WHO = mã của tên đăng nhập (không ghi tên em ra đây vì kho code công khai). Thêm em: chạy A1FUN.code('tên đăng nhập') trong Console rồi dán vào. */
window.A1FUN = (function () {
  var LIVE = false;
  var WHO = ["1oikd1g","1p1csy5"];
  var TESTERS = ['thedukeofgamers'];
  var LESSONS = [{ id: 1, title: 'Seven guitars', min: 8 }];
  function code(s) { s = 'a1fun:' + String(s || '').toLowerCase(); var x = 2166136261; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x.toString(36); }
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function tester(m) { return !!m && TESTERS.indexOf(String(m.user || '').toLowerCase()) >= 0; }
  return {
    LESSONS: LESSONS, code: code, get: get, set: set, tester: tester,
    allowed: function (m) { return tester(m) || (LIVE && !!m && WHO.indexOf(code(m.user)) >= 0); },
    key: function (m, id) { return 'a1fun-' + code(m && m.user) + '-' + id; }
  };
})();

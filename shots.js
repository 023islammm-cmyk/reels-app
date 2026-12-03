// Dec 3 (owner): «📸 Скриншотпен түзетемін» — the client shows a wrong word inside the graphics (3D, cards, chat,
// animation) with 1-5 screenshots of the finished video and writes what is wrong. The bot finds the second of
// each screenshot itself and redraws only those seconds (bot/shot_revision.py). Opened with ?shot=<order> from
// the chat, or from the editor. Uses the page's globals: D, T, API, haptic, tg.
(function () {
  const app = () => (typeof D !== "undefined" && D) || {};
  const ru = () => app().lang === "ru";
  const W = {
    title: ["📸 Скриншотпен түзету", "📸 Исправить по скриншоту"],
    how: ["Видеоны қатесі бар жерде тоқтатып, скриншот алыңыз. Бот скриншоттан видеоның қай секунды екенін өзі табады да, тек сол жерді түзетеді.",
          "Остановите видео там, где ошибка, и сделайте скриншот. Бот сам найдёт эту секунду по скриншоту и исправит только её."],
    shots: ["Скриншоттар (1–5)", "Скриншоты (1–5)"],
    add: ["Қосу", "Добавить"],
    what: ["Не дұрыс емес?", "Что не так?"],
    hint: ["Мысалы: «Чаттағы аты Асқар емес, Асхат болуы керек» немесе «3D карточкада «ақша» деп жазылсын»",
           "Например: «В чате имя не Аскар, а Асхат» или «На 3D карточке должно быть «деньги»»"],
    can: ["✓ Графикадағы сөз: 3D, карточка, чат, анимация, тақырып, сан", "✓ Слово в графике: 3D, карточка, чат, анимация, заголовок, число"],
    cannot: ["✕ Бет, видео, дауыс, жаңа эффект өзгермейді", "✕ Лицо, видео, голос, новый эффект не меняются"],
    send: ["Жіберу", "Отправить"],
    sending: ["Жіберілуде…", "Отправляется…"],
    need: ["Кемінде 1 скриншот пен түсіндірме керек", "Нужен хотя бы 1 скриншот и пояснение"],
    done: ["Қабылдадым! Түзетілген видео бірнеше минутта чатқа келеді.", "Принято! Исправленное видео придёт в чат через несколько минут."],
    failed: ["Жіберілмеді. Қайтадан көріңіз.", "Не отправилось. Попробуйте ещё раз."],
    close: ["✕", "✕"],
  };
  const w = (k) => W[k][ru() ? 1 : 0];
  const MAX = 5;
  let order = 0, shots = [], busy = false;

  const CSS = `
#shots{position:fixed;inset:0;z-index:9999;background:#000;color:#fff;display:none;flex-direction:column;
  padding:calc(var(--tg-content-safe-area-inset-top,0px) + var(--tg-safe-area-inset-top,0px) + 14px) 16px calc(var(--bottom,0px) + 14px);overflow:auto;visibility:visible}
#shots *{visibility:visible}
#shots.show{display:flex}
#shots .sh-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
#shots h2{font-size:20px;font-weight:800}
#shots .sh-x{width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:16px}
#shots .sh-how{font-size:13px;line-height:1.4;color:rgba(255,255,255,.7);margin-bottom:14px}
#shots .sh-lab{font-size:13px;font-weight:700;margin:4px 0 8px;color:rgba(255,255,255,.85)}
#shots .sh-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin-bottom:14px}
#shots .sh-cell{position:relative;aspect-ratio:9/16;border-radius:12px;overflow:hidden;
  background:linear-gradient(135deg,rgba(255,255,255,.16),rgba(255,255,255,.05));border:1px solid rgba(255,255,255,.18)}
#shots .sh-cell img{width:100%;height:100%;object-fit:cover;display:block}
#shots .sh-cell .sh-n{position:absolute;left:5px;top:5px;background:#FFD15C;color:#111;font-size:11px;font-weight:800;border-radius:8px;padding:1px 6px}
#shots .sh-cell .sh-del{position:absolute;right:4px;top:4px;width:22px;height:22px;border-radius:50%;border:0;background:rgba(0,0,0,.65);color:#fff;font-size:12px}
#shots .sh-add{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border-style:dashed;cursor:pointer;color:#FFD15C;font-size:11px;font-weight:700}
#shots .sh-add b{font-size:24px;line-height:1}
#shots .sh-empty{opacity:.35}
#shots textarea{width:100%;min-height:96px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);
  color:#fff;font:inherit;font-size:15px;padding:12px;resize:none;outline:none}
#shots textarea::placeholder{color:rgba(255,255,255,.45)}
#shots .sh-rules{margin:12px 0 4px;font-size:12px;line-height:1.6;color:rgba(255,255,255,.7)}
#shots .sh-rules .ok{color:#7EE0C3}#shots .sh-rules .no{color:#FF9A7E}
#shots .sh-send{margin-top:auto;border:0;border-radius:20px;padding:15px;font-weight:800;font-size:16px;color:#111;
  background:linear-gradient(180deg,#FFE28A,#FFC93C);box-shadow:0 8px 24px rgba(255,201,60,.25)}
#shots .sh-send[disabled]{opacity:.45}
#shots .sh-msg{min-height:18px;font-size:13px;text-align:center;margin:8px 0;color:rgba(255,255,255,.8)}
`;

  function build() {
    if (document.getElementById("shots")) return;
    const st = document.createElement("style"); st.textContent = CSS; document.head.append(st);
    const box = document.createElement("div"); box.id = "shots";
    box.innerHTML = `<div class="sh-top"><h2 id="shTitle"></h2><button class="sh-x" id="shX" aria-label="close"></button></div>
      <div class="sh-how" id="shHow"></div>
      <div class="sh-lab" id="shLab"></div><div class="sh-grid" id="shGrid"></div>
      <div class="sh-lab" id="shWhat"></div><textarea id="shText" maxlength="1500"></textarea>
      <div class="sh-rules"><div class="ok" id="shCan"></div><div class="no" id="shCannot"></div></div>
      <div class="sh-msg" id="shMsg"></div>
      <button class="sh-send" id="shSend"></button>
      <input type="file" id="shFile" accept="image/*" multiple style="display:none">`;
    document.body.append(box);
    $("shX").onclick = () => { haptic(); try { tg.close(); } catch (e) {} box.classList.remove("show"); };
    $("shFile").onchange = async (e) => { for (const f of [...e.target.files].slice(0, MAX - shots.length)) shots.push(await shrink(f)); e.target.value = ""; draw(); };
    $("shText").oninput = draw;
    $("shSend").onclick = send;
  }
  function shrink(file) {   // at most 1600 px, JPEG: a phone screenshot of 3-8 MB becomes ~300 KB
    return new Promise((ok) => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, 1600 / Math.max(img.width, img.height));
        const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        c.toBlob((b) => ok({blob: b || file, url: URL.createObjectURL(b || file)}), "image/jpeg", 0.88);
        URL.revokeObjectURL(url);
      };
      img.onerror = () => ok({blob: file, url});
      img.src = url;
    });
  }
  function draw() {
    const g = $("shGrid"); g.innerHTML = "";
    for (let i = 0; i < MAX; i++) {
      const cell = document.createElement("div");
      if (i < shots.length) {
        cell.className = "sh-cell"; cell.innerHTML = `<img src="${shots[i].url}" alt=""><span class="sh-n">${i + 1}</span><button class="sh-del">✕</button>`;
        cell.querySelector(".sh-del").onclick = () => { haptic(); shots.splice(i, 1); draw(); };
      } else if (i === shots.length) {
        cell.className = "sh-cell sh-add"; cell.innerHTML = `<b>＋</b>${w("add")}`;
        cell.onclick = () => { haptic(); $("shFile").click(); };
      } else cell.className = "sh-cell sh-empty";
      g.append(cell);
    }
    const ready = shots.length > 0 && $("shText").value.trim().length >= 2;
    $("shSend").disabled = !ready || busy;
    $("shSend").textContent = busy ? w("sending") : w("send") + (shots.length ? ` · ${shots.length}` : "");
  }
  async function send() {
    if (busy) return;
    if (!shots.length || $("shText").value.trim().length < 2) { $("shMsg").textContent = w("need"); return; }
    busy = true; haptic("heavy"); $("shMsg").textContent = ""; draw();
    const fd = new FormData();
    fd.append("token", app().token); fd.append("order", String(order)); fd.append("text", $("shText").value.trim());
    shots.forEach((s, i) => fd.append("file", s.blob, `${i + 1}.jpg`));
    let r = null;
    try { r = await (await fetch(API + "/api/order/shots", {method: "POST", body: fd})).json(); } catch (e) { r = null; }
    busy = false;
    if (r && r.ok) {
      $("shMsg").textContent = w("done"); $("shSend").disabled = true;
      setTimeout(() => { try { tg.close(); } catch (e) {} }, 2600);
      return;
    }
    $("shMsg").textContent = (r && r.error) || w("failed"); draw();
  }

  window.openShots = function (id) {
    order = id; shots = []; busy = false;
    build();
    $("shTitle").textContent = w("title"); $("shX").textContent = w("close"); $("shHow").textContent = w("how");
    $("shLab").textContent = w("shots"); $("shWhat").textContent = w("what"); $("shText").placeholder = w("hint");
    $("shCan").textContent = w("can"); $("shCannot").textContent = w("cannot"); $("shText").value = "";
    $("shMsg").textContent = "";
    draw();
    $("shots").classList.add("show");
  };
})();

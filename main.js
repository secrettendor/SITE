// main.js
(() => {
  const w = window, d = document;

  // Run ONLY on VPCA
  if (!location.hostname.includes("vpchoiceawards.com")) {
    console.log("VPCA only");
    return;
  }

  const wait = m => new Promise(r => setTimeout(r, m));
  const rand = (a = 100, b = 300) => Math.floor(Math.random() * (b - a + 1)) + a;

  // Floating log box
  const box = d.createElement("div");
  Object.assign(box.style, {
    position: "fixed",
    bottom: "10px",
    right: "10px",
    width: "220px",
    maxHeight: "140px",
    background: "rgba(0,0,0,.85)",
    color: "#0f0",
    fontSize: "11px",
    padding: "6px",
    zIndex: 9999,
    overflowY: "auto",
    borderRadius: "4px"
  });
  d.body.appendChild(box);
  const log = t => box.innerHTML += t + "<br>";

  log("▶ Script loaded from Vercel");

  const targets = [
    {
      n: "FAC",
      p: "Ashtine Olviga",
      b: [
        "https://backend.choicely.com/images/Y2hvaWNlbHktZXUvaW1hZ2VzL2E0SVo5VFAxM3V1eHFoQVdJYTlX/serve/",
        "https://backend.choicely.com/images/Y2hvaWNlbHktZXUvaW1hZ2VzLzdNSEY3SnNiWE5yYWg1a3NuQXZi/serve/"
      ]
    },
    {
      n: "MAC",
      p: "Andres Muhlach",
      b: [
        "https://backend.choicely.com/images/Y2hvaWNlbHktZXUvaW1hZ2VzL2E0SVo5VFAxM3V1eHFoQVdJYTlX/serve/",
        "https://backend.choicely.com/images/Y2hvaWNlbHktZXUvaW1hZ2VzL01XSk9vZEwwbUdIc01oekMyUU85/serve/"
      ]
    }
  ];

  let last = localStorage.getItem("lastVote") || "MAC";
  const next = () => last === "FAC" ? targets[1] : targets[0];
  let cur;

  const ofetch = w.fetch;
  w.fetch = async (...a) => {
    const r = await ofetch.apply(w, a);
    if (a[0].includes("/vote_messages")) {
      r.clone().json().then(j => {
        if (j.status === "Accepted") {
          log("✔ " + cur.p);
          last = cur.n;
          localStorage.setItem("lastVote", last);
          setTimeout(() => location.reload(), 1500);
        }
      }).catch(()=>{});
    }
    return r;
  };

  const q = async (s, t = 5000, i = 100) => {
    const st = Date.now();
    for (;;) {
      const el = d.querySelectorAll(s);
      if (el.length) return el;
      if (Date.now() - st > t) return null;
      await wait(i);
    }
  };

  const run = async () => {
    cur = next();
    log("▶ Voting: " + cur.p);

    for (const u of cur.b) {
      const img = (await q(`img[src="${u}"]`))?.[0];
      if (img) img.click();
      await wait(rand());
    }

    const h6 = await q("h6");
    if (!h6) return location.reload();
    const name = [...h6].find(e => e.textContent.trim() === cur.p);
    if (!name) return location.reload();
    name.scrollIntoView({ behavior: "smooth", block: "center" });

    const btn = await q(".custom-vote-button-icon");
    if (btn && btn.length >= 6) btn[5].click();
    else location.reload();
  };

  setInterval(() => {
    w.dispatchEvent(new MouseEvent("mousemove", { bubbles: true }));
    w.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, key: "Shift" }));
  }, 1000);

  d.readyState === "complete"
    ? run()
    : w.addEventListener("load", run);
})();

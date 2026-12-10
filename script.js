// ProCSS: the website, in every language. The words are on the pages (data-… attributes), not here.

// Where the Mac App Store button goes. Until it's filled in, the button says ProCSS is on its way.
const APP_STORE = "";

const store = document.getElementById("store");
if (store && APP_STORE) {
  store.href = APP_STORE;
} else if (store) {
  store.addEventListener("click", (event) => {
    event.preventDefault();
    const soon = document.getElementById("soon");
    soon.textContent = soon.dataset.soon;
  });
}

const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The opening: strips of squashed code tumble in, and the ribbon folds them into neat lines.
const stage = document.getElementById("stage");
const muddle = document.getElementById("muddle");
if (stage) {
  let waiting = 0;
  const show = (tidy) => {
    clearTimeout(waiting);
    stage.classList.toggle("is-tidy", tidy);
    muddle.textContent = tidy ? muddle.dataset.mess : muddle.dataset.tidy;
  };
  muddle.addEventListener("click", () => {
    watch?.disconnect();
    show(!stage.classList.contains("is-tidy"));
  });
  let watch = null;
  if (!still && "IntersectionObserver" in window) {
    show(false);
    stage.classList.add("is-falling");
    watch = new IntersectionObserver((seen) => {
      if (!seen.some((s) => s.isIntersecting)) return;
      watch.disconnect();
      waiting = setTimeout(() => show(true), 1900);
    }, { threshold: 0.2 });
    watch.observe(stage);
  }
}

// The party. The code on the page is the invitation's real stylesheet: each fix changes the words,
// and the browser does the rest.
const lines = document.getElementById("lines");
if (lines) {
  const fixes = { background: ["backgroud", "background"], centre: ["centre", "center"], size: ["56", "56px"], absolute: ["absolut", "absolute"], unit: ["130 px", "130px"] };
  const sheet = document.head.appendChild(document.createElement("style"));
  const invite = document.getElementById("invite");
  const done = document.getElementById("done");
  const again = document.getElementById("again");
  const bubbles = [...lines.querySelectorAll(".bubble")];
  const candles = [...invite.querySelectorAll(".candle")];
  const apply = () => { sheet.textContent = [...lines.querySelectorAll(".row")].map((row) => row.textContent).join("\n"); };
  const swap = (name, from, to) => {
    const row = lines.querySelector(`[data-line="${name}"]`);
    const part = [...row.querySelectorAll("u, s")].find((el) => el.textContent === from);
    part.textContent = to;
    row.classList.toggle("bad", to === fixes[name][0]);
    row.classList.toggle("mended", to === fixes[name][1]);
  };
  const count = () => {
    const left = bubbles.filter((b) => !b.hidden).length;
    candles.forEach((candle, i) => candle.classList.toggle("lit", i < bubbles.length - left));
    again.hidden = left > 0;
    done.textContent = left === 0 ? done.dataset.done : left === 1 ? done.dataset.last : done.dataset.left.replace("{n}", left);
    return left;
  };
  bubbles.forEach((bubble) => {
    const name = bubble.dataset.fix;
    bubble.querySelector("button").addEventListener("click", () => {
      swap(name, fixes[name][0], fixes[name][1]);
      bubble.hidden = true;
      apply();
      if (!still) invite.animate([{ transform: "scale(0.96) rotate(-1.5deg)" }, { transform: "scale(1.03) rotate(1deg)" }, { transform: "none" }], { duration: 420, easing: "ease-out" });
      // The pressed button has gone, so keep the keyboard's place.
      const next = bubbles.find((b) => !b.hidden);
      if (count() === 0) {
        confetti(invite);
        again.focus({ preventScroll: true });
      } else next.querySelector("button").focus({ preventScroll: true });
    });
  });
  again.addEventListener("click", () => {
    Object.keys(fixes).forEach((name) => swap(name, fixes[name][1], fixes[name][0]));
    bubbles.forEach((bubble) => { bubble.hidden = false; });
    apply();
    count();
    bubbles[0].querySelector("button").focus({ preventScroll: true });
  });
  apply();
  count();
}

// Snippets of ribbon, thrown from the middle of `from`.
function confetti(from) {
  if (still) return;
  const box = from.getBoundingClientRect();
  const layer = document.body.appendChild(document.createElement("div"));
  layer.className = "confetti";
  layer.setAttribute("aria-hidden", "true");
  const colours = ["#d4c7ff", "#ac97f8", "#9174eb", "#55439b", "#ff6b81", "#ffb238"];
  const thrown = Array.from({ length: 90 }, (_, i) => {
    const bit = layer.appendChild(document.createElement("i"));
    bit.style.background = colours[i % colours.length];
    bit.style.width = `${14 + Math.random() * 22}px`;
    bit.style.left = `${box.left + box.width / 2}px`;
    bit.style.top = `${box.top + box.height / 2}px`;
    const angle = Math.random() * Math.PI * 2, far = 140 + Math.random() * 380;
    const x = Math.cos(angle) * far, y = Math.sin(angle) * far * 0.8 - 160, turn = Math.random() * 900 - 450;
    return bit.animate([
      { transform: "translate(0, 0) skewX(-22deg) scale(0.4)", opacity: 1 },
      { transform: `translate(${x}px, ${y}px) rotate(${turn / 2}deg) skewX(-22deg)`, opacity: 1, offset: 0.35, easing: "ease-in" },
      { transform: `translate(${x * 1.25}px, ${y + 620}px) rotate(${turn}deg) skewX(-22deg)`, opacity: 0 },
    ], { duration: 1900 + Math.random() * 1100, easing: "cubic-bezier(0.1, 0.8, 0.3, 1)", fill: "forwards" }).finished;
  });
  Promise.allSettled(thrown).then(() => layer.remove());
}

// The plant shop, with its typos and without.
const cut = document.getElementById("cut");
if (cut) {
  const compare = document.getElementById("compare");
  const set = () => compare.style.setProperty("--cut", `${cut.value}%`);
  cut.addEventListener("input", set);
  set();
}

// The clipboard shortcuts. These are what ProCSS makes of this code.
const pad = document.querySelector("#pad code");
if (pad) {
  const versions = {
    Z: ".cake{width:130px;   color:#7a1746}\n  .candle{ height:24px;\nbackground:#ffc266 }",
    T: ".cake {\n  width: 130px;\n  color: #7a1746;\n}\n.candle {\n  height: 24px;\n  background: #ffc266;\n}\n",
    M: ".cake{width:130px;color:#7a1746}.candle{height:24px;background:#ffc266}",
  };
  const size = document.getElementById("size");
  const buttons = [...document.querySelectorAll(".keys button")];
  const press = (key) => {
    pad.replaceChildren(...versions[key].trimEnd().split("\n").map((text, i) => {
      const line = document.createElement("span");
      line.textContent = text + "\n";
      line.style.setProperty("--i", i);
      return line;
    }));
    size.textContent = size.dataset.words.replace("{n}", versions[key].length);
    buttons.forEach((b) => b.classList.toggle("down", b.dataset.key === key && key !== "Z"));
  };
  buttons.forEach((button) => button.addEventListener("click", () => press(button.dataset.key)));
  document.addEventListener("keydown", (event) => {
    if (!event.ctrlKey || !event.altKey || !event.metaKey) return;
    const key = { KeyT: "T", KeyM: "M" }[event.code];
    if (!key) return;
    event.preventDefault();
    press(key);
  });
  press("Z");
}

// Preview: one picture, a tab for each view.
const tabs = [...document.querySelectorAll('[role="tab"]')];
const shot = document.getElementById("see-shot");
const firstAlt = shot ? shot.alt : "";

function select(tab) {
  tabs.forEach((other) => {
    other.setAttribute("aria-selected", String(other === tab));
    other.tabIndex = other === tab ? 0 : -1;
  });
  document.getElementById("see-pane").setAttribute("aria-labelledby", tab.id);
  document.getElementById("see-says").textContent = tab.dataset.says;
  // Each language has its own pictures, beside the one already showing.
  shot.src = shot.getAttribute("src").replace(/[^/]+$/, `${tab.dataset.shot}.jpg`);
  shot.alt = tab.dataset.alt || firstAlt;
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => select(tab));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const next = tabs[(i + 1) % tabs.length];
    select(next);
    next.focus();
    event.preventDefault();
  });
});

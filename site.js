const get = (id) => document.getElementById(id);
const header = get("site-header");
const hero = document.querySelector(".hero");
const heroPhoto = document.querySelector(".hero-photo");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
function setNav(open) {
  get("toggle").setAttribute("aria-expanded", open);
  get("nav").classList.toggle("open", open);
  header.classList.toggle("nav-open", open);
}
get("toggle").onclick = () => setNav(!get("nav").classList.contains("open"));
get("nav").onclick = () => setNav(false);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && get("nav").classList.contains("open")) {
    setNav(false);
    get("toggle").focus();
  }
});
get("copy").onclick = async () => {
  const email = get("email");
  try {
    await navigator.clipboard.writeText(email.textContent);
    get("message").textContent = "Email address copied.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    get("message").textContent = document.execCommand("copy")
      ? "Email address copied."
      : "Address selected. Use Copy on your device.";
  }
};
const stage = document.querySelector(".stage");
const articles = [...document.querySelectorAll("article")];
let current;
function update() {
  const length = document.documentElement.scrollHeight - innerHeight;
  get("progress").style.width = Math.min(100, (100 * scrollY) / length) + "%";
  const pastHero = scrollY > Math.max(24, hero.offsetHeight - header.offsetHeight - 12);
  header.classList.toggle("is-solid", pastHero);
  if (
    heroPhoto &&
    !reduceMotion.matches &&
    innerWidth >= 1100 &&
    matchMedia("(pointer:fine)").matches
  ) {
    const depth = Math.min(scrollY / innerHeight, 1);
    heroPhoto.style.transform =
      "translate3d(0," + depth * 8 + "%,0) scale(1.08)";
  } else if (heroPhoto) {
    heroPhoto.style.transform = "";
  }
  if (stage.offsetWidth) {
    const next =
      articles.find(
        (item) => item.getBoundingClientRect().bottom > innerHeight / 2,
      ) || articles.at(-1);
    if (current !== next) {
      current = next;
      stage.replaceChildren(next.querySelector("svg").cloneNode(true));
    }
  }
}
new ResizeObserver(update).observe(document.body);
window.addEventListener("scroll", update, { passive: true });
window.addEventListener("resize", update);
for (const button of document.querySelectorAll(".primary")) {
  button.onpointermove = (event) => {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const rect = button.getBoundingClientRect();
    button.style.translate =
      (event.clientX - rect.left - rect.width / 2) * 0.05 +
      "px " +
      (event.clientY - rect.top - rect.height / 2) * 0.09 +
      "px";
  };
  button.onpointerleave = () => (button.style.translate = "");
}

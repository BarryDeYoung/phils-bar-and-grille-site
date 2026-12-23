const get = (id) => document.getElementById(id);
function setNav(open) {
  get("toggle").setAttribute("aria-expanded", open);
  get("nav").classList.toggle("open", open);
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
  const depth = Math.min(scrollY / innerHeight, 1);
  get("sign").style.transform =
    "translateY(" + depth * 4 + "%) rotate(" + depth * 1.6 + "deg)";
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

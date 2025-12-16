
const menuBtn = document.querySelector(".menuBtn");
const nav = document.querySelector("[data-nav]");

menuBtn?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});


document.querySelectorAll(".faqQ").forEach((q) => {
  q.addEventListener("click", () => {
    const expanded = q.getAttribute("aria-expanded") === "true";
    q.setAttribute("aria-expanded", String(!expanded));

    const a = q.nextElementSibling;
    if (!a) return;
    a.hidden = expanded;
  });
});

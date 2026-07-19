const b = document.querySelector(".menu"),
  n = document.querySelector(".nav");
if (b && n) {
  b.addEventListener("click", () => {
    const o = n.classList.toggle("open");
    b.setAttribute("aria-expanded", String(o));
  });
  n.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      n.classList.remove("open");
      b.setAttribute("aria-expanded", "false");
    }),
  );
}
document
  .querySelectorAll("[data-year]")
  .forEach((e) => (e.textContent = new Date().getFullYear()));
const f = document.querySelector("#service-form");
if (f)
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const d = new FormData(f),
      m = `Service request for Chambers Electric\nName: ${d.get("name")}\nCompany: ${d.get("company")}\nPhone: ${d.get("phone")}\nEmail: ${d.get("email")}\nRequest type: ${d.get("type")}\n\nDetails:\n${d.get("message")}`;
    const go = () => {
      alert(
        "Your service summary has been copied. Please call Chambers Electric to schedule.",
      );
      location.href = "tel:+18063732600";
    };
    navigator.clipboard ? navigator.clipboard.writeText(m).then(go, go) : go();
  });

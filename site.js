/* Set this once to turn on email links across the site. */
const contactEmail = "[PLACEHOLDER EMAIL]";

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#navigation");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.classList.toggle("is-open", open);
}

menuToggle.addEventListener("click", (event) => {
  const willOpen = !menu.classList.contains("is-open");
  setMenu(willOpen);
  if (willOpen && event.detail === 0) menu.querySelector("a").focus();
});
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target) && !menuToggle.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});
menu.addEventListener("click", () => setMenu(false));
document.addEventListener("focusin", (event) => {
  if (!event.target.closest(".masthead")) setMenu(false);
});
window.matchMedia("(min-width: 62rem)").addEventListener("change", () => setMenu(false));

const contact = document.createElement("dialog");
contact.className = "contact";
contact.setAttribute("aria-labelledby", "contact-heading");
contact.innerHTML = `
  <div class="dialog-body">
    <form method="dialog">
      <button class="close" aria-label="Close contact details" autofocus>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M5 5l14 14M5 19 19 5"/></svg>
      </button>
    </form>
    <p class="eyebrow">Project inquiries</p>
    <h2 id="contact-heading">Get in touch</h2>
    <p class="contact-prompt"></p>
    <div class="email"></div>
    <p class="small">Please leave out confidential information and identifying case details.</p>
  </div>`;
document.body.append(contact);

const prompts = {
  consulting: "What decision are you weighing? Include the project location, the options you’re considering, and any timing constraints.",
  research: "For a research assignment, please include the question, jurisdiction, procedural stage, and your preferred format and deadline.",
  general: "Tell me a little about your project, the question you’d like me to answer, and your timeline."
};

const configured = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail);
const address = document.createElement(configured ? "a" : "span");
address.textContent = contactEmail;
contact.querySelector(".email").append(address);

document.querySelectorAll("[data-contact]").forEach((button) => {
  button.addEventListener("click", () => {
    const topic = button.dataset.contact || document.body.dataset.topic || "general";
    contact.querySelector(".contact-prompt").textContent = prompts[topic];
    if (configured) {
      const subject = {
        consulting: "Consulting inquiry",
        research: "Legal research inquiry",
        general: "Project inquiry"
      }[topic];
      address.href = "mailto:" + contactEmail + "?subject=" + encodeURIComponent(subject);
    }
    contact.showModal();
  });
});

contact.addEventListener("click", (event) => {
  if (event.target === contact) contact.close();
});
document.documentElement.classList.add("interactive");

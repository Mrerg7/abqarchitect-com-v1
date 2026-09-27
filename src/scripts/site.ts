const EMAIL = "sales@desertrich.com";

const ASKING =
  "I want to acquire abqarchitect.com at the asking price of $100,000 USD. Please send escrow instructions and the transfer options (registrar push or auth code).";

const OFFER =
  "I would like to make an offer on abqarchitect.com.\n\nOffer (USD):\nIntended use:\n";

function compose(name: string, from: string, message: string) {
  const subject = "Acquisition Inquiry - abqarchitect.com";
  const body = [
    "Hello,",
    "",
    "I am interested in acquiring abqarchitect.com.",
    "",
    `Name: ${name}`,
    `Reply-to: ${from}`,
    "",
    message.trim(),
    "",
    "— https://abqarchitect.com/",
  ].join("\n");
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const plain = `To: ${EMAIL}\nSubject: ${subject}\n\n${body}`;
  return { href, plain };
}

function openDialog(plain: string, href: string) {
  document.getElementById("inquiry-dialog")?.remove();

  const root = document.createElement("div");
  root.id = "inquiry-dialog";
  root.className =
    "fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-4 bg-black/75";

  const panel = document.createElement("div");
  panel.className =
    "w-full max-w-lg rounded-3xl bg-zinc-900 border border-zinc-700 p-6 sm:p-8 shadow-2xl";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-labelledby", "inquiry-dialog-title");

  const title = document.createElement("h3");
  title.id = "inquiry-dialog-title";
  title.className = "text-2xl font-semibold tracking-tight text-white heading-serif";
  title.textContent = "Your email draft is ready";

  const copy = document.createElement("p");
  copy.className = "mt-3 text-sm leading-relaxed text-zinc-300";
  copy.textContent =
    "Your mail app should open a message to sales@desertrich.com. Nothing is delivered until you send it. If no app opened, copy the note below and email it yourself.";

  const pre = document.createElement("pre");
  pre.className =
    "mt-4 max-h-48 overflow-auto whitespace-pre-wrap text-left text-sm leading-relaxed text-zinc-300 bg-zinc-950 border border-zinc-800 rounded-2xl p-4";
  pre.textContent = plain;

  const actions = document.createElement("div");
  actions.className = "mt-5 flex flex-col gap-3";

  const open = document.createElement("a");
  open.href = href;
  open.className =
    "inline-flex min-h-11 items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950";
  open.textContent = "Open email app";

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className =
    "inline-flex min-h-11 items-center justify-center rounded-2xl border border-zinc-600 px-5 py-3 text-sm font-semibold text-zinc-100";
  copyBtn.textContent = "Copy message";
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(plain);
      copyBtn.textContent = "Copied";
    } catch {
      copyBtn.textContent = "Select the note above";
    }
  });

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "inline-flex min-h-11 items-center justify-center text-sm text-zinc-400";
  closeBtn.textContent = "Close";

  const close = () => root.remove();
  closeBtn.addEventListener("click", close);
  root.addEventListener("click", (event) => {
    if (event.target === root) close();
  });

  actions.append(open, copyBtn, closeBtn);
  panel.append(title, copy, pre, actions);
  root.append(panel);
  document.body.append(root);
  closeBtn.focus();
  window.location.href = href;
}

function onSubmit(event: Event) {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || form.id !== "inquiryForm") return;
  event.preventDefault();

  const data = new FormData(form);
  if (String(data.get("company") || "").trim()) return;

  const name = String(data.get("name") || "").trim();
  const from = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const { href, plain } = compose(name, from, message);

  navigator.clipboard?.writeText(plain).catch(() => undefined);
  openDialog(plain, href);
}

function onClick(event: Event) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const fill = target.closest("[data-fill]");
  if (fill) {
    const field = document.querySelector<HTMLTextAreaElement>("#inquiryForm textarea[name='message']");
    if (field) {
      field.value = fill.getAttribute("data-fill") === "asking" ? ASKING : OFFER;
      field.focus();
    }
  }

  const copyEmail = target.closest<HTMLButtonElement>("[data-copy-email]");
  if (copyEmail) {
    const label = copyEmail.querySelector("[data-label]");
    navigator.clipboard
      .writeText(EMAIL)
      .then(() => {
        if (label) {
          const previous = label.textContent;
          label.textContent = "Copied";
          window.setTimeout(() => {
            label.textContent = previous;
          }, 1800);
        }
      })
      .catch(() => {
        window.location.href = `mailto:${EMAIL}`;
      });
  }

  if (target.closest("#mobile-menu a")) {
    const menu = document.getElementById("mobile-menu");
    if (menu instanceof HTMLDetailsElement) menu.open = false;
  }
}

function onKey(event: KeyboardEvent) {
  if (event.key === "Escape") document.getElementById("inquiry-dialog")?.remove();
}

export function initSite() {
  document.addEventListener("submit", onSubmit);
  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKey);

  const nav = document.getElementById("nav");
  if (nav) {
    const paint = () => nav.classList.toggle("nav-scrolled", window.scrollY > 24);
    paint();
    window.addEventListener("scroll", paint, { passive: true });
  }

  const bar = document.getElementById("mobile-cta");
  const acquire = document.getElementById("acquire");
  if (bar && acquire && "IntersectionObserver" in window) {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        bar.classList.toggle("is-hidden", entry.isIntersecting);
      },
      { threshold: 0.2 },
    );
    watcher.observe(acquire);
  }
}

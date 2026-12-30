const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function modifiedLink(event, control) {
  return control instanceof HTMLAnchorElement &&
    (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
}

async function showPress(event, control, group, duration) {
  if (group.querySelector(".press-fill")) return false;

  const { left, top, width, height } = control.getBoundingClientRect();
  const x = event.detail ? event.clientX - left : width / 2;
  const y = event.detail ? event.clientY - top : height / 2;
  const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + 2;
  const circle = size => `circle(${size}px at ${x}px ${y}px)`;

  const isStatic = getComputedStyle(control).position === "static";
  if (isStatic) control.classList.add("press-relative");

  const fill = document.createElement("span");
  fill.className = "press-fill";
  fill.setAttribute("aria-hidden", "true");
  fill.append(...Array.from(control.childNodes, node => node.cloneNode(true)));
  fill.querySelectorAll("img, video, canvas").forEach(media => { media.style.visibility = "hidden"; });
  control.append(fill);

  try {
    const full = { clipPath: circle(radius) };
    const frames = reducedMotion.matches ? [full, full] : [
      { clipPath: circle(0) },
      { ...full, offset: .8 },
      full,
    ];
    await fill.animate(frames, { duration: reducedMotion.matches ? 60 : duration, fill: "both" }).finished;
    return control.isConnected && !control.closest("[hidden]");
  } finally {
    fill.remove();
    if (isStatic) control.classList.remove("press-relative");
  }
}

export function onPress(control, action, group = control) {
  control.addEventListener("click", async event => {
    if (modifiedLink(event, control)) return;
    event.preventDefault();
    if (await showPress(event, control, group, 350)) action();
  });
}

export function addPortfolioPressFeedback(portfolio) {
  portfolio.addEventListener("click", async event => {
    if (!event.isTrusted || event.defaultPrevented) return;

    const control = event.target.closest("a[href], button:enabled, summary");
    if (!control || !portfolio.contains(control) || modifiedLink(event, control)) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    // The second click runs the control's native action and existing handlers.
    if (await showPress(event, control, portfolio, 165)) control.click();
  }, { capture: true });
}

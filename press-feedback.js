const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

export function onPress(control, action, group = control) {
  control.addEventListener("click", async event => {
    if (control instanceof HTMLAnchorElement && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    event.preventDefault();
    if (group.querySelector(".press-fill")) return;

    const { left, top, width, height } = control.getBoundingClientRect();
    const x = event.detail ? event.clientX - left : width / 2;
    const y = event.detail ? event.clientY - top : height / 2;
    const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + 2;
    const origin = radius => "circle(" + radius + "px at " + x + "px " + y + "px)";

    const fill = document.createElement("span");
    fill.className = "press-fill";
    fill.setAttribute("aria-hidden", "true");
    fill.append(...Array.from(control.childNodes, node => node.cloneNode(true)));
    control.append(fill);

    try {
      const full = { clipPath: origin(radius) };
      const frames = reducedMotion.matches ? [full, full] : [
        { clipPath: origin(0), easing: "cubic-bezier(.22,.7,.28,1)" },
        { ...full, offset: .78 },
        full,
      ];
      await fill.animate(frames, { duration: reducedMotion.matches ? 90 : 350, fill: "both" }).finished;
      if (!control.closest("[hidden]")) action();
    } finally {
      fill.remove();
    }
  });
}

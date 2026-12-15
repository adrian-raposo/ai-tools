// Keep the last step across the story route so trackpad momentum cannot
// immediately skip the panel the reader just landed on.
let lastStep = -Infinity;
let lastDirection = 0;

export function panelWheel(
  step: (direction: number) => void,
  canScroll: (event: WheelEvent, direction: number) => boolean,
  includeHorizontal = false,
) {
  let distance = 0;
  let lastInput = -Infinity;
  return (event: WheelEvent) => {
    if (
      event.ctrlKey ||
      event.defaultPrevented ||
      document.querySelector("dialog[open]")
    )
      return;
    const vertical = Math.abs(event.deltaY) >= Math.abs(event.deltaX);
    if (!includeHorizontal && (!vertical || event.shiftKey)) return;
    const delta = vertical ? event.deltaY : event.deltaX;
    if (!delta) return;
    const now = performance.now();
    const unit =
      event.deltaMode === 1 ? 32 : event.deltaMode === 2 ? innerWidth : 1;
    const pixels = delta * unit;
    const direction = Math.sign(pixels);
    const gap = now - lastInput;
    lastInput = now;
    if (gap > 220 || distance * pixels < 0) distance = 0;
    if (direction === lastDirection && now - lastStep < 450) {
      event.preventDefault();
      return;
    }
    if (canScroll(event, direction)) {
      distance = 0;
      return;
    }
    event.preventDefault();
    if (
      gap < 100 &&
      direction === lastDirection &&
      now - lastStep < 950 &&
      Math.abs(pixels) < 10
    )
      return;
    distance += pixels;
    if (Math.abs(distance) < 88) return;
    distance = 0;
    lastStep = now;
    lastDirection = direction;
    step(direction);
  };
}

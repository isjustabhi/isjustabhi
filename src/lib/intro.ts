export const INTRO_KEY = "isjustabhi-intro-a";
export const INTRO_EVENT = "isjustabhi:entered";

export function markIntroDone() {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* ignore */
  }
  document.documentElement.dataset.intro = "done";
  document.documentElement.classList.remove("overflow-hidden");
  window.dispatchEvent(new Event(INTRO_EVENT));
}

export function isIntroComplete() {
  return true;
}

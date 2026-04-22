import type { ListOpResult } from "./linkedList";

export const setStatus = (el: HTMLElement, result: ListOpResult) => {
  el.className = "status " + (result.ok ? "ok" : "err");
  el.textContent = result.ok ? (result.message ?? "Done.") : result.message;
};

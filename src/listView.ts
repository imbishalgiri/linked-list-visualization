import gsap from "gsap";
import Flip from "gsap/Flip";
import type { LinkedList } from "./linkedList";

gsap.registerPlugin(Flip);

let flipEnabled = false;

const edgeFlipId = (from: string, to: string) => `edge:${from}:${to}`;

const appendLink = (row: HTMLElement, from: string, to: string) => {
  const wrap = document.createElement("span");
  wrap.className = "viz-link";
  wrap.dataset.flipId = edgeFlipId(from, to);
  wrap.innerHTML = `<svg class="link-svg" viewBox="0 0 44 20" width="44" height="20" aria-hidden="true"><path d="M2 10 H34" /><path d="M28 5 L36 10 L28 15" /></svg>`;
  row.append(wrap);
};

const appendNodeCard = (
  row: HTMLElement,
  node: { id: string; value: string },
  index: number,
  highlightIndex: number | null,
) => {
  const box = document.createElement("div");
  box.className = "node";
  box.dataset.flipId = `node:${node.id}`;
  box.dataset.nodeIndex = String(index);
  if (highlightIndex !== null && index === highlightIndex) box.classList.add("is-highlight");
  const val = document.createElement("div");
  val.className = "node-val";
  val.textContent = String(node.value);
  const meta = document.createElement("div");
  meta.className = "node-meta";
  meta.textContent = "data";
  box.append(val, meta);
  row.append(box);
};

const runHighlightPulse = (row: HTMLElement, highlightIndex: number | null) => {
  if (highlightIndex === null) return;
  const hi = row.querySelector<HTMLElement>(`[data-node-index="${highlightIndex}"]`);
  if (!hi) return;
  gsap.killTweensOf(hi);
  gsap.fromTo(hi, { y: 0 }, { y: -6, duration: 0.38, ease: "sine.inOut", yoyo: true, repeat: 5 });
};

export const createListView = (list: LinkedList<string>) => {
  const renderList = (highlightIndex: number | null) => {
    const row = document.getElementById("list-row");
    if (!row) return;

    const state =
      flipEnabled && row.querySelector("[data-flip-id]")
        ? Flip.getState("[data-flip-id]", {
            props: "borderColor,boxShadow,opacity,backgroundColor",
            simple: true,
          })
        : null;

    row.replaceChildren();

    if (!list.head) {
      const hint = document.createElement("p");
      hint.className = "empty-hint";
      hint.dataset.flipId = "empty-hint";
      hint.textContent = "List is empty — insert a value to begin.";
      row.append(hint);
    } else {
      const headBadge = document.createElement("div");
      headBadge.className = "head-badge";
      headBadge.dataset.flipId = "ptr-head";
      headBadge.textContent = "head";
      row.append(headBadge);
      let cur = list.head;
      let i = 0;
      let prevKey = "HEAD";
      while (cur) {
        appendLink(row, prevKey, cur.id);
        appendNodeCard(row, cur, i, highlightIndex);
        prevKey = cur.id;
        cur = cur.next;
        i++;
      }
      appendLink(row, prevKey, "NIL");
      const nil = document.createElement("div");
      nil.className = "null-node";
      nil.dataset.flipId = "ptr-nil";
      nil.textContent = "null";
      row.append(nil);
    }

    if (state) {
      Flip.from(state, {
        duration: 0.58,
        ease: "power2.inOut",
        absolute: true,
        nested: true,
        fade: true,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0, scale: 0.86, y: 14 },
            { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: "power3.out", stagger: 0.035 },
          ),
        onLeave: (elements) =>
          gsap.to(elements, { opacity: 0, scale: 0.9, y: -8, duration: 0.3, ease: "power2.in", stagger: 0.02 }),
        onComplete: () => runHighlightPulse(row, highlightIndex),
      });
    } else {
      flipEnabled = true;
      runHighlightPulse(row, highlightIndex);
    }
  };

  return { renderList };
};

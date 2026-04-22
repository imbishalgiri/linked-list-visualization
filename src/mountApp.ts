import { OP_CONFIG, type OpId } from "./operations";
import { readValue, readIndex } from "./inputParse";
import { setStatus } from "./statusLine";
import { list } from "./listState";
import { createListView } from "./listView";
import { APP_MARKUP } from "./appMarkup";
import type { ListOpResult } from "./linkedList";

export const mountApp = () => {
  const app = document.querySelector<HTMLDivElement>("#app");
  if (!app) return;

  app.innerHTML = APP_MARKUP;

  const { renderList } = createListView(list);
  const statusEl = document.getElementById("status")!;
  const stepList = document.getElementById("op-step-list")!;
  const stepDetail = document.getElementById("op-step-detail")!;
  const detailTitle = document.getElementById("op-detail-title")!;
  const detailDesc = document.getElementById("op-detail-desc")!;
  const detailFields = document.getElementById("op-detail-fields")!;

  let selectedOp: OpId | null = null;
  let detailValInput: HTMLInputElement | null = null;
  let detailIdxInput: HTMLInputElement | null = null;

  const run = (fn: () => ListOpResult, highlightIndex: number | null = null) => {
    setStatus(statusEl, fn());
    renderList(highlightIndex);
  };

  const showListStep = (opts?: { resetStatus?: boolean }) => {
    const resetStatus = opts?.resetStatus !== false;
    selectedOp = null;
    detailValInput = null;
    detailIdxInput = null;
    detailFields.replaceChildren();
    stepList.hidden = false;
    stepDetail.hidden = true;
    if (resetStatus) {
      statusEl.className = "status muted";
      statusEl.textContent = "Choose an operation on the left.";
    }
  };

  const addField = (id: string, label: string, input: HTMLInputElement) => {
    const wrap = document.createElement("div");
    wrap.className = "field";
    const lab = document.createElement("label");
    lab.htmlFor = id;
    lab.textContent = label;
    input.id = id;
    wrap.append(lab, input);
    detailFields.append(wrap);
  };

  const showDetailStep = (op: OpId) => {
    selectedOp = op;
    const cfg = OP_CONFIG[op];
    stepList.hidden = true;
    stepDetail.hidden = false;
    detailTitle.textContent = cfg.title;
    detailDesc.textContent = cfg.description;
    detailValInput = null;
    detailIdxInput = null;
    detailFields.replaceChildren();

    if (cfg.value) {
      const inp = document.createElement("input");
      inp.type = "text";
      inp.autocomplete = "off";
      inp.placeholder = "e.g. 7 or A";
      addField("op-field-value", "Value", inp);
      detailValInput = inp;
    }
    if (cfg.index) {
      const inp = document.createElement("input");
      inp.type = "number";
      inp.min = "0";
      inp.step = "1";
      inp.placeholder = "0";
      addField("op-field-index", "Index (0-based)", inp);
      detailIdxInput = inp;
    }

    if (detailValInput) detailValInput.focus();
    else detailIdxInput?.focus();
    statusEl.className = "status muted";
    statusEl.textContent =
      cfg.value || cfg.index ? "Fill the fields on the left, then Run." : "No fields required. Press Run to confirm.";
  };

  const executeSelected = () => {
    if (!selectedOp) return;
    const op = selectedOp;
    const v = detailValInput ? readValue(detailValInput) : null;
    const idx = detailIdxInput ? readIndex(detailIdxInput) : null;
    const { value: needVal, index: needIdx } = OP_CONFIG[op];

    if (needVal && v === null) {
      setStatus(statusEl, { ok: false, message: "Enter a value." });
      return;
    }
    if (needIdx && idx === null) {
      setStatus(statusEl, { ok: false, message: "Enter an index." });
      return;
    }

    switch (op) {
      case "insertHead":
        run(() => list.insertHead(v!));
        break;
      case "insertTail":
        run(() => list.insertTail(v!));
        break;
      case "insertAt":
        run(() => list.insertAt(idx!, v!));
        break;
      case "deleteHead":
        run(() => list.deleteHead());
        break;
      case "deleteTail":
        run(() => list.deleteTail());
        break;
      case "deleteAt":
        run(() => list.deleteAt(idx!));
        break;
      case "deleteValue":
        run(() => list.deleteValue(v!));
        break;
      case "search": {
        const i = list.indexOf(v!);
        if (i === -1) {
          setStatus(statusEl, { ok: false, message: `Value ${v} not found.` });
          renderList(null);
        } else {
          setStatus(statusEl, { ok: true, message: `Found ${v} at index ${i} (0-based).` });
          renderList(i);
        }
        break;
      }
      case "clear":
        run(() => list.clear());
        break;
    }
    showListStep({ resetStatus: false });
  };

  app.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    if (t.dataset.back !== undefined) {
      showListStep();
      return;
    }
    const pick = t.dataset.pick as OpId | undefined;
    if (pick && pick in OP_CONFIG) {
      showDetailStep(pick);
      return;
    }
    if (t.dataset.exec !== undefined) executeSelected();
  });

  renderList(null);
  showListStep();
};

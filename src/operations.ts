export type OpId =
  | "insertHead"
  | "insertTail"
  | "insertAt"
  | "deleteHead"
  | "deleteTail"
  | "deleteAt"
  | "deleteValue"
  | "search"
  | "clear";

export type OpFields = { title: string; description: string; value: boolean; index: boolean };

export const OP_CONFIG: Record<OpId, OpFields> = {
  insertHead: { title: "Insert at head", description: "Add a new node before the current first node.", value: true, index: false },
  insertTail: { title: "Insert at tail", description: "Append a new node after the last node.", value: true, index: false },
  insertAt: { title: "Insert at index", description: "Insert at a zero-based position. Index 0 is the head.", value: true, index: true },
  deleteHead: { title: "Delete head", description: "Remove the first node.", value: false, index: false },
  deleteTail: { title: "Delete tail", description: "Remove the last node.", value: false, index: false },
  deleteAt: { title: "Delete at index", description: "Remove the node at a zero-based index.", value: false, index: true },
  deleteValue: { title: "Delete by value", description: "Remove the first node whose value matches.", value: true, index: false },
  search: { title: "Search", description: "Find the first index of a value and highlight that node.", value: true, index: false },
  clear: { title: "Clear list", description: "Remove every node.", value: false, index: false },
};

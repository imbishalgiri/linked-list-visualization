export class ListNode<T = string> {
  readonly id: string = crypto.randomUUID();

  constructor(
    public value: T,
    public next: ListNode<T> | null = null,
  ) {}
}

export type ListOpResult =
  | { ok: true; message?: string }
  | { ok: false; message: string };

export class LinkedList<T = string> {
  head: ListNode<T> | null = null;

  isEmpty = (): boolean => this.head === null;

  toArray = (): T[] => {
    const out: T[] = [];
    let cur = this.head;
    while (cur) {
      out.push(cur.value);
      cur = cur.next;
    }
    return out;
  };

  indexOf = (value: T): number => {
    let i = 0;
    let cur = this.head;
    while (cur) {
      if (cur.value === value) return i;
      cur = cur.next;
      i++;
    }
    return -1;
  };

  insertHead = (value: T): ListOpResult => {
    this.head = new ListNode(value, this.head);
    return { ok: true, message: `Inserted ${String(value)} at head.` };
  };

  insertTail = (value: T): ListOpResult => {
    const node = new ListNode(value);
    if (!this.head) {
      this.head = node;
      return { ok: true, message: `Inserted ${String(value)} as first node (tail).` };
    }
    let cur = this.head;
    while (cur.next) cur = cur.next;
    cur.next = node;
    return { ok: true, message: `Inserted ${String(value)} at tail.` };
  };

  insertAt = (index: number, value: T): ListOpResult => {
    if (!Number.isInteger(index) || index < 0) {
      return { ok: false, message: "Index must be a non-negative integer." };
    }
    if (index === 0) return this.insertHead(value);
    let prev = this.head;
    let i = 0;
    while (prev && i < index - 1) {
      prev = prev.next;
      i++;
    }
    if (!prev) {
      return {
        ok: false,
        message: `Index ${index} is out of range for insert (list length is ${i}).`,
      };
    }
    const node = new ListNode(value, prev.next);
    prev.next = node;
    return { ok: true, message: `Inserted ${String(value)} at index ${index}.` };
  };

  deleteHead = (): ListOpResult => {
    if (!this.head) return { ok: false, message: "Cannot delete from an empty list." };
    const v = this.head.value;
    this.head = this.head.next;
    return { ok: true, message: `Removed head (${String(v)}).` };
  };

  deleteTail = (): ListOpResult => {
    if (!this.head) return { ok: false, message: "Cannot delete from an empty list." };
    if (!this.head.next) {
      const v = this.head.value;
      this.head = null;
      return { ok: true, message: `Removed only node (${String(v)}).` };
    }
    let prev = this.head;
    while (prev.next && prev.next.next) prev = prev.next;
    const v = prev.next!.value;
    prev.next = null;
    return { ok: true, message: `Removed tail (${String(v)}).` };
  };

  deleteAt = (index: number): ListOpResult => {
    if (!Number.isInteger(index) || index < 0) {
      return { ok: false, message: "Index must be a non-negative integer." };
    }
    if (!this.head) return { ok: false, message: "Cannot delete from an empty list." };
    if (index === 0) return this.deleteHead();
    let prev = this.head;
    let i = 0;
    while (prev.next && i < index - 1) {
      prev = prev.next;
      i++;
    }
    if (!prev.next) {
      return { ok: false, message: `Index ${index} is out of range.` };
    }
    const v = prev.next.value;
    prev.next = prev.next.next;
    return { ok: true, message: `Removed node at index ${index} (${String(v)}).` };
  };

  deleteValue = (value: T): ListOpResult => {
    if (!this.head) return { ok: false, message: "Cannot delete from an empty list." };
    if (this.head.value === value) return this.deleteHead();
    let prev = this.head;
    while (prev.next && prev.next.value !== value) prev = prev.next;
    if (!prev.next) {
      return { ok: false, message: `Value ${String(value)} not found.` };
    }
    prev.next = prev.next.next;
    return { ok: true, message: `Removed first occurrence of ${String(value)}.` };
  };

  clear = (): ListOpResult => {
    this.head = null;
    return { ok: true, message: "Cleared the list." };
  };
}

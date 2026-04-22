export const APP_MARKUP = `
<header class="app-header">
  <h1>Singly linked list</h1>
  <p>Each box is a node storing a value and a pointer to the next node. The <strong>head</strong> pointer refers to the first node; the last node points to <code>null</code>.</p>
</header>
<div class="main-layout">
  <aside class="ops-column" aria-label="Operations">
    <div class="ops-column-inner">
      <div id="op-step-list">
        <h2>Operations</h2>
        <div class="op-list" role="list">
          <button type="button" data-pick="insertHead">Insert at head</button>
          <button type="button" data-pick="insertTail">Insert at tail</button>
          <button type="button" data-pick="insertAt">Insert at index</button>
          <button type="button" data-pick="deleteHead">Delete head</button>
          <button type="button" data-pick="deleteTail">Delete tail</button>
          <button type="button" data-pick="deleteAt">Delete at index</button>
          <button type="button" data-pick="deleteValue">Delete by value</button>
          <button type="button" data-pick="search">Search</button>
          <button type="button" class="danger-pick" data-pick="clear">Clear list</button>
        </div>
      </div>
      <div id="op-step-detail" class="op-detail" hidden>
        <p class="back-row"><button type="button" class="back-btn" data-back>← All operations</button></p>
        <h3 id="op-detail-title" class="op-detail-title"></h3>
        <p id="op-detail-desc" class="op-detail-desc"></p>
        <div id="op-detail-fields"></div>
        <div class="detail-actions">
          <button type="button" class="btn-solid" data-exec>Run</button>
          <button type="button" class="btn-ghost" data-back>Cancel</button>
        </div>
      </div>
    </div>
  </aside>
  <main class="viz-column" aria-label="List visualization">
    <div id="status" class="status muted" role="status">Choose an operation on the left.</div>
    <section class="viz-wrap">
      <div class="viz-head"><h2>List</h2></div>
      <div class="viz-canvas"><div id="list-row" class="list-row"></div></div>
      <div class="legend">
        <span><span class="dot head"></span> head</span>
        <span><span class="dot match"></span> search match</span>
      </div>
    </section>
  </main>
</div>`;

/* ReachFox Interactive Tag-Annotation System
 * Lets the product owner click any element/section to attach categorized change tags,
 * highlight pins on the live UI, jump across views, and export/copy Markdown or JSON.
 */
(() => {
  const schema = "reachfox-v2-light-annotations/1";
  const maxLength = 1600;
  const maxNotes = 500;
  const controlSelector = "button,a[href],input:not([type=hidden]),select,textarea,summary";
  const TAG_TYPES = ["流程逻辑", "视觉减法", "文案精简", "交互细节", "功能补充"];

  function make(tag, text = "", className = "") {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    return el;
  }

  function button(text, action, className = "") {
    const el = make("button", text, "rfann-btn " + className);
    el.type = "button";
    el.addEventListener("click", action);
    return el;
  }

  function cleanNote(value) {
    if (!value || typeof value !== "object") return null;
    const { id, view, anchor, label, tag, text, created } = value;
    if (typeof id !== "string" || !/^[\w-]{1,100}$/.test(id)) return null;
    if (typeof view !== "string" || view.length > 160) return null;
    if (typeof anchor !== "string" || !/^[\w-]{1,160}$/.test(anchor)) return null;
    if (typeof label !== "string" || typeof text !== "string" || !text.trim()) return null;
    const date = new Date(typeof created === "string" ? created : 0);
    return {
      id,
      view,
      anchor,
      label: label.slice(0, 120),
      tag: TAG_TYPES.includes(tag) ? tag : "交互细节",
      text: text.trim().slice(0, maxLength),
      created: Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString()
    };
  }

  function parseNotes(value) {
    if (!value || !Array.isArray(value.notes)) {
      throw new Error("请选择由此原型导出的批注 JSON 文件。");
    }
    const unique = new Map();
    for (const entry of value.notes.slice(0, maxNotes)) {
      const note = cleanNote(entry);
      if (note && !unique.has(note.id)) unique.set(note.id, note);
    }
    return [...unique.values()];
  }

  function download(name, type, content) {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function compact(text) {
    return String(text || "").trim().replace(/\s+/g, " ").slice(0, 80);
  }

  function ownText(element) {
    const content = element.cloneNode(true);
    content.querySelectorAll("input,select,textarea,svg,[aria-hidden=true]").forEach(c => c.remove());
    return compact(content.textContent);
  }

  function controlLabel(element) {
    return compact(element.getAttribute("aria-label") || "")
      || (element.labels?.[0] && ownText(element.labels[0]))
      || ownText(element)
      || compact(element.getAttribute("title") || element.getAttribute("placeholder") || "")
      || "页面控件";
  }

  function keyPart(value) {
    if (/^[a-zA-Z0-9_-]{1,75}$/.test(value)) return value;
    let hash = 2166136261;
    for (const char of String(value)) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
    return (hash >>> 0).toString(36);
  }

  function registerControls(root) {
    const claimed = new Set([...root.querySelectorAll("[data-annotate]")].map(el => el.dataset.annotate));
    for (const el of root.querySelectorAll(controlSelector)) {
      if (el.closest("#annotation-toolbar") || el.closest(".rfann-panel")) continue;
      el.dataset.rfannControl = "";
      if (el.hasAttribute("data-annotate")) continue;
      const isField = el.matches("input,select,textarea");
      const label = controlLabel(el);
      const parent = el.parentElement?.closest("[data-annotate]:not([data-rfann-control])");
      const scope = parent?.dataset.annotate || "page";
      const key = el.id || el.name || el.dataset.action || el.dataset.view || el.dataset.tab || label;
      const prefix = isField ? "field-" : "ctrl-";
      const base = prefix + keyPart(scope) + "-" + keyPart(key);
      let anchor = base;
      for (let count = 2; claimed.has(anchor); count++) anchor = base + "-" + count;
      claimed.add(anchor);
      el.dataset.annotate = anchor;
      el.dataset.annotateLabel = label;
    }
  }

  window.initRFAnnotations = function initRFAnnotations({
    getView,
    openView,
    getViewLabel = v => v,
    getToolbar,
    root,
    storageKey = "reachfox-v2-light-annotations-v1"
  }) {
    let notes = [];
    let storageAvailable = true;
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) notes = parseNotes(JSON.parse(stored));
    } catch {
      storageAvailable = false;
    }

    let picking = false;
    let highlight = null;
    let marked = null;
    let pendingJump = null;
    let frame = 0;
    let jumpFrame = 0;

    const toast = make("div", "", "rfann-toast");
    toast.setAttribute("role", "status");
    toast.hidden = true;
    let toastTimer;
    function notify(text) {
      clearTimeout(toastTimer);
      (dialog.open ? dialog : document.body).append(toast);
      toast.hidden = false;
      toast.textContent = text;
      toastTimer = setTimeout(() => { toast.hidden = true; }, 3000);
    }

    const markers = make("div", "", "rfann-markers");
    const pins = new Map();
    markers.setAttribute("aria-label", "当前页面修改标签");

    const dialog = make("dialog", "", "rfann-panel");
    dialog.setAttribute("aria-labelledby", "rfann-title");
    const heading = make("h2");
    heading.id = "rfann-title";
    const header = make("div", "", "rfann-panel-head");
    const close = button("关闭", () => dialog.close(), "rfann-subtle");
    header.append(heading, close);
    const body = make("div", "", "rfann-panel-body");
    dialog.append(header, body);
    document.body.append(markers, toast, dialog);

    const pickButton = button("打标签批注", () => setPicking(!picking));
    pickButton.setAttribute("aria-pressed", "false");
    const listButton = button("批注 (0)", () => list());
    const helper = make("span", "点击页面任意位置打标", "rfann-instruction");
    helper.hidden = true;

    function mountToolbar() {
      const slot = getToolbar();
      if (!slot) return;
      if (!slot.contains(pickButton)) {
        slot.classList.add("rfann-toolbar");
        slot.replaceChildren(pickButton, listButton, helper);
      }
    }

    const isLocalHttp = /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(window.location.origin);

    function syncToDisk() {
      if (!isLocalHttp) return;
      fetch("/api/annotations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ schema, notes })
      }).catch(() => {});
    }

    function save() {
      try {
        localStorage.setItem(storageKey, JSON.stringify({ schema, notes }));
        storageAvailable = true;
      } catch {
        storageAvailable = false;
      }
      syncToDisk();
      refresh();
    }

    if (isLocalHttp) {
      fetch("/api/annotations").then(r => r.ok ? r.json() : null).then(remote => {
        const remoteNotes = remote && Array.isArray(remote.notes) ? parseNotes(remote) : [];
        if (notes.length) {
          const map = new Map(remoteNotes.map(n => [n.id, n]));
          notes.forEach(n => map.set(n.id, n));
          const merged = [...map.values()];
          if (merged.length !== notes.length) {
            notes = merged;
            try { localStorage.setItem(storageKey, JSON.stringify({ schema, notes })); } catch {}
            refresh();
          }
          syncToDisk();
        } else if (remoteNotes.length) {
          notes = remoteNotes;
          try { localStorage.setItem(storageKey, JSON.stringify({ schema, notes })); } catch {}
          refresh();
        }
      }).catch(() => {});
    }

    function anchors() {
      return [...root.querySelectorAll("[data-annotate]")];
    }

    function labelFor(el) {
      return el.dataset.annotateLabel || (el.matches(controlSelector) && controlLabel(el)) || el.dataset.annotate || "页面区域";
    }

    function fromElement(el) {
      return { view: String(getView()), anchor: el.dataset.annotate, label: labelFor(el) };
    }

    function findAnchor(id) {
      return anchors().find(el => el.dataset.annotate === id && el.getClientRects().length);
    }

    function paintMarkers() {
      frame = 0;
      const view = String(getView());
      const grouped = new Map();
      notes.forEach((note, idx) => {
        if (note.view !== view) return;
        const anchor = findAnchor(note.anchor);
        if (!anchor) return;
        if (!grouped.has(anchor)) grouped.set(anchor, { note, number: idx + 1, count: 0 });
        grouped.get(anchor).count++;
      });

      const visible = new Set();
      for (const [anchor, { note, number, count }] of grouped) {
        const rect = anchor.getBoundingClientRect();
        if (rect.top < 0 || rect.top > window.innerHeight - 20 || rect.right < 20 || rect.left > window.innerWidth) continue;
        visible.add(note.id);
        let pin = pins.get(note.id);
        if (!pin) {
          pin = button("", () => list(note.id), "rfann-pin");
          pins.set(note.id, pin);
          markers.append(pin);
        }
        pin.textContent = count > 1 ? `${number}+` : String(number);
        pin.style.top = Math.round(rect.top - 6) + "px";
        pin.style.left = Math.round(Math.min(window.innerWidth - 28, rect.right - 12)) + "px";
        pin.setAttribute("aria-label", `查看 ${note.label} 的修改标签`);
      }
      for (const [id, pin] of pins) {
        if (visible.has(id)) continue;
        pin.remove();
        pins.delete(id);
      }
    }

    function scheduleMarkers() {
      if (!frame) frame = requestAnimationFrame(paintMarkers);
    }

    function clearHighlight() {
      highlight?.classList.remove("rfann-target");
      highlight = null;
    }

    function setPicking(active) {
      picking = active;
      root.classList.toggle("rfann-selecting", picking);
      markers.hidden = picking;
      pickButton.textContent = picking ? "退出打标" : "打标签批注";
      pickButton.setAttribute("aria-pressed", String(picking));
      helper.hidden = !picking;
      if (!picking) clearHighlight();
    }

    function focusPending() {
      if (!pendingJump || pendingJump.view !== String(getView())) return false;
      const target = findAnchor(pendingJump.anchor);
      if (!target) return false;
      pendingJump = null;
      marked?.classList.remove("rfann-located");
      marked = target;
      target.classList.add("rfann-located");
      target.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" });
      setTimeout(() => {
        target.classList.remove("rfann-located");
        if (marked === target) marked = null;
      }, 2200);
      return true;
    }

    function refresh() {
      mountToolbar();
      registerControls(root);
      listButton.textContent = `批注 (${notes.length})`;
      if (highlight && !highlight.isConnected) highlight = null;
      if (pendingJump && !jumpFrame) {
        jumpFrame = requestAnimationFrame(() => { jumpFrame = 0; focusPending(); });
      }
      if (notes.length) scheduleMarkers();
      else {
        markers.replaceChildren();
        pins.clear();
      }
    }

    function show(title) {
      heading.textContent = title;
      body.replaceChildren();
      if (!dialog.open) dialog.showModal();
    }

    function buildMarkdown() {
      const lines = ["# ReachFox 优化版 · 打标修改意见", ""];
      notes.forEach((n, i) => {
        lines.push(
          `## ${i + 1}. [${n.tag}] ${n.label}`,
          `- 页面：${getViewLabel(n.view)}`,
          `- 位置：\`${n.anchor}\``,
          `- 修改意见：${n.text.replace(/\r?\n/g, " ")}`,
          ""
        );
      });
      return lines.join("\n");
    }

    function compose(target, editId) {
      setPicking(false);
      const previous = notes.find(n => n.id === editId);
      let chosenTag = previous?.tag || "交互细节";
      show(previous ? "编辑修改标签" : "添加修改标签");

      const ctx = make("p", `${getViewLabel(target.view)} · ${target.label}`, "rfann-context");
      const form = make("form", "", "rfann-form");

      const tagLbl = make("label", "问题分类标签");
      const chips = make("div", "", "rfann-tag-chips");
      TAG_TYPES.forEach(t => {
        const chip = make("button", t, "rfann-tag-chip" + (t === chosenTag ? " active" : ""));
        chip.type = "button";
        chip.addEventListener("click", () => {
          chosenTag = t;
          chips.querySelectorAll(".rfann-tag-chip").forEach(c => c.classList.toggle("active", c === chip));
        });
        chips.append(chip);
      });

      const lbl = make("label", "怎么改更合适？");
      lbl.htmlFor = "rfann-text";
      const input = make("textarea");
      input.id = "rfann-text";
      input.rows = 4;
      input.required = true;
      input.maxLength = maxLength;
      input.placeholder = "例如：这里字太多，保留标题和主按钮就行。";
      input.value = previous?.text || "";

      const actions = make("div", "", "rfann-actions");
      const cancel = button("取消", () => previous ? list() : dialog.close(), "rfann-subtle");
      const submit = make("button", "保存标签", "rfann-btn rfann-primary");
      submit.type = "submit";
      actions.append(cancel, submit);
      form.append(tagLbl, chips, lbl, input, actions);
      body.append(ctx, form);
      input.focus();

      form.addEventListener("submit", ev => {
        ev.preventDefault();
        const text = input.value.trim();
        if (!text) { input.focus(); return; }
        if (previous) {
          previous.tag = chosenTag;
          previous.text = text;
        } else if (notes.length < maxNotes) {
          const id = (window.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2));
          notes.push({ ...target, id, tag: chosenTag, text, created: new Date().toISOString() });
        }
        save();
        dialog.close();
        notify("修改标签已保存");
      });
    }

    function jump(note) {
      setPicking(false);
      dialog.close();
      pendingJump = note;
      if (String(getView()) !== note.view || !findAnchor(note.anchor)) {
        openView(note.view, note.anchor);
      }
      refresh();
    }

    function list(activeId) {
      setPicking(false);
      show(`修改标签 (${notes.length})`);
      const hint = make("p", "批注自动保存在当前浏览器。导出或复制 Markdown 后直接发给我，即可按条精准修改。", "rfann-context");
      const bar = make("div", "", "rfann-actions rfann-export");
      const copyBtn = button("复制全部意见", () => {
        navigator.clipboard?.writeText(buildMarkdown()).then(() => notify("已复制全部修改标签（Markdown）")).catch(() => notify("复制失败，请点导出 Markdown"));
      }, "rfann-primary");
      const mdBtn = button("导出 Markdown", () => download("ReachFox-修改标签.md", "text/markdown;charset=utf-8", buildMarkdown()));
      const jsonBtn = button("导出 JSON", () => download("ReachFox-修改标签.json", "application/json;charset=utf-8", JSON.stringify({ schema, notes }, null, 2)));
      copyBtn.disabled = mdBtn.disabled = jsonBtn.disabled = !notes.length;

      const file = make("input");
      file.type = "file";
      file.accept = ".json,application/json";
      file.hidden = true;
      file.addEventListener("change", async () => {
        const f = file.files?.[0];
        if (!f) return;
        try {
          const incoming = parseNotes(JSON.parse(await f.text()));
          const known = new Set(notes.map(n => n.id));
          const fresh = incoming.filter(n => !known.has(n.id));
          notes.push(...fresh);
          save();
          list();
          notify(`已导入 ${fresh.length} 条批注`);
        } catch (err) {
          notify(err.message || "无法读取 JSON 文件");
        }
      });

      bar.append(copyBtn, mdBtn, jsonBtn, button("导入 JSON", () => file.click()), file);
      body.append(hint, bar);

      if (!notes.length) {
        body.append(make("p", "还没有批注。点右上角「打标签批注」，再点击页面上任意按钮、表格行或卡片就能标记修改意见。", "rfann-empty"));
        return;
      }

      const ul = make("ol", "", "rfann-notes");
      let activeRow;
      notes.forEach((n, idx) => {
        const li = make("li");
        const h3 = make("h3");
        const badge = make("span", n.tag, "rfann-cat-badge");
        h3.append(badge, document.createTextNode(`${idx + 1} · ${n.label}`));
        const sub = make("p", getViewLabel(n.view), "rfann-context");
        const txt = make("p", n.text, "rfann-note-text");
        const ops = make("div", "", "rfann-actions");
        ops.append(
          button("定位", () => jump(n), "rfann-subtle"),
          button("编辑", () => compose(n, n.id), "rfann-subtle"),
          button("删除", () => {
            notes = notes.filter(x => x.id !== n.id);
            save();
            list();
            notify("已删除标签");
          }, "rfann-subtle rfann-danger")
        );
        li.append(h3, sub, txt, ops);
        if (n.id === activeId) activeRow = li;
        ul.append(li);
      });
      body.append(ul);
      activeRow?.scrollIntoView({ block: "nearest" });
    }

    function pickedElement(el) {
      if (el.closest?.("#annotation-toolbar") || el.closest?.(".rfann-panel")) return null;
      const anchor = el.closest?.("[data-annotate]");
      return anchor || null;
    }

    root.addEventListener("pointermove", e => {
      if (!picking) return;
      const target = pickedElement(e.target);
      if (target === highlight) return;
      clearHighlight();
      if (target) {
        highlight = target;
        target.classList.add("rfann-target");
      }
    });

    root.addEventListener("click", e => {
      if (!picking) return;
      const target = pickedElement(e.target);
      if (!target) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      compose(fromElement(target));
    }, true);

    document.addEventListener("keydown", e => {
      if (picking && e.key === "Escape" && !dialog.open) {
        setPicking(false);
      }
    });

    window.addEventListener("resize", scheduleMarkers);
    document.addEventListener("scroll", scheduleMarkers, { capture: true, passive: true });
    refresh();

    return { refresh, setPicking };
  };
})();

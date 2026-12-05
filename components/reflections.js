/* Shared reflection renderer. Only this data file needs updating for new reflections. */
(() => {
  const source = new URL("../data/reflections.json", document.currentScript.src);
  const mounts = [...document.querySelectorAll("[data-reflections]")];
  if (!mounts.length) return;
  const node = (tag, value, cls) => {
    const el = document.createElement(tag);
    if (value !== undefined) el.textContent = value;
    if (cls) el.className = cls;
    return el;
  };
  const fmt = s => s.replaceAll("-", ".");
  fetch(source, {cache:"no-cache"}).then(r => {
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.json();
  }).then(({topics, reflections}) => {
    const items = [...reflections].sort((a,b) => b.date.localeCompare(a.date));
    mounts.forEach(m => {
      const mode = m.dataset.reflections;
      const filter = m.querySelector("select[data-reflection-filter]");
      const list = m.querySelector("[data-reflection-list]");
      if (!list) return;
      const render = () => {
        const selection = filter ? filter.value : mode;
        const chosen = items.filter(r => selection === "all" || selection === "latest" || (selection === "general" ? r.topicIds.length === 0 : r.topicIds.includes(selection)));
        const visible = selection === "latest" ? chosen.filter(r => r.date === chosen[0]?.date) : chosen;
        const frag = document.createDocumentFragment();
        let lastDate = "";
        visible.forEach(r => {
          if (r.date !== lastDate) {
            frag.append(node("h3",fmt(r.date),"reflection-date"));
            lastDate = r.date;
          }
          const article = node("article",undefined,"reflection-item");
          const label = r.topicIds.length ? r.topicIds.map(t => topics[t] || t).join(" · ") : "通用创作灵感";
          article.append(node("span",label,"reflection-tag"), node("h4",r.title), node("p",r.text));
          frag.append(article);
        });
        if (!visible.length) frag.append(node("p","这片花园还没有记录。","reflection-empty"));
        list.replaceChildren(frag);
      };
      if (filter) {
        filter.replaceChildren(new Option("全部反思","all"),new Option("通用创作灵感","general"), ...Object.entries(topics).map(([id,label])=>new Option(label,id)));
        filter.value="all";
        filter.onchange=render;
      }
      render();
    });
  }).catch(() => {
    mounts.forEach(m => {
      const list=m.querySelector("[data-reflection-list]");
      if(list && !list.querySelector(".reflection-item")) list.textContent="暂时无法读取反思数据。请通过网站在线打开，或稍后刷新。";
    });
  });
})();

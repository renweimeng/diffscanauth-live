const root = document.documentElement;
const page = new URL(window.location.href);
const locale = page.searchParams.get("lang") === "zh" ? "zh" : "en";
const english = locale === "en";

root.lang = english ? "en" : "zh-CN";
document.title = english ? root.dataset.titleEn : root.dataset.titleZh;

const bar = document.createElement("nav");
bar.className = "demo-language-bar";
bar.setAttribute("aria-label", english ? "Project navigation" : "项目导航");
const back = document.createElement("a");
back.href = `https://renweimeng.com/${locale}/projects`;
back.className = "demo-language-back";
back.textContent = english ? "All projects" : "所有项目";
const languages = document.createElement("div");
languages.className = "demo-language-options";
for (const [value, label] of [["zh", "中文"], ["en", "English"]]) {
  const target = new URL(page);
  target.searchParams.set("lang", value);
  const link = document.createElement("a");
  link.href = target.pathname + target.search + target.hash;
  link.lang = value === "en" ? "en" : "zh-CN";
  link.textContent = label;
  if (value === locale) link.setAttribute("aria-current", "page");
  // Some demos change their current panel using the hash after we render the bar.
  window.addEventListener("hashchange", () => {
    target.hash = window.location.hash;
    link.href = target.pathname + target.search + target.hash;
  });
  languages.append(link);
}
bar.append(back, languages);
document.body.prepend(bar);

import(english ? root.dataset.entryEn : root.dataset.entryZh).catch((error) => {
  console.error(error);
  const message = document.createElement("p");
  message.className = "demo-language-error";
  message.textContent = english ? "Could not load this project. Please refresh to try again." : "项目未能加载，请刷新后重试。";
  document.getElementById("root").append(message);
});

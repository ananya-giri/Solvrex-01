try {
  var t = localStorage.getItem("solvrex-theme");
  if (t === "light" || t === "dark") {
    document.documentElement.dataset.theme = t;
  }
} catch {}

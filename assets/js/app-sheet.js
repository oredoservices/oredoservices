(() => {
  const sheet = document.getElementById("app-sheet");
  if (!sheet || typeof sheet.showModal !== "function") return;

  const storageKey = "oredo-app-sheet-dismissed";

  try {
    if (sessionStorage.getItem(storageKey)) return;
  } catch {}

  sheet.addEventListener("close", () => {
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch {}
  });

  sheet.addEventListener("click", (event) => {
    const clickedBackdrop = event.target === sheet;
    const clickedDismiss = event.target.closest("[data-sheet-close]");
    if (clickedBackdrop || clickedDismiss) sheet.close();
  });

  sheet.showModal();
})();

const copyButton = document.querySelector("#copy-hash");
const hash = document.querySelector("#file-hash");
const status = document.querySelector("#copy-status");

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(hash.textContent.trim());
      status.textContent = "Скопировано";
    } catch {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(hash);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      status.textContent = "Скопируй выделенный текст";
    }
  });
}

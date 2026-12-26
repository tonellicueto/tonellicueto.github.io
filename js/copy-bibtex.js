const bibtex = document.getElementById('bibtex');
const copyButton = document.getElementById('copy-bibtex');

if (bibtex && copyButton) {
  const label = copyButton.textContent;
  const status = copyButton.nextElementSibling;
  let reset;
  copyButton.parentElement.hidden = false;
  copyButton.addEventListener('click', async () => {
    clearTimeout(reset);
    status.textContent = '';
    try {
      // Remove the HTML indentation, keeping the indentation of the fields.
      await navigator.clipboard.writeText(bibtex.textContent.replace(/^    /gm, '').trim());
      copyButton.textContent = copyButton.dataset.copied;
      reset = setTimeout(() => { copyButton.textContent = label; }, 2500);
    } catch {
      copyButton.textContent = label;
      window.getSelection().selectAllChildren(bibtex);
      status.textContent = status.dataset.manual;
    }
  });
}

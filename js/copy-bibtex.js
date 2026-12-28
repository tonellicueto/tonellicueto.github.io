const bibtex = document.getElementById('bibtex');
const copyButton = document.getElementById('copy-bibtex');

if (bibtex && copyButton) {
  const label = copyButton.querySelector('span');
  const original = label.textContent;
  const status = copyButton.closest('.bibtex-box').querySelector('[role="status"]');
  let reset;

  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    clearTimeout(reset);
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(bibtex.textContent);
      status.classList.add('sr-only');
      status.textContent = label.textContent = copyButton.dataset.copied;
      reset = setTimeout(() => {
        label.textContent = original;
        status.textContent = '';
      }, 2500);
    } catch {
      label.textContent = original;
      window.getSelection().selectAllChildren(bibtex);
      status.classList.remove('sr-only');
      status.textContent = status.dataset.manual;
    }
  });
}

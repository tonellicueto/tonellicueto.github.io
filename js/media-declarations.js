const declarationsButton = document.getElementById('toggle-declarations');
const declarations = document.querySelectorAll('.media-declaration');

if (declarationsButton && declarations.length) {
  const showLabel = declarationsButton.textContent;
  declarationsButton.setAttribute('aria-controls', Array.from(declarations, quote => quote.id).join(' '));
  declarationsButton.hidden = false;
  declarationsButton.addEventListener('click', () => {
    const show = declarationsButton.getAttribute('aria-expanded') !== 'true';
    declarations.forEach(quote => { quote.hidden = !show; });
    declarationsButton.setAttribute('aria-expanded', String(show));
    declarationsButton.textContent = show ? declarationsButton.dataset.hide : showLabel;
  });
}

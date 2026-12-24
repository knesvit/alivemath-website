// Mobile menu: open and close the menu on small screens
// (the video page has no menu, so check the menu is there first)
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
  });

  // Close the menu after a link is clicked
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Footer year updates by itself every year
document.getElementById('year').textContent = new Date().getFullYear();

// No lonely last word: join the last two words of headings and text with a
// non-breaking space, so one word never sits alone on the last line
// (works in Safari, Chrome and every other browser)
document.querySelectorAll('main h1, main h2, main h3, main p, main li, main summary').forEach((el) => {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let last = null;
  while (walker.nextNode()) {
    if (walker.currentNode.nodeValue.trim()) last = walker.currentNode;
  }
  if (!last) return;
  const text = last.nodeValue.replace(/\s+$/, '');
  const i = text.lastIndexOf(' ');
  if (i > 0) last.nodeValue = text.slice(0, i) + '\u00A0' + text.slice(i + 1) + last.nodeValue.slice(text.length);
});

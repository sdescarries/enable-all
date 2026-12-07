(() => {
  // Clicking the extension icon again turns the watcher off
  if (window.__enableObserver) {
    window.__enableObserver.disconnect();
    delete window.__enableObserver;
    return;
  }

  const enable = el => {
    if (el.hasAttribute('disabled')) el.removeAttribute('disabled');
  };

  const sweep = root => {
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    enable(root);
    root.querySelectorAll('[disabled]').forEach(enable);
  };

  // Handle what's already on the page
  sweep(document.documentElement);

  // Handle everything that changes afterwards
  const observer = new MutationObserver(mutations => {
    for (const m of mutations) {
      if (m.type === 'attributes') enable(m.target);
      else m.addedNodes.forEach(sweep);
    }
  });

  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['disabled']
  });

  window.__enableObserver = observer;
})();
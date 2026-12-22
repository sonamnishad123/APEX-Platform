(function () {
  const tabs = Array.from(document.querySelectorAll('.nav-tab[data-target]'));
  const sections = Array.from(document.querySelectorAll('.module-section[id]'));

  if (!tabs.length || !sections.length) return;

  function setActiveTab(targetSelector, updateHash = true) {
    const targetId = targetSelector.startsWith('#')
      ? targetSelector.slice(1)
      : targetSelector;

    const hasTargetSection = sections.some((sec) => sec.id === targetId);
    if (!hasTargetSection) return;

    tabs.forEach((tab) => {
      const isMatch = tab.getAttribute('data-target') === `#${targetId}`;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    sections.forEach((section) => {
      const isMatch = section.id === targetId;
      section.hidden = !isMatch;
    });

    if (updateHash) {
      history.replaceState(null, '', `#${targetId}`);
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-target');
      if (target) setActiveTab(target);
    });
  });

  const initialHash = window.location.hash;
  const activeTab = tabs.find((tab) => tab.classList.contains('active'));
  const initialTarget =
    (initialHash && sections.some((s) => `#${s.id}` === initialHash) && initialHash) ||
    (activeTab && activeTab.getAttribute('data-target')) ||
    `#${sections[0].id}`;

  setActiveTab(initialTarget, false);

  window.addEventListener('hashchange', () => {
    if (window.location.hash) {
      setActiveTab(window.location.hash, false);
    }
  });
})();
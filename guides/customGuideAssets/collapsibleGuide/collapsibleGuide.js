// This customization is designed to let the guide container "collapse" and move down below the fold and out of the way.
// It works best with content-heavy guides that the user can reference when they need to and collapse when they want to access the application UI behind the guide.
// The collapsed state is saved in sessionStorage so that when users navigate between pages, the guide will stay collapsed or expanded.

(function (step, guide) {
  var offset = '175px' // ***EDIT THIS VALUE BASED ON HOW FAR DOWN THE GUIDE NEEDS TO MOVE***

  // This guide's own elements. step.guideElement works for overlay and embedded guides; the
  // fallback matches any container ID that starts with pendo-guide-container.
  var guideRoot = (step && step.guideElement && step.guideElement[0]) || document.querySelector('[id^="pendo-guide-container"]');
  var guideContainer = guideRoot && (guideRoot.matches('[id^="pendo-guide-container"]') ? guideRoot : guideRoot.querySelector('[id^="pendo-guide-container"]'));
  if (!guideContainer) return;

  // The guide's outer wrapper (pendo-g-<guide id>), which can cover the page around the guide.
  // With the ID-prefix fallback, look for it above the container; if there isn't one, skip it.
  var guideWrapper = guideRoot !== guideContainer ? guideRoot : guideContainer.closest('[id^="pendo-g-"]');

  // Saved per guide, so collapsing one guide doesn't collapse others that use this snippet
  var storageKey = 'pendoCollapseStatus' + (guide && guide.id ? '_' + guide.id : '');

  // Add the button once, even if this code runs again for the same guide
  var collapseButton = guideContainer.querySelector('.pendo-expand-collapse-button');
  if (!collapseButton) {
    collapseButton = document.createElement('div');
    collapseButton.className = 'pendo-expand-collapse-button';
    collapseButton.innerHTML = '<span class="pendo-expand-collapse-arrow"></span>';
    guideContainer.appendChild(collapseButton);
  }

  function setCollapsed(collapsed) {
    guideContainer.style.top = collapsed ? offset : '0px';
    guideContainer.classList.toggle('collapse', collapsed);
    // While collapsed, the space the guide moved out of shouldn't block clicks on the page
    if (guideWrapper) guideWrapper.classList.toggle('pendo-guide-collapsed', collapsed);
  }

  // Check sessionStorage for initial collapse state
  setCollapsed(sessionStorage.getItem(storageKey) === 'collapse');

  // Toggle collapse/expand state on button click. Assigning onclick (rather than adding a
  // listener) keeps a single handler even if this code runs again for the same button.
  collapseButton.onclick = function () {
    var collapse = sessionStorage.getItem(storageKey) !== 'collapse';
    sessionStorage.setItem(storageKey, collapse ? 'collapse' : 'expand');
    setCollapsed(collapse);
  };
})(step, guide);

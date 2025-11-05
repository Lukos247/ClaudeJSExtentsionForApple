// Apple App Store Text Copy Enabler
// This script removes restrictions on text selection and copying

(function() {
  'use strict';

  console.log('Apple App Store Text Copy Enabler: Activated');

  // Function to enable text selection on an element
  function enableTextSelection(element) {
    if (!element || !element.style) return;

    element.style.setProperty('-webkit-user-select', 'text', 'important');
    element.style.setProperty('-moz-user-select', 'text', 'important');
    element.style.setProperty('-ms-user-select', 'text', 'important');
    element.style.setProperty('user-select', 'text', 'important');
    element.style.setProperty('-webkit-touch-callout', 'default', 'important');
    element.style.setProperty('cursor', 'text', 'important');
  }

  // Function to remove event listeners that prevent text selection
  function removeSelectionBlockers(element) {
    if (!element) return;

    const events = [
      'selectstart',
      'mousedown',
      'mouseup',
      'mousemove',
      'contextmenu',
      'copy',
      'cut',
      'paste',
      'dragstart'
    ];

    events.forEach(eventName => {
      // Clone the element to remove all event listeners
      const clone = element.cloneNode(false);

      // Prevent default and stop propagation for blocking events
      element.addEventListener(eventName, (e) => {
        e.stopPropagation();
      }, true);
    });
  }

  // Override document-level event blockers
  function enableDocumentSelection() {
    const events = ['selectstart', 'contextmenu', 'copy', 'mousedown'];

    events.forEach(eventName => {
      document.addEventListener(eventName, (e) => {
        e.stopPropagation();
      }, true);
    });

    // Allow selection
    document.onselectstart = null;
    document.oncopy = null;
    document.onpaste = null;
    document.oncut = null;
    document.onmousedown = null;
    document.onmouseup = null;
    document.oncontextmenu = null;
  }

  // Process all elements on the page
  function processAllElements() {
    // Enable text selection on body first
    enableTextSelection(document.body);

    // Process all elements
    const allElements = document.querySelectorAll('*');
    allElements.forEach(element => {
      enableTextSelection(element);

      // Remove inline styles that prevent selection
      if (element.style.userSelect === 'none') {
        element.style.userSelect = 'text';
      }
      if (element.style.webkitUserSelect === 'none') {
        element.style.webkitUserSelect = 'text';
      }
    });

    // Special handling for Svelte elements (mentioned by user)
    const svelteElements = document.querySelectorAll('[class*="svelte"]');
    svelteElements.forEach(element => {
      enableTextSelection(element);
    });
  }

  // Inject a style tag to ensure CSS is applied
  function injectStyles() {
    const styleId = 'apple-store-text-enabler-styles';

    if (document.getElementById(styleId)) return;

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      * {
        -webkit-user-select: text !important;
        -moz-user-select: text !important;
        -ms-user-select: text !important;
        user-select: text !important;
        -webkit-touch-callout: default !important;
      }
    `;

    (document.head || document.documentElement).appendChild(style);
  }

  // Initialize the enabler
  function init() {
    // Inject styles immediately
    injectStyles();

    // Enable document-level selection
    enableDocumentSelection();

    // Process existing elements
    processAllElements();

    // Watch for new elements being added to the page
    const observer = new MutationObserver((mutations) => {
      mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1) { // Element node
            enableTextSelection(node);

            // Process all children of the new node
            const children = node.querySelectorAll('*');
            children.forEach(child => {
              enableTextSelection(child);
            });
          }
        });
      });
    });

    // Start observing
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });

    console.log('Apple App Store Text Copy Enabler: Initialized successfully');
  }

  // Run initialization
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Also run on complete load to catch any late-loading elements
  window.addEventListener('load', () => {
    processAllElements();
    console.log('Apple App Store Text Copy Enabler: Reprocessed after page load');
  });

  // Run periodically to catch dynamically loaded content
  setInterval(() => {
    processAllElements();
  }, 1000);

})();

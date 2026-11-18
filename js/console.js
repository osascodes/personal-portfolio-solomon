/**
 * Developer Console Interactive Logic
 * Allows visitors to switch tabs, inspect code, and view live architecture specs.
 */

export function initDeveloperConsole() {
  const tabs = document.querySelectorAll('.console-tab');
  const panes = document.querySelectorAll('.code-pane');

  if (!tabs.length || !panes.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetPaneId = tab.getAttribute('data-tab');

      // Update active tab state
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Switch active pane
      panes.forEach(pane => {
        if (pane.id === targetPaneId) {
          pane.classList.add('active');
        } else {
          pane.classList.remove('active');
        }
      });
    });
  });
}

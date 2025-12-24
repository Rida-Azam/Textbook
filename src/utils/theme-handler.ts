/**
 * Utility functions to handle theme changes for ChatKit widget
 */

/**
 * Apply theme changes to ChatKit widget when Docusaurus theme changes
 */
export function setupThemeHandler(): () => void {
  // Listen for theme changes
  const themeObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
        const newTheme = document.documentElement.getAttribute('data-theme');
        if (newTheme) {
          updateChatKitTheme(newTheme);
        }
      }
    });
  });

  // Start observing theme changes
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  // Return clean up function
  return () => {
    themeObserver.disconnect();
  };
}

/**
 * Update ChatKit widget theme based on current Docusaurus theme
 * @param theme - The current theme ('light' or 'dark')
 */
function updateChatKitTheme(theme: string): void {
  // The ChatKit widget should automatically adapt to CSS variable changes
  // This function can be expanded if direct widget API calls are needed
  console.log(`Theme changed to: ${theme}`);

  // Update any custom styles if needed
  if (theme === 'dark') {
    document.documentElement.style.setProperty('--chatkit-current-theme', 'dark');
  } else {
    document.documentElement.style.setProperty('--chatkit-current-theme', 'light');
  }
}
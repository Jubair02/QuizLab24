export const registerServiceWorker = () => {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js') 
        .then((registration) => console.log('✅ ServiceWorker registered: ', registration.scope))
        .catch((error) => console.error('❌ ServiceWorker failed:', error));
    });
  } else {
    console.warn('🚫 Browser does not support Service Workers.');
  }
};
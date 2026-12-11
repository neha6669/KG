// Telegram join click tracking.
// This sends the standard Subscribe event before opening the Telegram link.
document.addEventListener('DOMContentLoaded', function () {
  const joinButton = document.getElementById('telegramJoin');
  if (!joinButton) return;

  joinButton.addEventListener('click', function () {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Subscribe');
    }
  });
});

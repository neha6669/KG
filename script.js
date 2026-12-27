document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll("a.telegram-button").forEach((button) => {
    button.addEventListener("click", () => {
      if (typeof window.fbq === "function") {
        // This records a Subscribe CTA click; it cannot confirm a completed Telegram join.
        window.fbq("track", "Subscribe");
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {

  const telegramButtons = document.querySelectorAll(".track-contact");

  telegramButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      if (typeof window.fbq === "function") {

        fbq("track", "Subscribe", {
          content_name: "Global Book Publication Telegram",
          content_category: "Telegram Channel"
        });

      }

    });

  });

});

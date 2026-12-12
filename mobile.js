(function () {
  const selectElem = document.getElementById("pote-select");
  const previewElem = document.getElementById("message-preview");
  const btnSend = document.getElementById("btn-whatsapp-send");
  const btnCopy = document.getElementById("btn-copy-msg");
  const copyText = document.getElementById("copy-btn-text");

  if (selectElem && previewElem && btnSend) {
    function updateSimulator() {
      const val = selectElem.value;
      const msg =
        `Olá Stela! Gostaria de fazer o pedido do ${val}. Poderia me informar ` +
        "o valor do frete e o prazo de envio?";

      previewElem.textContent = `"${msg}"`;
      btnSend.href =
        `https://wa.me/5513997204589?text=${encodeURIComponent(msg)}`;
    }

    selectElem.addEventListener("change", updateSimulator);

    if (btnCopy) {
      btnCopy.addEventListener("click", () => {
        const val = selectElem.value;
        const msg =
          `Olá Stela! Gostaria de fazer o pedido do ${val}. Poderia me informar ` +
          "o valor do frete e o prazo de envio?";

        navigator.clipboard
          .writeText(msg)
          .then(() => {
            if (copyText) {
              copyText.textContent = "Mensagem copiada!";
              setTimeout(() => {
                copyText.textContent = "Copiar Mensagem";
              }, 2500);
            }
          })
          .catch(() => {
            if (copyText) {
              copyText.textContent = "Falha ao copiar";
            }
          });
      });
    }
  }

  const faqToggles = document.querySelectorAll(".faq-toggle");
  faqToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const item = toggle.closest(".faq-item");
      const content = item.querySelector(".faq-content");
      const icon = toggle.querySelector(".material-symbols-outlined");
      const isHidden = content.classList.contains("hidden");

      document
        .querySelectorAll(".faq-content")
        .forEach((faqContent) => faqContent.classList.add("hidden"));
      document
        .querySelectorAll(".faq-toggle-icon--open")
        .forEach((faqIcon) =>
          faqIcon.classList.remove("faq-toggle-icon--open"),
        );

      if (isHidden) {
        content.classList.remove("hidden");
        icon.classList.add("faq-toggle-icon--open");
      }
    });
  });

  document.addEventListener("DOMContentLoaded", () => {
    const bubble = document.getElementById("whatsapp-bubble");
    const closeButton = document.getElementById("closeWhatsAppBubble");

    if (bubble) {
      bubble.addEventListener("click", () => {
        window.open(
          "https://wa.me/5513997204589?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20mais%20sobre%20os%20Potes%20de%20B%C3%AAn%C3%A7%C3%A3o%20e%20tirar%20algumas%20d%C3%BAvidas.",
          "_blank",
        );
      });
    }

    if (closeButton) {
      closeButton.addEventListener("click", (event) => {
        event.stopPropagation();
        if (bubble) {
          bubble.style.display = "none";
        }
      });
    }
  });
})();

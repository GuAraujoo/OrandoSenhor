function selectProduct(productName) {
  const selectElem = document.getElementById("productSelect");

  if (selectElem) {
    let found = false;

    for (let i = 0; i < selectElem.options.length; i++) {
      const option = selectElem.options[i];
      const optionName = option.text.split("(")[0].trim();

      if (
        option.value.includes(productName) ||
        productName.includes(optionName)
      ) {
        selectElem.selectedIndex = i;
        found = true;
        break;
      }
    }

    if (!found) {
      selectElem.value = productName;
    }

    updateSimulatorMessage();
  }

  const contatoSection = document.getElementById("contato");
  if (contatoSection) {
    contatoSection.scrollIntoView({ behavior: "smooth" });
  }
}

function updateSimulatorMessage() {
  const selectElem = document.getElementById("productSelect");
  const previewElem = document.getElementById("messagePreview");

  if (!selectElem || !previewElem) return;

  const chosen = selectElem.value;
  previewElem.textContent =
    `Olá! Conheci a ORANDO SENHOR através do site e gostaria de saber mais ` +
    `sobre o modelo ${chosen}. Poderia me informar a disponibilidade e as ` +
    "condições de pagamento e entrega?";
}

function copySimulatorMessage() {
  const previewElem = document.getElementById("messagePreview");
  const copyBtnText = document.getElementById("copyBtnText");

  if (!previewElem) return;

  navigator.clipboard
    .writeText(previewElem.textContent.trim())
    .then(() => {
      if (copyBtnText) {
        copyBtnText.textContent = "Mensagem copiada!";
        setTimeout(() => {
          copyBtnText.textContent = "Copiar mensagem";
        }, 2500);
      }
    })
    .catch((err) => {
      console.error("Falha ao copiar:", err);
    });
}

function openWhatsAppSimulator() {
  const previewElem = document.getElementById("messagePreview");
  const text = encodeURIComponent(
    previewElem
      ? previewElem.textContent.trim()
      : "Olá, gostaria de fazer um pedido na ORANDO SENHOR!",
  );

  window.open(
    `https://api.whatsapp.com/send?phone=5513997204589&text=${text}`,
    "_blank",
  );
}

function initializeInteractions() {
  const productSelect = document.getElementById("productSelect");
  const copyButton = document.getElementById("copyBtn");
  const openWhatsAppButton = document.getElementById("openWhatsAppBtn");
  const closeBalloonButton = document.getElementById("closeWhatsAppBalloon");

  if (productSelect) {
    productSelect.addEventListener("change", updateSimulatorMessage);
  }

  if (copyButton) {
    copyButton.addEventListener("click", copySimulatorMessage);
  }

  if (openWhatsAppButton) {
    openWhatsAppButton.addEventListener("click", openWhatsAppSimulator);
  }

  if (closeBalloonButton) {
    closeBalloonButton.addEventListener("click", (event) => {
      event.stopPropagation();
      const balloon = document.getElementById("whatsapp-chat-balloon");
      if (balloon) {
        balloon.style.display = "none";
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", initializeInteractions);

window.addEventListener("load", () => {
  setTimeout(() => {
    const balloon = document.getElementById("whatsapp-chat-balloon");
    if (balloon && balloon.style.display !== "none") {
      balloon.style.opacity = "1";
      balloon.style.transform = "translateY(0)";
      balloon.style.pointerEvents = "auto";
    }
  }, 4000);
});

window.selectProduct = selectProduct;

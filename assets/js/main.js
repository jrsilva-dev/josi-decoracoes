function filterKits(category) {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("bg-brand-dark", "text-white");
    btn.classList.add("bg-stone-100", "text-zinc-700");
  });

  const activeBtn = event.currentTarget;
  if (activeBtn) {
    activeBtn.classList.add("bg-brand-dark", "text-white");
    activeBtn.classList.remove("bg-stone-100", "text-zinc-700");
  }

  renderKits(category);
}

function openKitModal(kitId) {
  const kit = KITS_DATA.find((k) => k.id === kitId);
  if (!kit) return;

  document.getElementById("modalTitle").innerText = kit.title;
  document.getElementById("modalPrice").innerText = kit.price;
  document.getElementById("modalBadge").innerText = kit.badge;
  document.getElementById("modalImage").src = kit.image;

  const itemsList = document.getElementById("modalItems");
  itemsList.innerHTML = "";
  kit.items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "flex items-start gap-2";
    li.innerHTML = `
          <svg class="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          <span>${item}</span>
        `;
    itemsList.appendChild(li);
  });

  const btnWhatsApp = document.getElementById("modalWhatsAppBtn");
  btnWhatsApp.onclick = () => {
    openWhatsApp(
      `Olá Josi! Gostaria de consultar a disponibilidade do ${kit.title} (${kit.price}) para uma data específica.`,
    );
  };

  const modal = document.getElementById("kitModal");
  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function closeModal() {
  const modal = document.getElementById("kitModal");
  modal.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
}

function toggleFaq(index) {
  const content = document.getElementById(`faqContent-${index}`);
  const icon = document.getElementById(`faqIcon-${index}`);

  if (content.classList.contains("hidden")) {
    content.classList.remove("hidden");
    icon.classList.add("rotate-180");
  } else {
    content.classList.add("hidden");
    icon.classList.remove("rotate-180");
  }
}

// Fecha o menu mobile ao clicar em algum link de navegação
document.querySelectorAll("#mobileNav a").forEach((link => {
    link.addEventListener("click", () => {
        const mobileNav = document.getElementById("mobileNav");
        if (mobileNav) {
            mobileNav.classList.add("hidden");
        }
    });
}));

// Fecha o modal ao clicar fora do conteúdo
document.addEventListener("DOMContentLoaded", () => {
  renderKits("all");

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("hidden");
    });

    // Fechar menu ao clicar no link
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.add("hidden");
      });
    });
  }

  // Fechar modal ao pressionar Esc
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  });

  // Fechar o modal ao clicar no fundo de sobreposição
  const modal = document.getElementById("kitModal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }
});

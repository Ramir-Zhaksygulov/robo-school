import { trainersData } from "./trainers.js";

document.addEventListener("DOMContentLoaded", () => {
  // --- сброс скролла при загрузке страницы ---
  window.scrollTo(0, 0);
  if (location.hash) {
    history.replaceState(null, null, " ");
  }

  // --- иконки информации ---
  document.querySelectorAll(".info-icon").forEach((icon) => {
    icon.addEventListener("click", () => {
      icon.classList.toggle("active");
    });
  });

  // --- кнопка "Записаться на курс" ---
  const scrollToSignupBtn = document.getElementById("scrollToSignup");
  const signupSection = document.getElementById("signup");
  if (scrollToSignupBtn && signupSection) {
    scrollToSignupBtn.addEventListener("click", () => {
      signupSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  // --- кастомный скролл для тренеров ---
  const scrollWrapper = document.querySelector(".trainers__scroll-wrapper");
  const customScroll = document.querySelector(".custom-scroll");
  const thumb = document.querySelector(".custom-scroll__thumb");
  const arrowLeft = document.querySelector(".arrow__left");
  const arrowRight = document.querySelector(".arrow__right");
  const scrollStep = 360 + 40; // ширина карточки + gap

  function updateThumb() {
    if (!scrollWrapper || !thumb || !customScroll) return;
    const ratio =
      scrollWrapper.scrollLeft /
      (scrollWrapper.scrollWidth - scrollWrapper.clientWidth);
    const maxLeft = customScroll.clientWidth - thumb.clientWidth;
    thumb.style.left = ratio * maxLeft + "px";
  }

  if (scrollWrapper) scrollWrapper.addEventListener("scroll", updateThumb);
  if (arrowLeft) {
    arrowLeft.addEventListener("click", () => {
      scrollWrapper.scrollBy({ left: -scrollStep, behavior: "smooth" });
    });
  }
  if (arrowRight) {
    arrowRight.addEventListener("click", () => {
      scrollWrapper.scrollBy({ left: scrollStep, behavior: "smooth" });
    });
  }

  // --- перетаскивание ползунка ---
  let isDragging = false;
  if (thumb) {
    thumb.addEventListener("mousedown", () => {
      isDragging = true;
      document.body.style.userSelect = "none";
    });
  }

  document.addEventListener("mouseup", () => {
    isDragging = false;
    document.body.style.userSelect = "";
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging || !customScroll || !scrollWrapper || !thumb) return;
    const rect = customScroll.getBoundingClientRect();
    let offsetX = e.clientX - rect.left - thumb.clientWidth / 2;
    offsetX = Math.max(0, Math.min(offsetX, rect.width - thumb.clientWidth));
    thumb.style.left = offsetX + "px";
    const ratio = offsetX / (rect.width - thumb.clientWidth);
    scrollWrapper.scrollLeft =
      ratio * (scrollWrapper.scrollWidth - scrollWrapper.clientWidth);
  });

  // --- выбор тарифа ---
  const form = document.querySelector(".form");
  const tariffInput = document.getElementById("tariffInput");
  const selectedTariff = document.getElementById("selectedTariff");
  const tariffsSection = document.getElementById("tariffs");

  function scrollToForm() {
    if (!signupSection) return;
    const top = signupSection.getBoundingClientRect().top + window.scrollY - 50;
    window.scrollTo({ top, behavior: "smooth" });
  }

  document.querySelectorAll(".tariff__button").forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const tariffName = button
        .closest(".tariffs__item")
        .querySelector(".tariff__names")
        .textContent.trim();
      tariffInput.value = tariffName;
      selectedTariff.textContent = `Выбран пакет: ${tariffName}`;
      selectedTariff.classList.add("visible");
      scrollToForm();
    });
  });

  document.querySelectorAll(".tariffs__item").forEach((item) => {
    item.addEventListener("click", () => {
      const tariffName = item
        .querySelector(".tariff__names")
        .textContent.trim();
      tariffInput.value = tariffName;
      selectedTariff.textContent = `Выбран пакет: ${tariffName}`;
      selectedTariff.classList.add("visible");
      scrollToForm();
    });
  });

  if (form) {
    form.addEventListener("submit", (e) => {
      if (!tariffInput.value) {
        e.preventDefault();
        alert("Сначала выберите пакет 👆");
        if (tariffsSection) {
          tariffsSection.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  }

  // --- бургер-меню ---
  const burger = document.getElementById("burger");
  const menu = document.getElementById("header__menu");
  if (burger && menu) {
    burger.addEventListener("click", () => {
      menu.classList.toggle("open");
    });
  }
});

// --- Модалка ---
const modal = document.getElementById("trainerModal");
const modalImg = modal.querySelector(".trainer-modal__img");
const modalName = modal.querySelector(".trainer-modal__name");
const modalProfession = modal.querySelector(".trainer-modal__proffesion");
const modalTabs = modal.querySelectorAll(".trainer-modal__tab");
const modalContents = modal.querySelectorAll(".trainer-modal__tab-content");

// Устанавливаем ссылки на соцсети
function setSocialLinks(socials) {
  modal.querySelectorAll(".trainer-modal__social").forEach((icon) => {
    const network = icon.getAttribute("aria-label").toLowerCase();
    icon.href = socials[network] || "#";
  });
}

// Рендер контента вкладок
function renderTabContent(tabId, trainer) {
  const container = modal.querySelector(`#${tabId}`);
  if (!container) return;

  let items = [];
  if (tabId === "education") items = trainer.education;
  else if (tabId === "experience") items = trainer.experience;
  else if (tabId === "awards") items = trainer.awards;

  if (!items || !items.length) {
    container.innerHTML = "<p>Нет данных</p>";
    return;
  }

  const html = items
    .map((item) => {
      if (tabId === "education") {
        return `<li>
          <strong>${item.period}</strong>, ${item.place || ""}${
          item.faculty ? ", " + item.faculty : ""
        }${item.speciality ? ", " + item.speciality : ""}${
          item.form ? " (" + item.form + ")" : ""
        }</li>`;
      } else if (tabId === "experience") {
        return `<li><strong>${item.period}</strong> — ${item.description}</li>`;
      } else if (tabId === "awards") {
        return `<li><strong>${item.year}</strong> — ${item.title}</li>`;
      }
    })
    .join("");

  container.innerHTML = `<ul>${html}</ul>`;
}

// Открыть модалку тренера
function openTrainerModal(trainerKey) {
  const trainer = trainersData[trainerKey];
  if (!trainer) return;

  modalImg.src = trainer.photo;
  modalName.textContent = trainer.name;
  modalProfession.textContent = trainer.role || "Роль не указана";
  setSocialLinks(trainer.socials);

  // Активируем первую вкладку
  modalTabs.forEach((tab, i) => tab.classList.toggle("active", i === 0));

  // Показываем контент только первой вкладки
  modalContents.forEach((content, i) => {
    content.classList.toggle("hidden", i !== 0);
    if (i === 0) renderTabContent(modalTabs[0].dataset.tab, trainer);
    else content.innerHTML = "";
  });

  modal.dataset.currentTrainer = trainerKey;
  modal.showModal();
}

// Закрытие модалки
function closeModal() {
  modal.close();
}

// Обработчик на все кнопки закрытия (текстовая и крестик)
modal.querySelectorAll(".trainer-modal__close").forEach((btn) => {
  btn.addEventListener("click", closeModal);
});

// Закрытие при клике на оверлей
modal
  .querySelector(".trainer-modal__overlay")
  .addEventListener("click", closeModal);

// Кнопки открытия модалки
document.querySelectorAll("[data-trainer]").forEach((btn) => {
  btn.addEventListener("click", () => openTrainerModal(btn.dataset.trainer));
});

// Логика вкладок
modalTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = tab.dataset.tab;
    const trainer = trainersData[modal.dataset.currentTrainer];
    if (!trainer) return;

    // Активная вкладка
    modalTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    // Показ контента нужной вкладки
    modalContents.forEach((content) => {
      if (content.id === targetId) {
        content.classList.remove("hidden");
        renderTabContent(targetId, trainer);
      } else {
        content.classList.add("hidden");
        content.innerHTML = "";
      }
    });
  });
});

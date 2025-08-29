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

// --- Данные тренеров ---
const trainersData = {
  irina: {
    name: "Ирина Лайм",
    role: "преподаватель по робототехнике",
    photo: "./image/irina.png",
    socials: {
      instagram: "https://instagram.com/irina_laim",
      facebook: "https://facebook.com/irina_laim",
    },
    education: [
      {
        period: "Сентябрь 2010 — Июнь 2015",
        place: "МГТУ им. Баумана",
        faculty: "Кафедра робототехники",
        speciality: "Робототехника и мехатроника",
        form: "Очная",
      },
      {
        period: "Февраль 2019 — Май 2019",
        place: "Курсы повышения квалификации",
        speciality: "Педагогика",
        form: "Заочная",
      },
      {
        period: "Сентябрь 2015 — Июнь 2016",
        place: "Дополнительные курсы LEGO Education",
        speciality: "Продвинутая робототехника",
        form: "Очная",
      },
      {
        period: "2020",
        place: "Онлайн-семинар по педагогике",
        speciality: "Методика преподавания робототехники",
        form: "Онлайн",
      },
    ],
    experience: [
      {
        period: "2015 — 2020",
        description: "Преподаватель робототехники в кружках для детей",
      },
      {
        period: "2020 — наст. время",
        description: "Автор школьной программы по LEGO Education",
      },
    ],
    awards: [
      {
        year: "2021",
        title: "Победитель конкурса «Лучший молодой преподаватель»",
      },
      {
        year: "2022",
        title: "Лауреат гранта на развитие робототехники",
      },
      {
        year: "2023",
        title: "Приз за инновационные методики преподавания",
      },
    ],
  },
  marina: {
    name: "Марина Орлова",
    role: "преподаватель по робототехнике",
    photo: "./image/marina.png",
    socials: {
      instagram: "https://instagram.com/marina_orlova",
      facebook: "https://facebook.com/marina_orlova",
    },
    education: [
      {
        period: "2008 — 2013",
        place: "Санкт-Петербургский политехнический университет",
        faculty: "Механико-технический факультет",
        speciality: "Автоматизация и робототехника",
        form: "Очная",
      },
      {
        period: "2017",
        place: "Онлайн-курсы Coursera",
        speciality: "Основы машинного обучения",
      },
      {
        period: "2019",
        place: "Skillbox",
        speciality: "3D-моделирование и Arduino",
      },
    ],
    experience: [
      {
        period: "2013 — 2017",
        description: "Инженер-конструктор в лаборатории робототехники",
      },
      {
        period: "2017 — наст. время",
        description: "Преподаватель робототехники для школьников",
      },
    ],
    awards: [
      {
        year: "2018",
        title: "Лучший преподаватель кружкового движения",
      },
      {
        year: "2020",
        title: "Автор методических материалов по Arduino",
      },
    ],
  },

  maxim: {
    name: "Максим Петров",
    role: "преподаватель по программированию",
    photo: "./image/maxim.png",
    socials: {
      instagram: "https://instagram.com/maxim_petrov",
      facebook: "https://facebook.com/maxim_petrov",
    },
    education: [
      {
        period: "2009 — 2014",
        place: "Московский государственный университет",
        faculty: "Факультет вычислительной математики и кибернетики",
        speciality: "Программная инженерия",
        form: "Очная",
      },
      {
        period: "2016",
        place: "Яндекс.Практикум",
        speciality: "Frontend-разработка",
      },
      {
        period: "2020",
        place: "Stepik",
        speciality: "Машинное обучение",
      },
      {
        period: "2021",
        place: "Udemy",
        speciality: "Advanced JavaScript и React",
      },
    ],
    experience: [
      {
        period: "2014 — 2018",
        description: "Разработчик ПО в IT-компании",
      },
      {
        period: "2018 — наст. время",
        description: "Преподаватель по Python и веб-разработке",
      },
      {
        period: "2021 — наст. время",
        description: "Ментор в онлайн-школах программирования",
      },
    ],
    awards: [
      {
        year: "2019",
        title: "Премия «Лучший наставник»",
      },
      {
        year: "2021",
        title: "Награда за вклад в онлайн-образование",
      },
      {
        year: "2023",
        title: "Премия за лучший онлайн-курс по JS",
      },
    ],
  },

  konstantin: {
    name: "Константин Назаров",
    role: "преподаватель по робототехнике",
    photo: "./image/konstantin.png",
    socials: {
      instagram: "https://instagram.com/konstantin_nazarov",
      facebook: "https://facebook.com/konstantin_nazarov",
    },
    education: [
      {
        period: "2005 — 2010",
        place: "Уральский федеральный университет",
        faculty: "Факультет инженерии",
        speciality: "Робототехника",
        form: "Очная",
      },
      {
        period: "2015",
        place: "MIT OpenCourseWare",
        speciality: "Основы искусственного интеллекта",
      },
    ],
    experience: [
      {
        period: "2010 — 2016",
        description: "Инженер-конструктор промышленных роботов",
      },
      {
        period: "2016 — наст. время",
        description: "Преподаватель робототехники, руководитель кружка",
      },
    ],
    awards: [
      {
        year: "2017",
        title: "Победитель конкурса инновационных проектов",
      },
      {
        year: "2021",
        title: "Премия «Учитель будущего»",
      },
      {
        year: "2023",
        title: "Автор федерального пособия по робототехнике",
      },
    ],
  },

  liza: {
    name: "Лиза Весенняя",
    role: "преподаватель по программированию",
    photo: "./image/liza.png",
    socials: {
      instagram: "https://instagram.com/liza_vesennyaya",
      facebook: "https://facebook.com/liza_vesennyaya",
    },
    education: [
      {
        period: "2011 — 2016",
        place: "НИУ ВШЭ",
        faculty: "Факультет компьютерных наук",
        speciality: "Прикладная математика и информатика",
        form: "Очная",
      },
      {
        period: "2018",
        place: "GeekBrains",
        speciality: "Fullstack-разработка",
      },
      {
        period: "2021",
        place: "Нетология",
        speciality: "Data Science",
      },
    ],
    experience: [
      {
        period: "2016 — 2019",
        description: "Backend-разработчик в FinTech стартапе",
      },
      {
        period: "2019 — наст. время",
        description: "Преподаватель Python и JavaScript",
      },
    ],
    awards: [
      {
        year: "2020",
        title: "Лауреат премии Women in Tech",
      },
      {
        year: "2022",
        title: "Награда «За вклад в цифровое образование»",
      },
    ],
  },
};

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

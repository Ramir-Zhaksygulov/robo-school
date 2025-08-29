// --- Данные тренеров ---
export const trainersData = {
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

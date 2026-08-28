export type Project = {
  slug: string;
  title: string;
  meta: string;
  style: string;
  area: string;
  year: string;
  image: string;
  description: string[];
  gallery: string[];
  beforeAfter?: { before: string; after: string };
};

export const projects: Project[] = [
  {
    slug: "myagkiy-minimalizm",
    title: "«Мягкий минимализм»",
    meta: "Спальня, частный интерьер",
    style: "Тёплый минимализм",
    area: "64 м²",
    year: "2025",
    image: "/images/p1.png",
    description: [
      "Спальня для молодой пары в новостройке: заказчики хотели комнату, которая «выключает» день. Отсюда мягкое изголовье во всю ширину кровати, тёплая подсветка по контуру потолка и текстиль, который хочется трогать.",
      "Прикроватевые бра заменили верхний свет вечером, а туалетный столик с зеркалом и подсветкой собран в единую композицию с тумбами: ничего лишнего, всё под рукой.",
    ],
    gallery: [
      "/images/cases/myagkiy-minimalizm-1.jpg",
      "/images/cases/myagkiy-minimalizm-2.jpg",
      "/images/cases/myagkiy-minimalizm-3.jpg",
    ],
    beforeAfter: {
      before: "/images/cases/myagkiy-minimalizm-before.jpg",
      after: "/images/cases/myagkiy-minimalizm-after.jpg",
    },
  },
  {
    slug: "hall-s-zerkalom",
    title: "«Холл с зеркалом»",
    meta: "Прихожая",
    style: "Современный минимализм",
    area: "12 м²",
    year: "2024",
    image: "/images/p2.png",
    description: [
      "Небольшая прихожая, которая работает как визитная карточка квартиры. Зеркало в пол с подсветкой визуально удваивает пространство, а подвесная консоль из ореха держит только нужное: ключи, телефон, любимая вещица.",
      "Двери скрытого монтажа с шпоном ореха собирают стены в спокойный фон, мраморный пол задаёт статус с первого шага.",
    ],
    gallery: [
      "/images/cases/hall-s-zerkalom-1.jpg",
      "/images/cases/hall-s-zerkalom-2.jpg",
      "/images/cases/hall-s-zerkalom-3.jpg",
    ],
    beforeAfter: {
      before: "/images/cases/hall-s-zerkalom-before.jpg",
      after: "/images/cases/hall-s-zerkalom-after.jpg",
    },
  },
  {
    slug: "terrakotovaya-kukhnya",
    title: "«Терракотовая кухня»",
    meta: "Кухня-гостиная",
    style: "Современный минимализм",
    area: "28 м²",
    year: "2025",
    image: "/images/p11.jpg",
    description: [
      "Кухня-гостиная с авторской росписью: терракотовые арки на стене собраны по эскизу и повторяют форму обеденной группы. Графичный акцент задаёт настроение без единого лишнего предмета.",
      "Фасады под покраску, скрытая техника и паркет «ёлочкой» делают помещение собранным, а латунные светильники над столом добавляют тепла вечером.",
    ],
    gallery: [
      "/images/cases/terrakotovaya-kukhnya-1.jpg",
      "/images/cases/terrakotovaya-kukhnya-2.jpg",
      "/images/cases/terrakotovaya-kukhnya-3.jpg",
    ],
    beforeAfter: {
      before: "/images/cases/terrakotovaya-kukhnya-before.jpg",
      after: "/images/cases/terrakotovaya-kukhnya-after.jpg",
    },
  },
  {
    slug: "tyopliy-svet",
    title: "«Тёплый свет»",
    meta: "Спальня, частный интерьер",
    style: "Тёплый минимализм",
    area: "42 м²",
    year: "2024",
    image: "/images/w1.png",
    description: [
      "Спальня, построенная вокруг света: скрытая лента по потолку, бра с латунными плафонами и подсветка зеркала создают три вечерних сценария, ни один не требует верхнего света.",
      "Шпон, текстиль и микроцвет стен собраны в одну тёплую гамму: комната выглядит цельной при любом освещении.",
    ],
    gallery: [
      "/images/cases/tyopliy-svet-1.jpg",
      "/images/cases/tyopliy-svet-2.jpg",
      "/images/cases/tyopliy-svet-3.jpg",
    ],
  },
  {
    slug: "tikhaya-gostinaya",
    title: "«Тихая гостиная»",
    meta: "Гостиная-столовая",
    style: "Тёплый минимализм",
    area: "36 м²",
    year: "2025",
    image: "/images/w4.png",
    description: [
      "Гостиная-столовая для семьи, которая много времени проводит дома. Низкий мягкий диван, круглый обеденный стол и ни одного острого угла на маршрутах детей.",
      "Фактура микроцемента на стенах ловит свет в течение дня, так что комната меняется без единого предмета декора.",
    ],
    gallery: [
      "/images/cases/tikhaya-gostinaya-1.jpg",
      "/images/cases/tikhaya-gostinaya-2.jpg",
      "/images/cases/tikhaya-gostinaya-3.jpg",
    ],
    beforeAfter: {
      before: "/images/cases/tikhaya-gostinaya-before.jpg",
      after: "/images/cases/tikhaya-gostinaya-after.jpg",
    },
  },
  {
    slug: "utro-v-spalne",
    title: "«Утро в спальне»",
    meta: "Спальня",
    style: "Тёплый минимализм",
    area: "24 м²",
    year: "2025",
    image: "/images/p13.png",
    description: [
      "Восточные окна задают сценарий: утром комната наполняется косым светом, который рисует тени на фактурной стене за кроватью. Мы усилили это настенным бра-солнцем и льняным текстилем.",
      "Шкафы в цвет стен растворяются в пространстве, оставляя главным то, ради чего комната собрана: свет и тишину.",
    ],
    gallery: [
      "/images/cases/utro-v-spalne-1.jpg",
      "/images/cases/utro-v-spalne-2.jpg",
      "/images/cases/utro-v-spalne-3.jpg",
    ],
    beforeAfter: {
      before: "/images/cases/utro-v-spalne-before.jpg",
      after: "/images/cases/utro-v-spalne-after.jpg",
    },
  },
];

export const packages = [
  {
    title: "Эскизный",
    essence:
      "Быстрый старт перед дорогими работами: понять потенциал пространства и зафиксировать общую концепцию.",
    items: ["Обмерный план", "Планировочные решения", "Концепция и мудборд"],
    featured: false,
  },
  {
    title: "Стандартный",
    essence:
      "Полный рабочий проект, по которому строители работают без догадок.",
    items: [
      "Планировочные решения",
      "3D-визуализации",
      "Рабочие чертежи",
      "Спецификации и ведомости",
    ],
    featured: true,
  },
  {
    title: "Технический",
    essence:
      "Для тех, кто доверяет чертежу и своей бригаде: полный комплект документов без визуализаций.",
    items: ["Планировка", "Рабочие чертежи", "Спецификации", "Узлы и развёртки"],
    featured: false,
  },
  {
    title: "Полный",
    essence:
      "Веду объект от первой идеи до расстановки декора и принимаю стройку вместо вас.",
    items: ["Всё из «Стандартного»", "Авторский надзор", "Комплектация объекта"],
    featured: false,
  },
] as const;

export const stages = [
  {
    word: "Сетка",
    title: "Бриф и обмеры",
    text: "Знакомимся, обсуждаем образ жизни, сценарии и бюджет. Выезжаю на объект и делаю точные обмеры.",
  },
  {
    word: "Контуры стен",
    title: "Планировка",
    text: "Зонирование и планировочные решения: где встанут стены, как вы двигаетесь по дому, что видно из каждой точки.",
  },
  {
    word: "Свет",
    title: "Концепция",
    text: "Мудборд, цвет и сценарии освещения. 3D-визуализации показывают будущий интерьер до начала стройки.",
  },
  {
    word: "Размерные линии",
    title: "Рабочие чертежи",
    text: "Полный комплект документов: размеры, узлы, спецификации. Строители работают по чертежу, а не по телефону.",
  },
  {
    word: "Фактуры",
    title: "Реализация",
    text: "Авторский надзор и комплектация: заказы, поставки, контроль каждого этапа до финального декора.",
  },
] as const;

export const briefTags = [
  "Квартира",
  "Дом",
  "Новостройка",
  "Коммерческое",
  "Консультация",
] as const;

export type Contacts = {
  email: string;
  telegram: string;
  whatsapp: string;
  instagram: string;
  max: string;
};

export const contacts: Contacts = {
  email: "hello@nesterenko.design",
  telegram: "https://t.me/nesterenko_design",
  whatsapp: "https://wa.me/70000000000",
  instagram: "https://instagram.com/nesterenko_design",
  max: "https://max.ru/nesterenko_design",
} as const;

export type Review = {
  name: string;
  text: string;
  project_title: string | null;
  project_slug: string | null;
  photo: string | null;
};

/** Статические отзывы — fallback, если бэкенд недоступен. Плейсхолдеры: заменить реальными. */
export const reviews: Review[] = [
  {
    name: "Анна и Дмитрий",
    text: "Татьяна услышала нас с первой встречи: хотели тёплый минимализм без «отельного» холода. Спальня получилась именно такой — тихой и уютной. Отдельное спасибо за сценарии света.",
    project_title: "«Мягкий минимализм»",
    project_slug: "myagkiy-minimalizm",
    photo: null,
  },
  {
    name: "Марина",
    text: "Боялась, что на маленькой площади придётся чем-то жертвовать. В итоге прихожая стала любимым местом в квартире: всё продумано до мелочей, строители работали строго по чертежам.",
    project_title: "«Холл с зеркалом»",
    project_slug: "hall-s-zerkalom",
    photo: null,
  },
  {
    name: "Семья Волковых",
    text: "Кухня-гостиная — центр нашего дома. Терракотовые арки сначала казались смелым решением, теперь это то, что все гости фотографируют. Рекомендуем.",
    project_title: "«Терракотовая кухня»",
    project_slug: "terrakotovaya-kukhnya",
    photo: null,
  },
];

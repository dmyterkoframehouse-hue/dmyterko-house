import {galleryProjects} from "./site-content";

export type ProjectPage = {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  location: string;
  status: string;
  meta: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  coverIndex: number;
  images: (typeof galleryProjects)[number]["images"];
  facts: Array<{label: string; value: string}>;
  highlights: Array<{title: string; text: string}>;
};

export const projectPages: ProjectPage[] = [
  {
    slug: "karkasnyi-budynok-lviv",
    href: "/obiekty/karkasnyi-budynok-lviv",
    title: "Каркасний будинок у Львові",
    shortTitle: "Будинок у Львові",
    location: "м. Львів",
    status: "Реалізований об’єкт",
    meta: "Від візуалізації до реалізованого будинку",
    intro: "Показуємо проєкт послідовно: початкову візуалізацію, монтаж дерев’яного каркаса, конструктивні вузли та готовий вигляд будинку у Львові.",
    seoTitle: "Каркасний будинок у Львові — фото будівництва | Dmyterko Frame House",
    seoDescription: "Реалізований каркасний будинок у Львові: візуалізація, монтаж каркаса, конструктивні вузли та фото готового об’єкта Dmyterko Frame House.",
    coverIndex: 0,
    images: galleryProjects[0].images,
    facts: [
      {label: "Локація", value: "Львів"},
      {label: "Стан", value: "Об’єкт реалізовано"},
      {label: "У галереї", value: "13 фото"},
    ],
    highlights: [
      {title: "Візуалізація", text: "Початковий вигляд будинку, з якого почалася реалізація проєкту."},
      {title: "Силовий каркас", text: "Фото монтажу стін, перекриття та ключових конструктивних вузлів."},
      {title: "Готовий результат", text: "Фінальний вигляд реалізованого об’єкта для порівняння з візуалізацією."},
    ],
  },
  {
    slug: "karkasnyi-budynok-doroshiv",
    href: "/obiekty/karkasnyi-budynok-doroshiv",
    title: "Каркасний будинок у Дорошеві",
    shortTitle: "Будинок у Дорошеві",
    location: "Дорошів, Львівська область",
    status: "Реалізований об’єкт",
    meta: "Готовий будинок та основні етапи робіт",
    intro: "Реалізований каркасний будинок у Дорошеві Львівської області. У галереї зібрані загальні види об’єкта й фотографії процесу будівництва.",
    seoTitle: "Каркасний будинок у Дорошеві — реалізований об’єкт | Dmyterko Frame House",
    seoDescription: "Фото реалізованого каркасного будинку у Дорошеві та основних етапів будівництва. Об’єкт Dmyterko Frame House у Львівській області.",
    coverIndex: 1,
    images: galleryProjects[1].images,
    facts: [
      {label: "Локація", value: "Дорошів, Львівська область"},
      {label: "Стан", value: "Об’єкт реалізовано"},
      {label: "У галереї", value: "17 фото"},
    ],
    highlights: [
      {title: "Архітектура", text: "Візуалізація та фотографії готового об’єкта з різних ракурсів."},
      {title: "Етапи будівництва", text: "Послідовність робіт від дерев’яної конструкції до завершеного будинку."},
      {title: "Деталі виконання", text: "Крупні плани конструкції та вузлів, які зазвичай приховує оздоблення."},
    ],
  },
  {
    slug: "karkasnyi-budynok-oryavchyk",
    href: "/obiekty/karkasnyi-budynok-oryavchyk",
    title: "Каркасний будинок в Орявчику",
    shortTitle: "Будинок в Орявчику",
    location: "Орявчик, Львівська область",
    status: "Об’єкт у роботі",
    meta: "Поточний стан та виконані етапи будівництва",
    intro: "Каркасний будинок у Карпатах площею 60,33 м² без урахування тераси. Будівництво триває, а галерею доповнюємо фотографіями нових етапів робіт.",
    seoTitle: "Каркасний будинок в Орявчику 60,33 м² — хід робіт | Dmyterko Frame House",
    seoDescription: "Будівництво каркасного будинку в Орявчику площею 60,33 м² без тераси. Візуалізація, металеві опори, каркас, дах і поточний стан об’єкта.",
    coverIndex: 2,
    images: galleryProjects[2].images,
    facts: [
      {label: "Локація", value: "Орявчик, Карпати"},
      {label: "Площа", value: "60,33 м² без тераси"},
      {label: "Стан", value: "Будівництво триває"},
    ],
    highlights: [
      {title: "Основа будинку", text: "Конструкція розміщена на металевих опорах з урахуванням особливостей ділянки."},
      {title: "Дерев’яний каркас", text: "У галереї видно послідовне складання платформи, стін і конструкції даху."},
      {title: "Захист конструкції", text: "Зафіксовано монтаж плитної обшивки, вітрозахисту та проклеювання стиків."},
    ],
  },
  {
    slug: "dereviana-terasa-lvivska-oblast",
    href: "/obiekty/dereviana-terasa-lvivska-oblast",
    title: "Дерев’яна тераса",
    shortTitle: "Дерев’яна тераса",
    location: "Львівська область",
    status: "Об’єкт у роботі",
    meta: "Монтаж дерев’яного каркаса тераси",
    intro: "Окремий об’єкт у Львівській області: монтаж дерев’яного каркаса тераси. У галереї показуємо послідовність робіт і конструктивні деталі.",
    seoTitle: "Дерев’яна тераса у Львівській області — фото робіт | Dmyterko Frame House",
    seoDescription: "Будівництво дерев’яної тераси у Львівській області: фото монтажу каркаса, конструктивних вузлів і поточного стану робіт Dmyterko Frame House.",
    coverIndex: 0,
    images: galleryProjects[3].images,
    facts: [
      {label: "Локація", value: "Львівська область"},
      {label: "Тип робіт", value: "Дерев’яний каркас"},
      {label: "У галереї", value: "10 фото"},
    ],
    highlights: [
      {title: "Основа тераси", text: "У галереї видно підготовлену основу та початок монтажу дерев’яної конструкції."},
      {title: "Каркас", text: "Показуємо складання стійок, балок і просторової конструкції тераси."},
      {title: "Деталі монтажу", text: "Фотографії дають змогу роздивитися вузли та послідовність виконання робіт."},
    ],
  },
];

export function getProjectPage(slug: string) {
  return projectPages.find(project => project.slug === slug);
}

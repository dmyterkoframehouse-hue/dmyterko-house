// КАТАЛОГ ПРОЄКТІВ БУДИНКІВ (сторінка «Проєкти будинків»)
// Щоб додати проєкт: покладіть зображення в public/projects/<slug>/ і допишіть об’єкт у масив нижче.
// Підсумок експлікації та орієнтовна вартість рахуються автоматично — вручну їх не вписуємо.

export type Room = {name: string; area: number};
export type FloorPlan = {title: string; image: string; rooms: Room[]};
export type Facade = {label: string; image: string};

export type HouseProject = {
  slug: string;
  title: string;
  published: boolean;          // false — сторінка не показується в каталозі
  sample?: boolean;            // true — зразок шаблону з умовними даними
  lead: string;
  render: string;
  width: number;               // габарити по зовнішньому контуру, м
  length: number;
  footprint: number;           // площа забудови за кресленням, м²
  floors: number;
  floorHeight: string;         // висота приміщень, м (напр. "2,50 / 2,80")
  livingRooms: number;         // житлові кімнати (без кухні-вітальні)
  bathrooms: number;
  showPrice?: boolean;         // true — показати орієнтовні суми за стартовими цінами
  contourAreas?: number[];     // площа по зовнішньому контуру кожного поверху (для ціни); за замовчуванням footprint × floors
  extraSpecs?: [string, string][];
  gallery?: string[];          // додаткові візуалізації (файл без -thumb; мініатюра <назва>-thumb.webp)
  plans: FloorPlan[];
  facades: Facade[];
  relatedObject?: {title: string; href: string};
};

export const houseProjects: HouseProject[] = [
  {
    slug: "proekt-104",
    title: "Проєкт 104",
    published: true,
    lead: "Двоповерховий каркасний будинок загальною площею 104,18 м² з чотирьохскатним дахом. На першому поверсі — простора кухня-вітальня 37,66 м² з панорамним склінням, кімната, гардероб, санвузол і тамбур; на другому — дві кімнати, гардероб, санвузол і коридор.",
    render: "/projects/proekt-104/vizualizatsiia-1.webp",
    width: 8.704,
    length: 8.704,
    footprint: 75.75,
    floors: 2,
    floorHeight: "2,50 / 2,80",
    livingRooms: 3,
    bathrooms: 2,
    showPrice: false,            // другий поверх неповноцінний (високі стіни) — рахуємо лише індивідуально
    extraSpecs: [["Дах", "чотирьохскатний, металопрофіль"], ["Фасад", "штукатурка, дерев’яні ламелі"]],
    gallery: [2,3,4,5,6].map(n => `/projects/proekt-104/vizualizatsiia-${n}.webp`),
    plans: [
      {
        title: "План першого поверху",
        image: "/projects/proekt-104/plan-1-poverkh.webp",
        rooms: [
          {name: "Кімната", area: 10.28},
          {name: "Гардероб", area: 2.86},
          {name: "Кухня-вітальня", area: 37.66},
          {name: "Санвузол", area: 6.12},
          {name: "Тамбур", area: 3.62},
        ],
      },
      {
        title: "План другого поверху",
        image: "/projects/proekt-104/plan-2-poverkh.webp",
        rooms: [
          {name: "Кімната №1", area: 10.04},
          {name: "Гардероб", area: 5.77},
          {name: "Санвузол", area: 4.71},
          {name: "Кімната №2", area: 16.67},
          {name: "Коридор", area: 6.45},
        ],
      },
    ],
    facades: [
      {label: "Фасад 1–5", image: "/projects/proekt-104/fasad-1-5.webp"},
      {label: "Фасад 5–1", image: "/projects/proekt-104/fasad-5-1.webp"},
      {label: "Фасад А–В", image: "/projects/proekt-104/fasad-a-v.webp"},
      {label: "Фасад В–А", image: "/projects/proekt-104/fasad-v-a.webp"},
    ],
  },
  {
    slug: "proekt-53",
    title: "Проєкт 53",
    published: true,
    lead: "Одноповерховий каркасний будинок загальною площею 53,44 м² з односкатним дахом і терасою. Кухня-вітальня 31,05 м² з панорамним склінням уздовж довгого фасаду, спальня, санвузол і ванна з лаунж-зоною. Будинок стоїть на гвинтових палях — рішення для ділянки зі схилом.",
    render: "/projects/proekt-53/vizualizatsiia-1.webp",
    width: 12.81,
    length: 4.71,
    footprint: 60.33,
    floors: 1,
    floorHeight: "2,60",
    livingRooms: 1,
    bathrooms: 2,
    showPrice: false,
    extraSpecs: [["Тераса", "2,445 м уздовж фасаду"], ["Дах", "односкатний, 5°"], ["Фасад", "вертикальний сайдинг під дерево"], ["Вікна", "панорамні алюмінієві"], ["Фундамент", "гвинтові палі"]],
    gallery: [2,3,4,5,6].map(n => `/projects/proekt-53/vizualizatsiia-${n}.webp`),
    plans: [{
      title: "План першого поверху",
      image: "/projects/proekt-53/plan-1-poverkh.webp",
      rooms: [
        {name: "Кухня-вітальня", area: 31.05},
        {name: "Спальня", area: 11.61},
        {name: "Санвузол", area: 5.00},
        {name: "Ванна / лаунж-зона", area: 5.78},
      ],
    }],
    facades: [
      {label: "Фасад 1–6", image: "/projects/proekt-53/fasad-1-6.webp"},
      {label: "Фасад 6–1", image: "/projects/proekt-53/fasad-6-1.webp"},
      {label: "Фасад А–Г", image: "/projects/proekt-53/fasad-a-g.webp"},
      {label: "Фасад Г–А", image: "/projects/proekt-53/fasad-g-a.webp"},
    ],
    relatedObject: {title: "Фотозвіт будівництва в Орявчику", href: "/obiekty/karkasnyi-budynok-oryavchyk"},
  },
];

export const publishedHouseProjects = () => houseProjects.filter(p => p.published);
export const getHouseProject = (slug: string) => houseProjects.find(p => p.slug === slug);

export const usefulArea = (p: HouseProject) =>
  Math.round(p.plans.flatMap(f => f.rooms).reduce((s, r) => s + r.area, 0) * 100) / 100;
export const floorRoomsArea = (f: FloorPlan) =>
  Math.round(f.rooms.reduce((s, r) => s + r.area, 0) * 100) / 100;
export const pricingArea = (p: HouseProject) =>
  Math.round((p.contourAreas ?? Array(p.floors).fill(p.footprint)).reduce((s: number, a: number) => s + a, 0) * 100) / 100;

export const roomsWord = (n: number) => n % 10 === 1 && n % 100 !== 11 ? "кімната" : [2,3,4].includes(n % 10) && ![12,13,14].includes(n % 100) ? "кімнати" : "кімнат";
export const fmtArea = (n: number) => n.toFixed(2).replace(".", ",");
export const fmtMoney = (n: number) =>
  String(Math.round(n / 1000) * 1000).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");

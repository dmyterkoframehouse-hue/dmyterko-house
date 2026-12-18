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
    title: "Проєкт 1",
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
    title: "Проєкт 2",
    published: true,
    lead: "Одноповерховий каркасний будинок із односхилим дахом і терасою: площа забудови 60,33 м², загальна площа 53,44 м². Кухня-вітальня 31,05 м² з панорамним склінням уздовж фасаду, спальня, санвузол і ванна/лаунж-зона. Будинок стоїть на гвинтових палях — проєкт розроблено для ділянки зі схилом.",
    render: "/projects/proekt-53/vizualizatsiia-1.webp",
    width: 4.71,
    length: 12.81,
    footprint: 60.33,
    floors: 1,
    floorHeight: "2,60",
    livingRooms: 1,
    bathrooms: 1,
    showPrice: false,
    extraSpecs: [["Дах", "односхилий, 5°, наплавлювана рулонна покрівля"], ["Фасад", "вертикальний сайдинг під дерево"], ["Фундамент", "гвинтові палі"], ["Тераса", "дерев’яна, з виходом із кухні-вітальні"]],
    gallery: [2,3,4,5,6].map(n => `/projects/proekt-53/vizualizatsiia-${n}.webp`),
    plans: [
      {
        title: "План поверху",
        image: "/projects/proekt-53/plan-1-poverkh.webp",
        rooms: [
          {name: "Кухня-вітальня", area: 31.05},
          {name: "Спальня", area: 11.61},
          {name: "Санвузол", area: 5.00},
          {name: "Ванна/лаунж-зона", area: 5.78},
        ],
      },
    ],
    facades: [
      {label: "Фасад 1–6", image: "/projects/proekt-53/fasad-1-6.webp"},
      {label: "Фасад 6–1", image: "/projects/proekt-53/fasad-6-1.webp"},
      {label: "Фасад А–Г", image: "/projects/proekt-53/fasad-a-h.webp"},
      {label: "Фасад Г–А", image: "/projects/proekt-53/fasad-h-a.webp"},
    ],
    relatedObject: {title: "Цей будинок у будівництві: Орявчик", href: "/obiekty/karkasnyi-budynok-oryavchyk"},
  },
  {
    slug: "proekt-55",
    title: "Проєкт 3",
    published: true,
    lead: "Одноповерховий каркасний будинок 8 × 8 м із двоскатним дахом і Г-подібною терасою під дашком. Кухня-вітальня з холом 24 м², дві спальні, окремі ванна й туалет, вхід через коридор. Будинок за цим планом ми збудували в Дорошеві; терасу з дашком на візуалізаціях показано за ескізом.",
    render: "/projects/proekt-55/vizualizatsiia-1.webp",
    width: 8.0,
    length: 8.0,
    footprint: 64.0,
    floors: 1,
    floorHeight: "2,50",
    livingRooms: 2,
    bathrooms: 2,
    showPrice: false,
    extraSpecs: [["Дах", "двоскатний, 19°, металочерепиця"], ["Фасад", "горизонтальний сайдинг"], ["Тераса", "Г-подібна, ≈28 м², під дашком"]],
    gallery: [2,3,4,5,6].map(n => `/projects/proekt-55/vizualizatsiia-${n}.webp`),
    plans: [
      {
        title: "План поверху",
        image: "/projects/proekt-55/plan-1-poverkh.webp",
        rooms: [
          {name: "Кухня-вітальня з холом", area: 24.02},
          {name: "Спальня", area: 11.84},
          {name: "Спальня", area: 9.90},
          {name: "Ванна", area: 4.00},
          {name: "Туалет", area: 3.00},
          {name: "Коридор", area: 2.40},
        ],
      },
    ],
    facades: [
      {label: "Фасад 1–2", image: "/projects/proekt-55/fasad-1-2.webp"},
      {label: "Фасад 2–1", image: "/projects/proekt-55/fasad-2-1.webp"},
      {label: "Фасад А–Б", image: "/projects/proekt-55/fasad-a-b.webp"},
      {label: "Фасад Б–А", image: "/projects/proekt-55/fasad-b-a.webp"},
    ],
    relatedObject: {title: "Цей будинок збудовано: Дорошів", href: "/obiekty/karkasnyi-budynok-doroshiv"},
  },
  {
    slug: "proekt-109",
    title: "Проєкт 4",
    published: true,
    lead: "Одноповерховий каркасний будинок із шатровим дахом за канадською технологією: стіни — дерев’яний каркас із дошки 195×45 мм, покрівля — металочерепиця. Загальна площа 108,70 м², площа забудови 129,30 м². Простора вітальня 27,37 м², окрема кухня-студія, дві спальні з гардеробом, санвузол і окремий туалет, тамбур, паливна та тераса під дахом. Проєкт архітектора, з яким ми співпрацюємо, адаптований під каркасне будівництво.",
    render: "/projects/proekt-109/vizualizatsiia-1.webp",
    width: 10.18,
    length: 15.85,
    footprint: 129.30,
    floors: 1,
    floorHeight: "3,20",
    livingRooms: 3,
    bathrooms: 2,
    showPrice: false,
    extraSpecs: [["Стіни", "дерев’яний каркас, дошка 195×45 мм"], ["Технологія", "каркасна, за канадською технологією"], ["Дах", "шатровий, 20°, металочерепиця"], ["Тераса", "5,11 м², під дахом"]],
    gallery: [2,3].map(n => `/projects/proekt-109/vizualizatsiia-${n}.webp`),
    plans: [
      {
        title: "План поверху",
        image: "/projects/proekt-109/plan-1-poverkh.webp",
        rooms: [
          {name: "Тамбур", area: 7.46},
          {name: "Коридор", area: 11.18},
          {name: "Кухня-студія", area: 9.50},
          {name: "Вітальня", area: 27.37},
          {name: "Спальня", area: 13.88},
          {name: "Туалет", area: 3.35},
          {name: "Санвузол", area: 5.08},
          {name: "Гардероб", area: 5.28},
          {name: "Спальня", area: 11.90},
          {name: "Паливна", area: 8.59},
          {name: "Тераса", area: 5.11},
        ],
      },
    ],
    facades: [
      {label: "Фасад А–Д", image: "/projects/proekt-109/fasad-a-d.webp"},
      {label: "Фасад Д–А", image: "/projects/proekt-109/fasad-d-a.webp"},
      {label: "Фасад 1–5", image: "/projects/proekt-109/fasad-1-5.webp"},
      {label: "Фасад 5–1", image: "/projects/proekt-109/fasad-5-1.webp"},
    ],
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

export const roomsLabel = (n: number) => {
  const m10 = n % 10, m100 = n % 100;
  const w = m10 === 1 && m100 !== 11 ? "кімната" : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? "кімнати" : "кімнат";
  return `${n}\u00a0${w}`;
};
export const fmtArea = (n: number) => n.toFixed(2).replace(".", ",");
export const fmtMoney = (n: number) =>
  String(Math.round(n / 1000) * 1000).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");

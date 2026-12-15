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
  floorHeight: number;         // висота поверху, м
  bedrooms: number;
  bathrooms: number;
  contourAreas?: number[];     // площа по зовнішньому контуру кожного поверху (для ціни); за замовчуванням footprint × floors
  plans: FloorPlan[];
  facades: Facade[];
  relatedObject?: {title: string; href: string};
};

export const houseProjects: HouseProject[] = [
  {
    slug: "zrazok",
    title: "Проєкт 64",
    published: true,
    sample: true,
    lead: "Одноповерховий будинок з двома спальнями та кухнею-вітальнею. Зразок шаблону сторінки: дані умовні.",
    render: "/projects/zrazok/render.webp",
    width: 8,
    length: 8,
    footprint: 64,
    floors: 1,
    floorHeight: 2.5,
    bedrooms: 2,
    bathrooms: 2,
    plans: [{
      title: "План першого поверху",
      image: "/projects/zrazok/plan.webp",
      rooms: [
        {name: "Тамбур", area: 2.40},
        {name: "Вітальня", area: 13.88},
        {name: "Спальня", area: 11.84},
        {name: "Спальня", area: 10.26},
        {name: "Кухня", area: 4.91},
        {name: "Санвузол", area: 4.00},
        {name: "Туалет", area: 3.00},
      ],
    }],
    facades: [
      {label: "Фасад 1–2", image: "/projects/zrazok/fasad-1-2.webp"},
      {label: "Фасад А–Б", image: "/projects/zrazok/fasad-a-b.webp"},
      {label: "Фасад 2–1", image: "/projects/zrazok/fasad-2-1.webp"},
      {label: "Фасад Б–А", image: "/projects/zrazok/fasad-b-a.webp"},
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

export const fmtArea = (n: number) => n.toFixed(2).replace(".", ",");
export const fmtMoney = (n: number) =>
  String(Math.round(n / 1000) * 1000).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");

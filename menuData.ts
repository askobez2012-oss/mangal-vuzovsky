export type CategoryId = 'all' | 'shawarma' | 'grill' | 'snacks' | 'drinks';

export interface CategoryOption {
  id: CategoryId;
  label: string;
}

export interface SauceOption {
  id: string;
  label: string;
  description: string;
}

export interface AddonOption {
  id: string;
  label: string;
  price: number;
}

export interface SizeOption {
  id: 'standard' | 'xl';
  label: string;
  weightDelta: number;
  priceDelta: number;
}

export interface MenuItem {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  name: string;
  description: string;
  baseWeight: number;
  unit: 'г' | 'мл';
  basePrice: number;
  image?: string;
  artworkId?: 'cheese-grill' | 'fries-smoke' | 'suluguni-sticks' | 'ayran-homemade' | 'lemonade-mint' | 'coffee-americano';
  customizable: boolean;
  highlightNote?: string;
}

export interface CartItem {
  cartItemId: string;
  menuItem: MenuItem;
  size: SizeOption;
  sauce: SauceOption | null;
  addons: AddonOption[];
  quantity: number;
  unitPrice: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  street: string;
  quote: string;
  dishNote: string;
}

export const CATEGORIES: CategoryOption[] = [
  { id: 'all', label: 'Усе меню' },
  { id: 'shawarma', label: 'Шаурма на мангалі' },
  { id: 'grill', label: 'Люля та гриль' },
  { id: 'snacks', label: 'Снеки' },
  { id: 'drinks', label: 'Напої' },
];

export const SIZES: SizeOption[] = [
  { id: 'standard', label: 'Стандарт', weightDelta: 0, priceDelta: 0 },
  { id: 'xl', label: 'Велика XL', weightDelta: 170, priceDelta: 45 },
];

export const SAUCES: SauceOption[] = [
  {
    id: 'garlic',
    label: 'Фірмовий часниковий',
    description: 'Ніжний вершково-кефірний соус із запеченим часником та кропом',
  },
  {
    id: 'tomato',
    label: 'Томатний із зеленню',
    description: 'Стиглі томати, кінза, базилік та легкий димний аромат',
  },
  {
    id: 'chili',
    label: 'Гострий чилі',
    description: 'Домашня аджика з перцем чилі та спеціями з мангалу',
  },
  {
    id: 'mix',
    label: 'Мікс (часниковий + томатний)',
    description: 'Найпопулярніше поєднання двох фірмових соусів',
  },
];

export const ADDONS: AddonOption[] = [
  { id: 'suluguni', label: 'Сир сулугуні на вугіллі', price: 35 },
  { id: 'double-meat', label: 'Подвійне м’ясо з мангалу', price: 65 },
  { id: 'jalapeno', label: 'Перець халапеньйо', price: 25 },
  { id: 'no-onion', label: 'Без маринованої цибулі', price: 0 },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'classic-chicken',
    category: 'shawarma',
    categoryLabel: 'Шаурма на мангалі',
    name: 'Класична з куркою на мангалі',
    description:
      'Соковите куряче стегно з деревного вугілля, молода капуста, стиглі томати, хрусткий огірок та фірмовий соус у тонкому лаваші.',
    baseWeight: 420,
    unit: 'г',
    basePrice: 165,
    image: '/src/assets/images/shawarma_classic_chicken_1795862637364.jpg',
    customizable: true,
    highlightNote: 'Хіт району',
  },
  {
    id: 'odesa-xl',
    category: 'shawarma',
    categoryLabel: 'Шаурма на мангалі',
    name: 'Одеська XL з сулугуні',
    description:
      'Щедра порція рубленого м’яса з мангалу, тягучий розплавлений сир сулугуні, свіжа зелень, пікантні огірки та подвійний соус.',
    baseWeight: 540,
    unit: 'г',
    basePrice: 235,
    image: '/src/assets/images/shawarma_odesa_xl_1795862639126.jpg',
    customizable: true,
    highlightNote: 'Максимум сиру',
  },
  {
    id: 'veal-onion',
    category: 'shawarma',
    categoryLabel: 'Шаурма на мангалі',
    name: 'З телятиною та маринованою цибулькою',
    description:
      'Ніжна телятина, обсмажена на шампурах до скоринки, червона цибуля в сумаху, кінза та домашній томатний соус із димком.',
    baseWeight: 430,
    unit: 'г',
    basePrice: 215,
    image: '/src/assets/images/shawarma_veal_grill_1795862638235.jpg',
    customizable: true,
  },
  {
    id: 'spicy-jalapeno',
    category: 'shawarma',
    categoryLabel: 'Шаурма на мангалі',
    name: 'Гостра з халапеньйо',
    description:
      'Для тих, хто любить по-гарячому: куряче стегно на вугіллі, гострий перець халапеньйо, фіолетова капуста та соус чилі.',
    baseWeight: 420,
    unit: 'г',
    basePrice: 185,
    image: '/src/assets/images/shawarma_spicy_jalapeno_1795862639665.jpg',
    customizable: true,
  },
  {
    id: 'lyulya-lavash',
    category: 'grill',
    categoryLabel: 'Люля та гриль',
    name: 'Люля-кебаб у лаваші з вугілля',
    description:
      'Свіжоприготований рублений кебаб із яловичини та курятини, запечений на шампурі, з цибулею в сумаху, зеленню та томатним соусом.',
    baseWeight: 380,
    unit: 'г',
    basePrice: 195,
    image: '/src/assets/images/lyulya_kebab_lavash_1795862640217.jpg',
    customizable: true,
    highlightNote: 'Із шампура',
  },
  {
    id: 'cheese-grill',
    category: 'grill',
    categoryLabel: 'Люля та гриль',
    name: 'Сирна на грилі (сулугуні + бринза)',
    description:
      'Хрусткий лаваш з мангалу, начинений фермерським сулугуні, одеською бринзою, томатами, кропом та часниковим соусом.',
    baseWeight: 340,
    unit: 'г',
    basePrice: 155,
    artworkId: 'cheese-grill',
    customizable: true,
  },
  {
    id: 'suluguni-sticks',
    category: 'snacks',
    categoryLabel: 'Снеки',
    name: 'Лаваш із сулугуні та зеленню',
    description:
      'Підрум’янений на решітці трикутник із тонкого лаваша, тягучий сир сулугуні, петрушка та свіжий томат. Ідеально до чаю чи айрану.',
    baseWeight: 230,
    unit: 'г',
    basePrice: 115,
    artworkId: 'suluguni-sticks',
    customizable: false,
  },
  {
    id: 'fries-smoke',
    category: 'snacks',
    categoryLabel: 'Снеки',
    name: 'Картопля з копченою паприкою',
    description:
      'Хрусткі дольки, посипані копченою паприкою та сушеним часником. Подаємо з порцією фірмового часникового соусу.',
    baseWeight: 200,
    unit: 'г',
    basePrice: 85,
    artworkId: 'fries-smoke',
    customizable: false,
  },
  {
    id: 'ayran-homemade',
    category: 'drinks',
    categoryLabel: 'Напої',
    name: 'Домашній айран із зеленню',
    description:
      'Прохолодний освіжаючий айран власного приготування з дрібкою морської солі та свіжим кропом.',
    baseWeight: 400,
    unit: 'мл',
    basePrice: 55,
    artworkId: 'ayran-homemade',
    customizable: false,
  },
  {
    id: 'lemonade-mint',
    category: 'drinks',
    categoryLabel: 'Напої',
    name: 'Лимонад м’ята та лимон',
    description:
      'Натуральний цитрусовий лимонад із соком свіжого лимона, м’ятою та колотим льодом — рятує після гострої шаурми.',
    baseWeight: 400,
    unit: 'мл',
    basePrice: 65,
    artworkId: 'lemonade-mint',
    customizable: false,
  },
  {
    id: 'coffee-americano',
    category: 'drinks',
    categoryLabel: 'Напої',
    name: 'Кава американо з собою',
    description:
      'Свіжозварена стовідсоткова арабіка середнього обсмажування — зручно взяти в дорогу разом із теплим лавашем.',
    baseWeight: 220,
    unit: 'мл',
    basePrice: 50,
    artworkId: 'coffee-americano',
    customizable: false,
  },
];

export const NEIGHBOR_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Олександр Коваленко',
    street: 'вул. Шишкіна',
    quote:
      'Нарешті на Вузовському з’явилася шаурма не з електровертіла, а зі справжнім запахом димку. Беру «Одеську XL» після роботи — лаваш хрусткий, м’яса не шкодують.',
    dishNote: 'Замовляє: Одеська XL з сулугуні',
  },
  {
    id: 'rev-2',
    author: 'Марина Ткаченко',
    street: 'ЖК «Вузовський»',
    quote:
      'Зручно зателефонувати чи оформити замовлення на сайті дорогою додому — за 7–10 хвилин усе вже тепле в пакеті, жодної черги під віконцем.',
    dishNote: 'Замовляє: Класична з куркою + айран',
  },
  {
    id: 'rev-3',
    author: 'Дмитро Савченко',
    street: 'Люстдорфська дорога',
    quote:
      'Раніше їздили по люля у центр, тепер беремо тут. Телятина соковита, часниковий соус без зайвого майонезу, а порції вистачає до вечора.',
    dishNote: 'Замовляє: Люля-кебаб у лаваші',
  },
];

export const STORE_INFO = {
  brandName: 'Мангал на Вузовському',
  city: 'Одеса',
  district: 'мікрорайон Вузовський',
  address: 'вул. Шишкіна, 48А',
  landmark: 'кут із Люстдорфською дорогою, навпроти скверу',
  hours: 'Щодня з 10:00 до 22:00',
  prepTime: '7–10 хв',
  phoneDisplay: '+38 (067) 482-19-35',
  phoneHref: 'tel:+380674821935',
  deliveryFee: 45,
  freeDeliveryThreshold: 500,
  telegramUrl: 'https://t.me/',
  instagramUrl: 'https://instagram.com/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=вулиця+Шишкіна+48А+Одеса',
};

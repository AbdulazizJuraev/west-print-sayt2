'use strict';

/*
 * Mahsulot sahifalari (Google/Yandex uchun alohida sahifa): vizitka.html, flayer.html, ...
 * build-ru.js shulardan public/<slug> (o'zbekcha) va public/ru/<slug> (ruscha) yasaydi.
 *
 * Faqat haqiqiy ma'lumot yozing: narx — West Print bergan narx, turlari — saytdagi
 * mahsulotlar ro'yxati va West Print narxnomasidan.
 */
module.exports = [
  {
    slug: 'vizitka.html',
    image: 'images/portfolio/vizitka-2.webp',
    price: { value: 500, unit: 'piece', qty: 5000 },
    uz: {
      title: "Vizitka chop etish Toshkentda — 500 so'mdan | West Print",
      desc: "Vizitka tayyorlash Toshkentda: oddiy, laminatsiyali, barxat, plastik, shaffof va NFC vizitkalar. 5 000 dona tirajda 500 so'mdan. Dizayn yordami.",
      crumb: 'Vizitka',
      h1: 'Vizitka chop etish Toshkentda',
      lead: "Kompaniya va shaxsiy vizitkalar — maketdan tayyor mahsulotgacha. Tayyor maketingizni yuboring yoki dizaynni biz bilan birga tayyorlang.",
      priceText: "500 so'mdan",
      priceNote: '1 dona uchun · 5 000 dona tirajda',
      kindsTitle: 'Qanday vizitkalar tayyorlaymiz',
      kinds: [
        ["Glans yoki mat qog'ozda", "Eng ko'p buyurtma qilinadigan klassik vizitka."],
        ['Laminatsiyali', "Glans yoki mat qattiq laminat — vizitka uzoq yuradi, ishqalanmaydi."],
        ['Barxat (Touch cover)', "Qo'lga yoqimli baxmal yuza — premium ko'rinish uchun."],
        ['Plastik vizitka', '54×86 mm, bank kartasi kabi pishiq.'],
        ['Shaffof vizitka', "Shaffof plastikda UV bosma — e'tiborni darhol tortadi."],
        ['NFC vizitka', "Telefonga tekkizilsa kontaktlaringiz yoki saytingiz ochiladi."]
      ]
    },
    ru: {
      title: 'Печать визиток в Ташкенте — от 500 сум | West Print',
      desc: 'Изготовление визиток в Ташкенте: обычные, ламинированные, бархатные, пластиковые, прозрачные и NFC-визитки. От 500 сум при тираже 5 000 шт. Помощь с дизайном.',
      crumb: 'Визитки',
      h1: 'Печать визиток в Ташкенте',
      lead: 'Корпоративные и личные визитки — от макета до готового тиража. Пришлите готовый макет или подготовим дизайн вместе.',
      priceText: 'от 500 сум',
      priceNote: 'за 1 шт · при тираже 5 000 шт',
      kindsTitle: 'Какие визитки мы делаем',
      kinds: [
        ['На глянцевой или матовой бумаге', 'Классическая визитка — самый популярный вариант.'],
        ['С ламинацией', 'Глянцевый или матовый твёрдый ламинат — визитка дольше служит и не истирается.'],
        ['Бархатные (Touch cover)', 'Приятная на ощупь бархатистая поверхность для премиального вида.'],
        ['Пластиковые', '54×86 мм, прочные, как банковская карта.'],
        ['Прозрачные', 'УФ-печать на прозрачном пластике — сразу привлекает внимание.'],
        ['NFC-визитки', 'Прикоснитесь телефоном — откроются ваши контакты или сайт.']
      ]
    }
  },
  {
    slug: 'flayer.html',
    image: 'images/portfolio/menyu-2.webp',
    price: { value: 800000, unit: 'run', qty: 3000 },
    uz: {
      title: "Flayer chop etish Toshkentda — 3 000 dona 800 000 so'm | West Print",
      desc: "Flayer va listovka tayyorlash Toshkentda: aksiya, menyu va reklama uchun. 3 000 dona tiraj — 800 000 so'm. Dizayn yordami.",
      crumb: 'Flayer',
      h1: 'Flayer chop etish Toshkentda',
      lead: "Aksiya, menyu, tadbir va reklama uchun flayer va listovkalar — kichik va katta tirajlarda.",
      priceText: "800 000 so'm",
      priceNote: '3 000 dona tiraj uchun',
      kindsTitle: 'Qanday flayerlar tayyorlaymiz',
      kinds: [
        ['Yevroflayer 99×210 mm', "Eng qulay format — qo'lga berish va stendga qo'yish uchun."],
        ['Listovka A5 (148×210 mm)', "Ko'proq ma'lumot sig'adigan varaq."],
        ['Menyu-flayer', "Kafe va restoranlar uchun yengil menyu."],
        ["Dorxenger (eshik ilgichi)", "Eshik tutqichiga ilinadigan reklama — uyma-uy tarqatish uchun."]
      ]
    },
    ru: {
      title: 'Печать флаеров в Ташкенте — 3 000 шт за 800 000 сум | West Print',
      desc: 'Изготовление флаеров и листовок в Ташкенте: для акций, меню и рекламы. Тираж 3 000 шт — 800 000 сум. Помощь с дизайном.',
      crumb: 'Флаеры',
      h1: 'Печать флаеров в Ташкенте',
      lead: 'Флаеры и листовки для акций, меню, мероприятий и рекламы — малыми и большими тиражами.',
      priceText: '800 000 сум',
      priceNote: 'за тираж 3 000 шт',
      kindsTitle: 'Какие флаеры мы делаем',
      kinds: [
        ['Евро-флаер 99×210 мм', 'Самый удобный формат — для раздачи и стоек.'],
        ['Листовка A5 (148×210 мм)', 'Лист, на который помещается больше информации.'],
        ['Флаер-меню', 'Лёгкое меню для кафе и ресторанов.'],
        ['Дорхенгер', 'Реклама на дверную ручку — для поквартирного распространения.']
      ]
    }
  },
  {
    slug: 'buklet.html',
    image: 'images/portfolio/katalog-3.webp',
    price: { value: 1800000, unit: 'run', qty: 3000 },
    uz: {
      title: "Buklet chop etish Toshkentda — 3 000 dona 1 800 000 so'm | West Print",
      desc: "Buklet va yevrobuklet tayyorlash Toshkentda: kompaniya, xizmat va mahsulotlar haqida. 3 000 dona tiraj — 1 800 000 so'm.",
      crumb: 'Buklet',
      h1: 'Buklet chop etish Toshkentda',
      lead: "Kompaniyangiz, xizmat va mahsulotlaringiz haqida buklet va yevrobukletlar — dizayndan tayyor tirajgacha.",
      priceText: "1 800 000 so'm",
      priceNote: '3 000 dona tiraj uchun',
      kindsTitle: 'Qanday bukletlar tayyorlaymiz',
      kinds: [
        ['Buklet 210×270 mm', "128–130 g bo'r qog'ozda, to'liq rangli bosma."],
        ['Yevrobuklet', "A4 varaq ikki marta buklanadi — 6 sahifa."],
        ['Katalog va broshyura', "Ko'p sahifali nashrlar — mahsulotlar ro'yxati uchun."]
      ]
    },
    ru: {
      title: 'Печать буклетов в Ташкенте — 3 000 шт за 1 800 000 сум | West Print',
      desc: 'Изготовление буклетов и евробуклетов в Ташкенте: о компании, услугах и продукции. Тираж 3 000 шт — 1 800 000 сум.',
      crumb: 'Буклеты',
      h1: 'Печать буклетов в Ташкенте',
      lead: 'Буклеты и евробуклеты о вашей компании, услугах и продукции — от дизайна до готового тиража.',
      priceText: '1 800 000 сум',
      priceNote: 'за тираж 3 000 шт',
      kindsTitle: 'Какие буклеты мы делаем',
      kinds: [
        ['Буклет 210×270 мм', 'Мелованная бумага 128–130 г, полноцветная печать.'],
        ['Евробуклет', 'Лист A4 с двумя фальцами — 6 полос.'],
        ['Каталоги и брошюры', 'Многостраничные издания для перечня продукции.']
      ]
    }
  },
  {
    slug: 'qogoz-paket.html',
    image: 'images/portfolio/paket-pont.webp',
    price: { value: 9000, unit: 'piece', qty: 500 },
    uz: {
      title: "Logotipli qog'oz paket Toshkentda — 9 000 so'mdan | West Print",
      desc: "Logotipli qog'oz va kraft paketlar tayyorlash Toshkentda: A5, A4 va boshqa o'lchamlar. 500 dona — 9 000 so'mdan (4 500 000 so'm).",
      crumb: "Qog'oz paket",
      h1: "Logotipli qog'oz paket Toshkentda",
      lead: "Do'kon, butik, kafe va kompaniyalar uchun brendli paketlar — logotipingiz bilan, siz tanlagan o'lchamda.",
      priceText: "9 000 so'mdan",
      priceNote: "1 dona uchun · 500 dona — 4 500 000 so'm",
      kindsTitle: 'Qanday paketlar tayyorlaymiz',
      kinds: [
        ["Qog'oz paket A5", "Kichik xaridlar, kosmetika va sovg'alar uchun."],
        ["Qog'oz paket A4", 'Vertikal yoki gorizontal — kiyim va hujjatlar uchun.'],
        ['Kraft paket', "Tabiiy jigarrang kraft qog'ozdan — eko uslub."],
        ['Shaffof paket', "Mahsulot ko'rinib turadigan paket."]
      ]
    },
    ru: {
      title: 'Бумажные пакеты с логотипом в Ташкенте — от 9 000 сум | West Print',
      desc: 'Изготовление бумажных и крафт-пакетов с логотипом в Ташкенте: A5, A4 и другие размеры. 500 шт — от 9 000 сум (4 500 000 сум).',
      crumb: 'Бумажные пакеты',
      h1: 'Бумажные пакеты с логотипом в Ташкенте',
      lead: 'Брендированные пакеты для магазинов, бутиков, кафе и компаний — с вашим логотипом и в нужном размере.',
      priceText: 'от 9 000 сум',
      priceNote: 'за 1 шт · 500 шт — 4 500 000 сум',
      kindsTitle: 'Какие пакеты мы делаем',
      kinds: [
        ['Бумажный пакет A5', 'Для небольших покупок, косметики и подарков.'],
        ['Бумажный пакет A4', 'Вертикальный или горизонтальный — для одежды и документов.'],
        ['Крафт-пакет', 'Из натуральной коричневой крафт-бумаги — эко-стиль.'],
        ['Прозрачный пакет', 'Пакет, в котором виден товар.']
      ]
    }
  },
  {
    "slug": "banner.html",
    "image": "images/products/banner.webp",
    "uz": {
      "title": "Banner chop etish Toshkentda — roll-up, press-devor | West Print",
      "desc": "Banner tayyorlash Toshkentda: oddiy va setkali banner, roll-up, X-banner, press-devor va pop-up stend. Narxni Telegramda hisoblab beramiz.",
      "crumb": "Banner",
      "h1": "Banner chop etish Toshkentda",
      "lead": "Do'kon, tadbir va ko'cha reklamasi uchun katta formatli bosma.",
      "priceText": "Narxi — so'rov bo'yicha",
      "priceNote": "o'lcham va tirajga qarab hisoblanadi",
      "kindsTitle": "Qanday bannerlar tayyorlaymiz",
      "kinds": [
        [
          "Banner",
          "Ichki va tashqi reklama uchun katta formatli bosma."
        ],
        [
          "Setkali banner",
          "Shamol o'tkazadigan to'rsimon material."
        ],
        [
          "Roll-up",
          "Yig'ib olib yuriladigan stend — ko'rgazma va savdo nuqtalari uchun."
        ],
        [
          "X-banner (pauk)",
          "Yengil va tez o'rnatiladigan stend."
        ],
        [
          "Press-devor",
          "Tadbirlarda suratga tushish uchun brendli devor."
        ],
        [
          "Pop-up stend",
          "Taqdimot va ko'rgazmalar uchun yig'ma stend."
        ]
      ]
    },
    "ru": {
      "title": "Печать баннеров в Ташкенте — ролл-ап, пресс-волл | West Print",
      "desc": "Изготовление баннеров в Ташкенте: обычные и сетчатые баннеры, ролл-ап, X-баннер, пресс-волл и поп-ап стенды. Цену посчитаем в Telegram.",
      "crumb": "Баннеры",
      "h1": "Печать баннеров в Ташкенте",
      "lead": "Широкоформатная печать для магазинов, мероприятий и уличной рекламы.",
      "priceText": "Цена по запросу",
      "priceNote": "зависит от размера и тиража",
      "kindsTitle": "Какие баннеры мы делаем",
      "kinds": [
        [
          "Баннер",
          "Широкоформатная печать для внутренней и наружной рекламы."
        ],
        [
          "Баннерная сетка",
          "Сетчатый материал, пропускающий ветер."
        ],
        [
          "Ролл-ап",
          "Складной стенд для выставок и торговых точек."
        ],
        [
          "X-баннер (паук)",
          "Лёгкий стенд, который быстро устанавливается."
        ],
        [
          "Пресс-волл",
          "Брендированная стена для фото на мероприятиях."
        ],
        [
          "Поп-ап стенд",
          "Сборный стенд для презентаций и выставок."
        ]
      ]
    }
  },
  {
    "slug": "yorliq.html",
    "image": "images/products/yorliq-etiketka.webp",
    "uz": {
      "title": "Yorliq (etiketka) va stiker chop etish Toshkentda | West Print",
      "desc": "Mahsulot uchun yorliq, etiketka va stiker tayyorlash Toshkentda: rulonli yorliq, kiyim birkasi, logotipli skotch. Narxni Telegramda bilib oling.",
      "crumb": "Yorliq va stiker",
      "h1": "Yorliq va stiker chop etish Toshkentda",
      "lead": "Mahsulot qadog'ingiz uchun yorliq va brend belgilari.",
      "priceText": "Narxi — so'rov bo'yicha",
      "priceNote": "o'lcham va tirajga qarab hisoblanadi",
      "kindsTitle": "Qanday yorliqlar tayyorlaymiz",
      "kinds": [
        [
          "Yorliq (etiketka)",
          "Mahsulot qadoqlari uchun yorliqlar."
        ],
        [
          "Stiker",
          "Logotip va reklama uchun yopishqoq stikerlar."
        ],
        [
          "Rulonli yorliq",
          "Ko'p miqdorda yopishtirish uchun rulonda."
        ],
        [
          "Kiyim birkasi",
          "Brend nomi, o'lcham va narx bilan."
        ],
        [
          "Logotipli skotch",
          "Qadoqlarni brendingiz bilan yelimlash uchun."
        ]
      ]
    },
    "ru": {
      "title": "Печать этикеток и стикеров в Ташкенте | West Print",
      "desc": "Изготовление этикеток и стикеров в Ташкенте: рулонные этикетки, бирки для одежды, скотч с логотипом. Цену уточняйте в Telegram.",
      "crumb": "Этикетки и стикеры",
      "h1": "Печать этикеток и стикеров в Ташкенте",
      "lead": "Этикетки и брендовые знаки для упаковки вашей продукции.",
      "priceText": "Цена по запросу",
      "priceNote": "зависит от размера и тиража",
      "kindsTitle": "Какие этикетки мы делаем",
      "kinds": [
        [
          "Этикетки",
          "Этикетки для упаковки товаров."
        ],
        [
          "Стикеры",
          "Самоклеящиеся стикеры для логотипа и рекламы."
        ],
        [
          "Рулонные этикетки",
          "В рулоне — для массовой оклейки."
        ],
        [
          "Бирки для одежды",
          "С названием бренда, размером и ценой."
        ],
        [
          "Скотч с логотипом",
          "Чтобы запечатывать упаковку фирменной лентой."
        ]
      ]
    }
  },
  {
    "slug": "katalog.html",
    "image": "images/products/katalog.webp",
    "uz": {
      "title": "Katalog, broshyura va jurnal chop etish Toshkentda | West Print",
      "desc": "Katalog, broshyura va jurnal tayyorlash Toshkentda: mahsulotlaringiz va kompaniyangiz haqida ko'p sahifali nashrlar. Dizayn yordami.",
      "crumb": "Katalog",
      "h1": "Katalog va broshyura chop etish Toshkentda",
      "lead": "Mahsulot va xizmatlaringizni to'liq ko'rsatadigan ko'p sahifali nashrlar.",
      "priceText": "Narxi — so'rov bo'yicha",
      "priceNote": "o'lcham va tirajga qarab hisoblanadi",
      "kindsTitle": "Nimalar tayyorlaymiz",
      "kinds": [
        [
          "Katalog",
          "Mahsulotlar ro'yxati, rasmlari va ma'lumotlari."
        ],
        [
          "Broshyura",
          "Xizmat va kompaniya haqida ixcham kitobcha."
        ],
        [
          "Jurnal",
          "Korporativ va reklama jurnallari."
        ],
        [
          "Prays-list",
          "Narxlar ro'yxati — savdo va xizmatlar uchun."
        ],
        [
          "Menyu",
          "Kafe va restoranlar uchun menyu."
        ]
      ]
    },
    "ru": {
      "title": "Печать каталогов, брошюр и журналов в Ташкенте | West Print",
      "desc": "Изготовление каталогов, брошюр и журналов в Ташкенте: многостраничные издания о продукции и компании. Помощь с дизайном.",
      "crumb": "Каталоги",
      "h1": "Печать каталогов и брошюр в Ташкенте",
      "lead": "Многостраничные издания, которые подробно показывают ваши товары и услуги.",
      "priceText": "Цена по запросу",
      "priceNote": "зависит от размера и тиража",
      "kindsTitle": "Что мы делаем",
      "kinds": [
        [
          "Каталоги",
          "Перечень продукции с фото и описаниями."
        ],
        [
          "Брошюры",
          "Компактная книжка об услугах и компании."
        ],
        [
          "Журналы",
          "Корпоративные и рекламные журналы."
        ],
        [
          "Прайс-листы",
          "Списки цен для торговли и услуг."
        ],
        [
          "Меню",
          "Меню для кафе и ресторанов."
        ]
      ]
    }
  },
  {
    "slug": "tashqi-reklama.html",
    "image": "images/products/peshtaxta-vyveska.webp",
    "uz": {
      "title": "Vyveska, hajmli harflar, lightbox Toshkentda | West Print",
      "desc": "Tashqi reklama Toshkentda: peshtaxta (vyveska), hajmli harflar, lightbox, tablichka, vitrina bezagi va avtomobil brendlash.",
      "crumb": "Tashqi reklama",
      "h1": "Tashqi reklama va vyveska Toshkentda",
      "lead": "Do'koningiz va ofisingiz ko'chadan ko'rinib turishi uchun.",
      "priceText": "Narxi — so'rov bo'yicha",
      "priceNote": "o'lcham va tirajga qarab hisoblanadi",
      "kindsTitle": "Qanday ishlar bajaramiz",
      "kinds": [
        [
          "Peshtaxta (vyveska)",
          "Do'kon va ofis peshtoqi uchun."
        ],
        [
          "Hajmli harflar",
          "Fasad va interyer uchun hajmli yozuvlar."
        ],
        [
          "Lightbox",
          "Ichidan yoritiladigan reklama qutisi."
        ],
        [
          "Tablichka va ko'rsatkichlar",
          "Ofis va binolar uchun."
        ],
        [
          "Vitrina bezagi",
          "Vitrinaga plyonka va reklama bezagi."
        ],
        [
          "Avtomobil brendlash",
          "Xizmat mashinalariga reklama."
        ]
      ]
    },
    "ru": {
      "title": "Вывески, объёмные буквы, лайтбоксы в Ташкенте | West Print",
      "desc": "Наружная реклама в Ташкенте: вывески, объёмные буквы, лайтбоксы, таблички, оформление витрин и брендирование авто.",
      "crumb": "Наружная реклама",
      "h1": "Наружная реклама и вывески в Ташкенте",
      "lead": "Чтобы ваш магазин и офис было видно с улицы.",
      "priceText": "Цена по запросу",
      "priceNote": "зависит от размера и тиража",
      "kindsTitle": "Какие работы мы выполняем",
      "kinds": [
        [
          "Вывески",
          "Для фасадов магазинов и офисов."
        ],
        [
          "Объёмные буквы",
          "Надписи для фасада и интерьера."
        ],
        [
          "Лайтбоксы",
          "Рекламные короба с внутренней подсветкой."
        ],
        [
          "Таблички и указатели",
          "Для офисов и зданий."
        ],
        [
          "Оформление витрин",
          "Плёнка и рекламный декор витрин."
        ],
        [
          "Брендирование авто",
          "Реклама на служебных автомобилях."
        ]
      ]
    }
  },
  {
    "slug": "suvenir.html",
    "image": "images/products/krujka.webp",
    "uz": {
      "title": "Logotipli suvenir: krujka, ruchka, fleshka | West Print, Toshkent",
      "desc": "Logotipli suvenir va sovg'alar Toshkentda: krujka, ruchka, termos, fleshka, brelok, znachok va sovg'a to'plamlari.",
      "crumb": "Suvenirlar",
      "h1": "Logotipli suvenirlar Toshkentda",
      "lead": "Xodimlar, mijozlar va hamkorlar uchun brendingiz tushirilgan sovg'alar.",
      "priceText": "Narxi — so'rov bo'yicha",
      "priceNote": "o'lcham va tirajga qarab hisoblanadi",
      "kindsTitle": "Qanday suvenirlar tayyorlaymiz",
      "kinds": [
        [
          "Krujka va termos",
          "Logotip tushirilgan idishlar."
        ],
        [
          "Ruchka va qalam",
          "Har kuni ishlatiladigan arzon reklama."
        ],
        [
          "Fleshka",
          "Logotipli USB fleshkalar."
        ],
        [
          "Brelok, magnit, znachok",
          "Aksiya va tadbirlar uchun mayda suvenirlar."
        ],
        [
          "Sovg'a to'plami",
          "Bayram va hamkorlar uchun tayyor to'plam."
        ]
      ]
    },
    "ru": {
      "title": "Сувениры с логотипом: кружки, ручки, флешки | West Print, Ташкент",
      "desc": "Сувениры и подарки с логотипом в Ташкенте: кружки, ручки, термосы, флешки, брелоки, значки и подарочные наборы.",
      "crumb": "Сувениры",
      "h1": "Сувениры с логотипом в Ташкенте",
      "lead": "Подарки с вашим брендом для сотрудников, клиентов и партнёров.",
      "priceText": "Цена по запросу",
      "priceNote": "зависит от размера и тиража",
      "kindsTitle": "Какие сувениры мы делаем",
      "kinds": [
        [
          "Кружки и термосы",
          "Посуда с логотипом."
        ],
        [
          "Ручки и карандаши",
          "Недорогая реклама на каждый день."
        ],
        [
          "Флешки",
          "USB-накопители с логотипом."
        ],
        [
          "Брелоки, магниты, значки",
          "Мелкие сувениры для акций и мероприятий."
        ],
        [
          "Подарочные наборы",
          "Готовые наборы к праздникам и для партнёров."
        ]
      ]
    }
  },
  {
    "slug": "kalendar.html",
    "image": "images/products/devoriy-kalendar.webp",
    "uz": {
      "title": "Kalendar chop etish Toshkentda — devoriy va stol | West Print",
      "desc": "Logotipli kalendarlar Toshkentda: devoriy (bir varaqli, kvartal, oylik) va stol kalendarlari. Narxni Telegramda hisoblab beramiz.",
      "crumb": "Kalendar",
      "h1": "Logotipli kalendar chop etish Toshkentda",
      "lead": "Brendingizni yil davomida ko'rsatib turadigan kalendarlar.",
      "priceText": "Narxi — so'rov bo'yicha",
      "priceNote": "o'lcham va tirajga qarab hisoblanadi",
      "kindsTitle": "Qanday kalendarlar tayyorlaymiz",
      "kinds": [
        [
          "Bir varaqli devoriy",
          "Butun yil bitta varaqda."
        ],
        [
          "Kvartal kalendar",
          "Uch oy birdaniga ko'rinadi — ofis uchun qulay."
        ],
        [
          "Oylik (varaqlanadigan)",
          "Har oy uchun alohida sahifa."
        ],
        [
          "Stol kalendari (domik)",
          "Ofis va mijoz stolida turadi."
        ]
      ]
    },
    "ru": {
      "title": "Печать календарей в Ташкенте — настенные и настольные | West Print",
      "desc": "Календари с логотипом в Ташкенте: настенные (листовые, квартальные, перекидные) и настольные. Цену посчитаем в Telegram.",
      "crumb": "Календари",
      "h1": "Печать календарей с логотипом в Ташкенте",
      "lead": "Календари, которые весь год напоминают о вашем бренде.",
      "priceText": "Цена по запросу",
      "priceNote": "зависит от размера и тиража",
      "kindsTitle": "Какие календари мы делаем",
      "kinds": [
        [
          "Листовые настенные",
          "Весь год на одном листе."
        ],
        [
          "Квартальные",
          "Видно сразу три месяца — удобно для офиса."
        ],
        [
          "Перекидные",
          "Отдельная страница на каждый месяц."
        ],
        [
          "Настольные домики",
          "Стоят на столе в офисе и у клиента."
        ]
      ]
    }
  }
];

// Hamma sahifalarda bir xil bo'limlar matni.
module.exports.common = {
  uz: {
    home: 'Bosh sahifa', services: 'Xizmatlar',
    order: "Telegram'da buyurtma berish",
    stepsTitle: 'Buyurtma qanday bajariladi',
    steps: [
      ['Murojaat', "Telegram orqali yozasiz: mahsulot, miqdor va muddat."],
      ['Narx va maket', "Narx va muddatni aytamiz, maketni tayyorlaymiz yoki sizniki bilan ishlaymiz."],
      ['Bosma', 'Maketni tasdiqlaganingizdan keyin chop etamiz.'],
      ['Topshirish', "O'zingiz olib ketasiz yoki kelishilgan holda yetkazib beramiz."]
    ],
    faqTitle: 'Savollar va javoblar',
    faq: [
      ['Qanday buyurtma berish mumkin?', "Telegram orqali biz bilan bog'laning — kerakli mahsulot va miqdorni ayting, biz narx va muddatni aytamiz."],
      ['Buyurtma qancha muddatda tayyor bo\'ladi?', "Muddat mahsulot turi va miqdoriga bog'liq — aniq muddatni operatorimiz buyurtmani tasdiqlashda aytadi."],
      ['Yetkazib berish xizmati bormi?', "Ha, kelishilgan holda yetkazib berish yoki o'zingiz olib ketishingiz mumkin."],
      ['Dizaynda yordam berasizlarmi?', "Ha, savolingiz bo'lsa operatorimiz bilan bog'laning — namunalar va dizayn bo'yicha maslahat beramiz."]
    ],
    note: "Aniq narx o'lcham, qog'oz va tirajga bog'liq — Telegram'da yozing, darrov hisoblab beramiz.",
    moreTitle: 'Boshqa mahsulotlar',
    allServices: 'Barcha 115 mahsulot →',
    address: "Toshkent, Muqimiy ko'chasi 100 · 09:00 — 19:00"
  },
  ru: {
    home: 'Главная', services: 'Услуги',
    order: 'Заказать в Telegram',
    stepsTitle: 'Как выполняется заказ',
    steps: [
      ['Заявка', 'Пишете в Telegram: продукция, количество и сроки.'],
      ['Цена и макет', 'Называем цену и срок, готовим макет или работаем с вашим.'],
      ['Печать', 'Печатаем после того, как вы утвердите макет.'],
      ['Выдача', 'Заберёте сами или доставим по договорённости.']
    ],
    faqTitle: 'Вопросы и ответы',
    faq: [
      ['Как оформить заказ?', 'Свяжитесь с нами в Telegram — назовите продукцию и количество, мы сообщим цену и сроки.'],
      ['Сколько времени занимает заказ?', 'Срок зависит от типа и количества продукции — точный срок озвучит оператор при подтверждении заказа.'],
      ['Есть ли доставка?', 'Да, по договорённости — доставим заказ или вы можете забрать его сами.'],
      ['Помогаете с дизайном?', 'Да, свяжитесь с оператором — предоставим образцы и поможем с дизайном.']
    ],
    note: 'Точная цена зависит от размера, бумаги и тиража — напишите в Telegram, сразу посчитаем.',
    moreTitle: 'Другая продукция',
    allServices: 'Все 115 видов продукции →',
    address: 'Ташкент, ул. Мукими, 100 · 09:00 — 19:00'
  }
};

/* ==========================================================================
   NEW YEAR FASHION — 120 TA NOYOB MAHSULOT VA TO‘LIQ E-COMMERCE LOGIKASI
   ========================================================================== */

// Har bir kategoriya va ichki bo'lim uchun realistik studiya modellari rasmlari
const IMAGE_POOLS = {
    women: {
        "Qishki kurtkalar": [
            "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=700&q=80"
        ],
        "Palto": [
            "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=80"
        ],
        "Ko‘ylaklar": [
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=80"
        ],
        "Sviterlar": [
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=80"
        ],
        "Shimlar": [
            "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=700&q=80"
        ],
        "Jinsi shimlar": [
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80"
        ],
        "Kostyumlar": [
            "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=700&q=80"
        ],
        "Yubkalar": [
            "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1592301933927-35b597393c0a?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1577900232427-18219b9166a0?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=700&q=80"
        ],
        "Sharf va qo‘lqoplar": [
            "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1545594861-3bef43ff2fc8?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=700&q=80"
        ],
        "Yangi yil liboslari": [
            "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=700&q=80"
        ]
    },
    men: {
        "Qishki kurtkalar": [
            "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1520975661595-6453be3f7070?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=700&q=80"
        ],
        "Klassik kostyumlar": [
            "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=700&q=80"
        ],
        "Sviterlar": [
            "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=700&q=80"
        ],
        "Hoodie": [
            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?auto=format&fit=crop&w=700&q=80"
        ],
        "Futbolkalar": [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=80"
        ],
        "Shimlar": [
            "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=80"
        ],
        "Jinsi shimlar": [
            "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1555689502-c4b22d76c56f?auto=format&fit=crop&w=700&q=80"
        ],
        "Sport kiyimlari": [
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80"
        ],
        "Qishki poyabzallar": [
            "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=700&q=80"
        ],
        "Shapka va qo‘lqoplar": [
            "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1510598969022-c4c6c5d05769?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1545594861-3bef43ff2fc8?auto=format&fit=crop&w=700&q=80"
        ]
    },
    kids: {
        "Bolalar kurtkalari": [
            "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=700&q=80"
        ],
        "Qiz bolalar ko‘ylaklari": [
            "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1621452773781-0f992fd195dc?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=700&q=80"
        ],
        "O‘g‘il bolalar kostyumlari": [
            "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80"
        ],
        "Sviterlar": [
            "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80"
        ],
        "Qishki kombinezonlar": [
            "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=700&q=80"
        ],
        "Yangi yil kiyimlari": [
            "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1621452773781-0f992fd195dc?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=80"
        ],
        "Bolalar oyoq kiyimlari": [
            "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"
        ],
        "Shapkalar va qo‘lqoplar": [
            "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=700&q=80",
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=80"
        ]
    }
};

// Rang kodlari xaritasi
const COLOR_HEX = {
    "Qora": "#18181B",
    "Qizil": "#B81D24",
    "Yashil": "#0F4C3A",
    "Oq": "#F8FAFC",
    "Oltin": "#D4AF37",
    "Ko‘k": "#1E3A8A",
    "Jigarrang": "#6B4423",
    "Kulrang": "#64748B"
};

// 120 ta noyob mahsulotni shakllantirish bazasi
const CATALOG_BLUEPRINT = [
    // ================= AYOLLAR UCHUN (45 TA) =================
    { cat: "women", sub: "Qishki kurtkalar", names: [
        "Qizil baxmal qishki kurtka 'Santa Luxe'",
        "Oq parqushli uzun kurtka 'Snow Queen'",
        "Yashil zumrad rangli issiq kurtka 'Emerald Frost'",
        "Qora laklangan zamonaviy kurtka 'Midnight Star'",
        "Oltin tugmali qishki kurtka 'Golden Winter'"
    ], basePrice: 890000 },
    { cat: "women", sub: "Palto", names: [
        "Klassik jun palto 'Milano Red'",
        "Oq kashmir palto 'Winter Palace'",
        "Qora belbog‘li uzun palto 'Vogue Noir'",
        "Yashil xaki uslubidagi palto 'Forest Chic'",
        "Oltin bezakli premium palto 'Royal Velvet'"
    ], basePrice: 1250000 },
    { cat: "women", sub: "Ko‘ylaklar", names: [
        "Yangi yil kechasi uchun qizil atlas ko‘ylak",
        "Oltin yaltiroq midi ko‘ylak 'Champagne'",
        "Qora baxmal kokteyl ko‘ylagi 'Elegance'",
        "Zumrad yashil uzun oqshom ko‘ylagi",
        "Oq dantelli bayram ko‘ylagi 'Snowflake'"
    ], basePrice: 680000 },
    { cat: "women", sub: "Sviterlar", names: [
        "Qor parchalari naqshli bayram sviteri",
        "Oq baland yoqali kashmir sviter",
        "Qizil junli issiq oversize sviter",
        "Yashil archa bezakli trikotaj sviter"
    ], basePrice: 340000 },
    { cat: "women", sub: "Shimlar", names: [
        "Qora klassik keng bichimli shim",
        "Oq junli qishki klassik shim",
        "Yashil baxmal bayramona shim",
        "Qizil baland belli ofis va kecha shimi"
    ], basePrice: 410000 },
    { cat: "women", sub: "Jinsi shimlar", names: [
        "To‘q ko‘k issiq astarli jinsi shim",
        "Qora slim-fit qishki jinsi shim",
        "Oq mom-fit zamonaviy jinsi",
        "Kulrang vintage uslubidagi jinsi shim"
    ], basePrice: 390000 },
    { cat: "women", sub: "Kostyumlar", names: [
        "Qizil ikki qismli bayram kostyumi",
        "Qora smoking uslubidagi ayollar kostyumi",
        "Oq tvid matoli klassik kostyum",
        "Yashil baxmal pidjak va shim to‘plami"
    ], basePrice: 980000 },
    { cat: "women", sub: "Yubkalar", names: [
        "Oltin plisse bayramona midi yubka",
        "Qora charmdan tikilgan zamonaviy yubka",
        "Qizil katakli junli qishki yubka",
        "Oq atlas oqshom yubkasi"
    ], basePrice: 320000 },
    { cat: "women", sub: "Sharf va qo‘lqoplar", names: [
        "Qizil kashmir sharf va qo‘lqop sovg‘a to‘plami",
        "Oq mo‘ynali nafis qo‘lqop va sharf",
        "Yashil va oltin naqshli qishki sharf to‘plami",
        "Qora charm qo‘lqop va junli sharf"
    ], basePrice: 195000, isGift: true },
    { cat: "women", sub: "Yangi yil liboslari", names: [
        "Qirollik qizil baxmal Yangi yil libosi",
        "Oltin payetkali bayram shousi libosi",
        "Zumrad yashil shoyi Yangi yil to‘plami",
        "Oq parqush bezakli qishki ertak libosi",
        "Qora va oltin uyg‘unligidagi gala libos"
    ], basePrice: 1150000, isGift: true },

    // ================= ERKAKLAR UCHUN (45 TA) =================
    { cat: "men", sub: "Qishki kurtkalar", names: [
        "Qora qalin parqushli qishki parka 'Arctic Pro'",
        "To‘q yashil suv o‘tkazmas qishki kurtka",
        "Qizil sport-klassik qishki kurtka 'Alpine'",
        "Jigarrang charm qishki dublyonka kurtka",
        "Kulrang issiq kapushonli kurtka 'Nordic'"
    ], basePrice: 960000 },
    { cat: "men", sub: "Klassik kostyumlar", names: [
        "Qora uch qismli smoking kostyum 'Royal Gala'",
        "To‘q yashil baxmal bayram pidjak-kostyumi",
        "To‘q ko‘k italyan junli klassik kostyum",
        "Kulrang katakli zamonaviy biznes kostyum",
        "Qora oltin tugmali kechki tantana kostyumi"
    ], basePrice: 1450000 },
    { cat: "men", sub: "Sviterlar", names: [
        "Qizil Yangi yil bug‘usi naqshli sviter",
        "Qora merinos junidan to‘qilgan sviter",
        "Oq baland yoqali qishki sviter",
        "Yashil klassik V-yoqali jun sviter"
    ], basePrice: 380000, isGift: true },
    { cat: "men", sub: "Hoodie", names: [
        "Qora flisli issiq qishki hoodie",
        "Qizil bayramona printli oversize hoodie",
        "Yashil minimalist premium hoodie",
        "Kulrang qalin paxtali kapushonli tolstovka"
    ], basePrice: 350000 },
    { cat: "men", sub: "Futbolkalar", names: [
        "Oq premium paxtali bazaviy futbolka",
        "Qora oltin logotipli bayram futbolkasi",
        "Yashil polo yoqali klassik futbolka",
        "Qizil Yangi yil kolleksiyasi futbolkasi"
    ], basePrice: 185000 },
    { cat: "men", sub: "Shimlar", names: [
        "Qora junli issiq klassik shim",
        "Kulrang chinos uslubidagi qishki shim",
        "Jigarrang korduroy zamonaviy shim",
        "To‘q ko‘k klassik ofis shimi"
    ], basePrice: 430000 },
    { cat: "men", sub: "Jinsi shimlar", names: [
        "Qora flis astarli qishki jinsi shim",
        "To‘q ko‘k klassik to‘g‘ri bichimli jinsi",
        "Kulrang zamonaviy slim jinsi shim",
        "Ko‘k vintage uslubidagi qalin jinsi"
    ], basePrice: 420000 },
    { cat: "men", sub: "Sport kiyimlari", names: [
        "Qora qishki issiq sport kostyumi",
        "Yashil va qora termal sport to‘plami",
        "Kulrang yugurish va mashg‘ulot kostyumi",
        "Qizil bayramona sport-casual to‘plam"
    ], basePrice: 590000 },
    { cat: "men", sub: "Qishki poyabzallar", names: [
        "Qora tabiiy charm va mo‘ynali botinka",
        "Jigarrang zamsh qishki chelsi poyabzali",
        "Qora klassik laklangan bayram tuflisi",
        "Kulrang tog‘ va qor uchun issiq krossovka"
    ], basePrice: 780000 },
    { cat: "men", sub: "Shapka va qo‘lqoplar", names: [
        "Qora kashmir shapka, sharf va qo‘lqop to‘plami",
        "Yashil junli qishki shapka va qo‘lqop",
        "Jigarrang tabiiy charm qo‘lqop va sharf",
        "Qizil va oq naqshli Yangi yil shapka to‘plami"
    ], basePrice: 210000, isGift: true },

    // ================= BOLALAR UCHUN (30 TA) =================
    { cat: "kids", sub: "Bolalar kurtkalari", names: [
        "Qizil kapushonli issiq bolalar kurtkasi",
        "Yashil qor o‘yinlari uchun suv o‘tkazmas kurtka",
        "Oq mo‘ynali qizaloqlar qishki kurtkasi",
        "Ko‘k yulduzchali o‘g‘il bolalar kurtkasi"
    ], basePrice: 520000 },
    { cat: "kids", sub: "Qiz bolalar ko‘ylaklari", names: [
        "Qizil baxmal malikalar Yangi yil ko‘ylagi",
        "Oltin yaltiroq tul yubkali bayram ko‘ylagi",
        "Oq qor parchasimon ertak ko‘ylagi",
        "Yashil atlas bantli bayramona ko‘ylak"
    ], basePrice: 440000, isGift: true },
    { cat: "kids", sub: "O‘g‘il bolalar kostyumlari", names: [
        "Qora babochkali kichik jentlmen kostyumi",
        "Yashil katakli bayram pidjak va shim to‘plami",
        "Qizil jiletli Yangi yil tantana kostyumi",
        "Ko‘k klassik maktab va bayram kostyumi"
    ], basePrice: 490000 },
    { cat: "kids", sub: "Sviterlar", names: [
        "Qizil Santa va bug‘u rasmli bolalar sviteri",
        "Oq yumshoq junli qishki bolalar sviteri",
        "Yashil archa bezakli bayram sviteri"
    ], basePrice: 240000, isGift: true },
    { cat: "kids", sub: "Qishki kombinezonlar", names: [
        "Qizil shamol va qordan himoyalovchi kombinezon",
        "Yashil issiq flis astarli qishki kombinezon",
        "Oq ayiqcha quloqli bolalar kombinezoni"
    ], basePrice: 610000 },
    { cat: "kids", sub: "Yangi yil kiyimlari", names: [
        "Qorbobo uslubidagi bolalar bayram libosi",
        "Qorqiz oq-oltin ertak libosi to‘plami",
        "Yashil elf bayramona kostyum to‘plami",
        "Qizil va oltin yulduzli Yangi yil pijamasi"
    ], basePrice: 360000, isGift: true },
    { cat: "kids", sub: "Bolalar oyoq kiyimlari", names: [
        "Qizil issiq mo‘ynali bolalar etigi",
        "Qora charmdan tikilgan bayram tuflisi",
        "Oq yaltiroq qizaloqlar bayram poyabzali",
        "Yashil qishki suv o‘tkazmas bolalar botinkasi"
    ], basePrice: 340000 },
    { cat: "kids", sub: "Shapkalar va qo‘lqoplar", names: [
        "Qizil pomponli shapka va qo‘lqop to‘plami",
        "Oq ayiqcha ko‘rinishidagi issiq shapka-sharf",
        "Yashil naqshli bolalar qishki qo‘lqop to‘plami",
        "Oltin yulduzchali bayram shapka to‘plami"
    ], basePrice: 145000, isGift: true }
];

// 120 ta mahsulotni generatsiya qilish
function generateAllProducts() {
    const products = [];
    let idCounter = 101;
    const allColors = Object.keys(COLOR_HEX);

    CATALOG_BLUEPRINT.forEach((group) => {
        const imgList = IMAGE_POOLS[group.cat][group.sub];
        group.names.forEach((name, idx) => {
            const discountPercent = [15, 20, 25, 30, 35, 40, 45, 50][(idCounter + idx) % 8];
            const oldPrice = group.basePrice + (idx * 35000);
            const newPrice = Math.round((oldPrice * (100 - discountPercent)) / 100 / 1000) * 1000;

            // Ranglar ro'yxatini mahsulot nomiga moslashtirish
            let colors = ["Qora", "Qizil", "Yashil", "Oq"];
            if (name.toLowerCase().includes("oltin")) colors = ["Oltin", "Qora", "Qizil"];
            else if (name.toLowerCase().includes("qizil")) colors = ["Qizil", "Qora", "Oq"];
            else if (name.toLowerCase().includes("yashil")) colors = ["Yashil", "Qora", "Oltin"];
            else if (name.toLowerCase().includes("oq")) colors = ["Oq", "Qizil", "Oltin"];
            else colors = [allColors[idx % allColors.length], "Qora", "Yashil"];

            const sizes = group.cat === "kids"
                ? ["3-4 yosh", "5-6 yosh", "7-8 yosh", "9-10 yosh"]
                : ["XS", "S", "M", "L", "XL"];

            const imageUrl = imgList[idx % imgList.length];

            products.push({
                id: `NYF-${idCounter}`,
                name: name,
                category: group.cat,
                categoryLabel: group.cat === "women" ? "Ayollar kiyimlari" : group.cat === "men" ? "Erkaklar kiyimlari" : "Bolalar kiyimlari",
                subcategory: group.sub,
                oldPrice: oldPrice,
                price: newPrice,
                discount: discountPercent,
                rating: (4.6 + ((idCounter % 5) * 0.1)).toFixed(1),
                reviewsCount: 18 + (idCounter % 75),
                sizes: sizes,
                colors: colors,
                image: imageUrl,
                isNew: idCounter % 3 === 0,
                isBestseller: idCounter % 2 === 0,
                isGift: Boolean(group.isGift || discountPercent >= 40),
                description: `${name} — NEW YEAR FASHION 2026–2027 qishki kolleksiyasining eksklyuziv modeli. Yuqori sifatli issiq mato, zamonaviy bichim va bayramona ko‘rinish sizga qulaylik hamda nafislik bag‘ishlaydi.`
            });

            idCounter++;
        });
    });

    return products;
}

const PRODUCTS = generateAllProducts();

/* ==========================================================================
   HOLAT (STATE) VA LOCALSTORAGE BOSHQARUVI
   ========================================================================== */
let cart = JSON.parse(localStorage.getItem("nyf_cart")) || [];
let favorites = JSON.parse(localStorage.getItem("nyf_favorites")) || [];

let homeState = {
    tab: "all",
    search: "",
    category: "all",
    subcategory: "all",
    size: "all",
    color: "all",
    sort: "default",
    page: 1,
    perPage: 16
};

let catalogState = {
    mode: "women", // women, men, kids, sale
    subcategory: "all",
    size: "all",
    color: "all",
    sort: "default"
};

function saveState() {
    localStorage.setItem("nyf_cart", JSON.stringify(cart));
    localStorage.setItem("nyf_favorites", JSON.stringify(favorites));
    updateHeaderBadges();
}

function formatPrice(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

function showToast(message) {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast-msg";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 300);
    }, 2800);
}

/* ==========================================================================
   RASM FALLBACK MEXANIZMI (Buzilgan rasmlar uchun chiroyli SVG placeholder)
   ========================================================================== */
function handleImageError(imgElement, productName) {
    imgElement.onerror = null;
    const safeTitle = encodeURIComponent(productName.slice(0, 26));
    imgElement.src = `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='750' viewBox='0 0 600 750'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230F4C3A'/%3E%3Cstop offset='100%25' stop-color='%23121316'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='600' height='750' fill='url(%23g)'/%3E%3Crect x='24' y='24' width='552' height='702' fill='none' stroke='%23D4AF37' stroke-width='3' rx='16'/%3E%3Ctext x='300' y='320' font-size='68' text-anchor='middle' fill='%23D4AF37'%3E%F0%9F%8E%84%3C/text%3E%3Ctext x='300' y='395' font-family='Georgia, serif' font-size='26' font-weight='bold' text-anchor='middle' fill='%23FFFFFF'%3ENEW YEAR FASHION%3C/text%3E%3Ctext x='300' y='440' font-family='sans-serif' font-size='18' text-anchor='middle' fill='%23F3E5AB'%3E${safeTitle}%3C/text%3E%3C/svg%3E`;
}

/* ==========================================================================
   MAHSULOT KARTOCHKASI SHABLONI
   ========================================================================== */
function createProductCardHTML(product) {
    const isFav = favorites.includes(product.id);
    const defaultSize = product.sizes[0];
    const defaultColor = product.colors[0];

    const sizesHTML = product.sizes.map((size, i) => `
        <button type="button" class="size-pill ${i === 0 ? "active" : ""}" data-size="${size}">${size}</button>
    `).join("");

    const colorsHTML = product.colors.map((color, i) => `
        <span class="color-dot ${i === 0 ? "active" : ""}" 
              data-color="${color}" 
              title="${color}"
              style="background-color: ${COLOR_HEX[color] || "#333"};"></span>
    `).join("");

    return `
        <article class="product-card" data-id="${product.id}" data-selected-size="${defaultSize}" data-selected-color="${defaultColor}">
            <div class="product-img-wrap" onclick="openProductModal('${product.id}')">
                <div class="card-badges">
                    <span class="badge-discount">-${product.discount}%</span>
                    ${product.isNew ? '<span class="badge-new">YANGI</span>' : ""}
                </div>
                <button type="button" class="fav-toggle-btn ${isFav ? "active" : ""}" 
                        onclick="event.stopPropagation(); toggleFavorite('${product.id}')" 
                        title="Sevimlilarga qo‘shish">
                    <i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i>
                </button>
                <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="handleImageError(this, '${product.name.replace(/'/g, "")}')">
            </div>

            <div class="product-body">
                <span class="product-cat-label">${product.categoryLabel} • ${product.subcategory}</span>
                <h3 class="product-title" onclick="openProductModal('${product.id}')">${product.name}</h3>

                <div class="product-rating">
                    <span class="stars">★★★★★</span>
                    <strong>${product.rating}</strong>
                    <span class="text-muted">(${product.reviewsCount} sharh)</span>
                </div>

                <div class="product-prices">
                    <span class="new-price">${formatPrice(product.price)}</span>
                    <span class="old-price">${formatPrice(product.oldPrice)}</span>
                </div>

                <div class="card-selectors">
                    <div class="selector-row">
                        <span class="selector-label">O‘lcham:</span>
                        <div class="size-pills">${sizesHTML}</div>
                    </div>
                    <div class="selector-row">
                        <span class="selector-label">Rang:</span>
                        <div class="color-dots">${colorsHTML}</div>
                    </div>
                </div>

                <div class="card-actions">
                    <button type="button" class="btn-add-cart" onclick="addToCartFromCard('${product.id}', this)">
                        <i class="fa-solid fa-bag-shopping"></i> SAVATGA QO‘SHISH
                    </button>
                    <button type="button" class="btn-quick-view" onclick="openProductModal('${product.id}')" title="Batafsil ko‘rish">
                        <i class="fa-regular fa-eye"></i>
                    </button>
                </div>
            </div>
        </article>
    `;
}

// Kartochka ichidagi o'lcham va rang tanlash hodisalari
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("size-pill")) {
        const card = e.target.closest(".product-card, .modal-detail-box");
        if (!card) return;
        card.querySelectorAll(".size-pill").forEach(btn => btn.classList.remove("active"));
        e.target.classList.add("active");
        card.dataset.selectedSize = e.target.dataset.size;
    }

    if (e.target.classList.contains("color-dot")) {
        const card = e.target.closest(".product-card, .modal-detail-box");
        if (!card) return;
        card.querySelectorAll(".color-dot").forEach(dot => dot.classList.remove("active"));
        e.target.classList.add("active");
        card.dataset.selectedColor = e.target.dataset.color;
    }
});

/* ==========================================================================
   FILTRLASH VA SARALASH LOGIKASI (BOSH SAHIFA)
   ========================================================================== */
function populateSubcategoryFilter() {
    const catSelect = document.getElementById("filterCategory");
    const subSelect = document.getElementById("filterSubcategory");
    const chosenCat = catSelect.value;

    const relevant = chosenCat === "all"
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === chosenCat);

    const subs = [...new Set(relevant.map(p => p.subcategory))];
    subSelect.innerHTML = `<option value="all">Barcha bo‘limlar</option>` +
        subs.map(s => `<option value="${s}">${s}</option>`).join("");
}

function getFilteredHomeProducts() {
    let list = [...PRODUCTS];

    // Tab filtri
    if (homeState.tab === "discount") list = list.filter(p => p.discount >= 30);
    if (homeState.tab === "bestseller") list = list.filter(p => p.isBestseller);
    if (homeState.tab === "new") list = list.filter(p => p.isNew);
    if (homeState.tab === "gift") list = list.filter(p => p.isGift);

    // Qidiruv
    if (homeState.search.trim() !== "") {
        const q = homeState.search.toLowerCase();
        list = list.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.subcategory.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q)
        );
    }

    // Kategoriya va ichki bo'lim
    if (homeState.category !== "all") {
        list = list.filter(p => p.category === homeState.category);
    }
    if (homeState.subcategory !== "all") {
        list = list.filter(p => p.subcategory === homeState.subcategory);
    }

    // O'lcham
    if (homeState.size !== "all") {
        list = list.filter(p => p.sizes.includes(homeState.size));
    }

    // Rang
    if (homeState.color !== "all") {
        list = list.filter(p => p.colors.includes(homeState.color));
    }

    // Saralash
    if (homeState.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (homeState.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (homeState.sort === "discount") list.sort((a, b) => b.discount - a.discount);
    else if (homeState.sort === "popular") list.sort((a, b) => b.reviewsCount - a.reviewsCount);

    return list;
}

function renderHomeProducts() {
    const grid = document.getElementById("homeProductsGrid");
    const countText = document.getElementById("productsCountText");
    const pagination = document.getElementById("homePagination");

    const filtered = getFilteredHomeProducts();
    countText.textContent = `Jami ${filtered.length} ta mahsulot topildi`;

    const totalPages = Math.ceil(filtered.length / homeState.perPage) || 1;
    if (homeState.page > totalPages) homeState.page = 1;

    const start = (homeState.page - 1) * homeState.perPage;
    const paginatedItems = filtered.slice(start, start + homeState.perPage);

    if (paginatedItems.length === 0) {
        grid.innerHTML = `<div class="empty-state" style="grid-column: 1/-1;">
            <div class="empty-icon">🔍</div>
            <h3>Hech qanday mahsulot topilmadi</h3>
            <p>Qidiruv so‘zini yoki tanlangan filtrlarni o‘zgartirib ko‘ring.</p>
        </div>`;
        pagination.innerHTML = "";
        return;
    }

    grid.innerHTML = paginatedItems.map(createProductCardHTML).join("");

    // Sahifalash tugmalari
    let pagesHTML = "";
    for (let i = 1; i <= totalPages; i++) {
        pagesHTML += `<button class="page-btn ${i === homeState.page ? "active" : ""}" onclick="goToHomePage(${i})">${i}</button>`;
    }
    pagination.innerHTML = pagesHTML;
}

function goToHomePage(pageNum) {
    homeState.page = pageNum;
    renderHomeProducts();
    document.querySelector(".showcase-tabs").scrollIntoView({ behavior: "smooth" });
}

/* ==========================================================================
   KATALOG SAHIFALARI (AYOLLAR, ERKAKLAR, BOLALAR, CHEGIRMALAR)
   ========================================================================== */
function openCatalogPage(mode) {
    catalogState.mode = mode;
    catalogState.subcategory = "all";
    catalogState.size = "all";
    catalogState.color = "all";
    catalogState.sort = "default";

    document.getElementById("catFilterSize").value = "all";
    document.getElementById("catFilterColor").value = "all";
    document.getElementById("catSortSelect").value = "default";

    const titles = {
        women: { tag: "AYOLLAR KOLLEKSIYASI", title: "Ayollar Kiyimlari", sub: "Paltolar, bayram ko‘ylaklari, kurtkalar, sviterlar va aksessuarlar" },
        men: { tag: "ERKAKLAR KOLLEKSIYASI", title: "Erkaklar Kiyimlari", sub: "Klassik kostyumlar, qishki kurtkalar, sviterlar va poyabzallar" },
        kids: { tag: "BOLALAR KOLLEKSIYASI", title: "Bolalar Kiyimlari", sub: "Qishki kombinezonlar, bayram liboslari, kurtka va oyoq kiyimlar" },
        sale: { tag: "🔥 YANGI YIL AKSIYASI", title: "Yangi Yil Chegirmalari (-50% gacha)", sub: "Barcha kategoriyalar bo‘yicha eng katta bayram chegirmalari" }
    };

    const meta = titles[mode];
    document.getElementById("catalogTag").textContent = meta.tag;
    document.getElementById("catalogTitle").textContent = meta.title;
    document.getElementById("catalogSubtitle").textContent = meta.sub;

    // Ichki kategoriya tugmachalari
    const baseItems = mode === "sale"
        ? PRODUCTS.filter(p => p.discount >= 30)
        : PRODUCTS.filter(p => p.category === mode);

    const subcats = [...new Set(baseItems.map(p => p.subcategory))];
    const pillsContainer = document.getElementById("catalogSubcatPills");
    pillsContainer.innerHTML = `<button class="subcat-pill active" onclick="selectCatalogSubcat('all', this)">Barchasi (${baseItems.length})</button>` +
        subcats.map(s => `<button class="subcat-pill" onclick="selectCatalogSubcat('${s.replace(/'/g, "\\'")}', this)">${s}</button>`).join("");

    renderCatalogProducts();
}

function selectCatalogSubcat(sub, btn) {
    catalogState.subcategory = sub;
    document.querySelectorAll(".subcat-pill").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    renderCatalogProducts();
}

function renderCatalogProducts() {
    let list = catalogState.mode === "sale"
        ? PRODUCTS.filter(p => p.discount >= 30)
        : PRODUCTS.filter(p => p.category === catalogState.mode);

    if (catalogState.subcategory !== "all") {
        list = list.filter(p => p.subcategory === catalogState.subcategory);
    }
    if (catalogState.size !== "all") {
        list = list.filter(p => p.sizes.includes(catalogState.size));
    }
    if (catalogState.color !== "all") {
        list = list.filter(p => p.colors.includes(catalogState.color));
    }

    if (catalogState.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (catalogState.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (catalogState.sort === "discount") list.sort((a, b) => b.discount - a.discount);
    else if (catalogState.sort === "popular") list.sort((a, b) => b.reviewsCount - a.reviewsCount);

    document.getElementById("catalogCountText").textContent = `Ko‘rsatilmoqda: ${list.length} ta mahsulot`;
    const grid = document.getElementById("catalogProductsGrid");

    if (list.length === 0) {
        grid.innerHTML = `<div class="empty-state" style="grid-column: 1/-1;">
            <h3>Tanlangan parametrlar bo‘yicha mahsulot topilmadi</h3>
        </div>`;
        return;
    }

    grid.innerHTML = list.map(createProductCardHTML).join("");
}

/* ==========================================================================
   MAHSULOT BATAFSIL OYNASI (MODAL)
   ========================================================================== */
function openProductModal(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById("productModal");
    const body = document.getElementById("productModalBody");
    const isFav = favorites.includes(product.id);

    const sizesHTML = product.sizes.map((s, i) => `
        <button type="button" class="size-pill ${i === 0 ? "active" : ""}" data-size="${s}">${s}</button>
    `).join("");

    const colorsHTML = product.colors.map((c, i) => `
        <span class="color-dot ${i === 0 ? "active" : ""}" data-color="${c}" title="${c}" style="background:${COLOR_HEX[c] || "#222"}"></span>
    `).join("");

    body.innerHTML = `
        <div>
            <img src="${product.image}" alt="${product.name}" class="modal-product-img" onerror="handleImageError(this, '${product.name.replace(/'/g, "")}')">
        </div>
        <div class="modal-detail-box" data-selected-size="${product.sizes[0]}" data-selected-color="${product.colors[0]}">
            <span class="badge-discount">YANGI YIL CHEGIRMASI -${product.discount}%</span>
            <h2 style="font-size: 32px; margin: 12px 0;">${product.name}</h2>
            <p style="font-size: 13px; color: var(--color-muted); margin-bottom: 10px;">
                Artikul: <strong>${product.id}</strong> | Kategoriya: <strong>${product.categoryLabel} (${product.subcategory})</strong>
            </p>
            <div class="product-rating" style="margin-bottom: 16px;">
                <span class="stars">★★★★★</span>
                <strong>${product.rating}</strong> (${product.reviewsCount} ta mijoz bahosi)
            </div>
            <div class="product-prices" style="margin-bottom: 18px;">
                <span class="new-price" style="font-size: 26px;">${formatPrice(product.price)}</span>
                <span class="old-price" style="font-size: 16px;">${formatPrice(product.oldPrice)}</span>
            </div>
            <p style="margin-bottom: 20px; color: var(--color-text);">${product.description}</p>

            <div class="card-selectors" style="margin-bottom: 24px;">
                <div class="selector-row" style="justify-content: flex-start; gap: 16px;">
                    <span class="selector-label">O‘lcham tanlang:</span>
                    <div class="size-pills">${sizesHTML}</div>
                </div>
                <div class="selector-row" style="justify-content: flex-start; gap: 16px;">
                    <span class="selector-label">Rang tanlang:</span>
                    <div class="color-dots">${colorsHTML}</div>
                </div>
            </div>

            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                <button type="button" class="btn btn-primary" onclick="addToCartFromModal('${product.id}', this)">
                    <i class="fa-solid fa-bag-shopping"></i> Savatga qo‘shish
                </button>
                <button type="button" class="btn btn-outline-dark" onclick="toggleFavorite('${product.id}'); openProductModal('${product.id}')">
                    <i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i> ${isFav ? "Sevimlilarda" : "Sevimlilarga"}
                </button>
            </div>
        </div>
    `;

    modal.classList.add("open");
}

document.getElementById("closeProductModal").addEventListener("click", () => {
    document.getElementById("productModal").classList.remove("open");
});

/* ==========================================================================
   SAVATCHA VA SEVIMLILAR FUNKSIYALARI
   ========================================================================== */
function addToCart(productId, size, color) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = cart.findIndex(
        item => item.id === productId && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
        cart[existingIndex].qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            oldPrice: product.oldPrice,
            image: product.image,
            size: size,
            color: color,
            qty: 1
        });
    }

    saveState();
    showToast(`🎄 "${product.name}" (${size}, ${color}) savatchaga qo‘shildi!`);
}

function addToCartFromCard(productId, btn) {
    const card = btn.closest(".product-card");
    const size = card.dataset.selectedSize;
    const color = card.dataset.selectedColor;
    addToCart(productId, size, color);
}

function addToCartFromModal(productId, btn) {
    const box = btn.closest(".modal-detail-box");
    const size = box.dataset.selectedSize;
    const color = box.dataset.selectedColor;
    addToCart(productId, size, color);
    document.getElementById("productModal").classList.remove("open");
}

function toggleFavorite(productId) {
    const idx = favorites.indexOf(productId);
    const product = PRODUCTS.find(p => p.id === productId);

    if (idx > -1) {
        favorites.splice(idx, 1);
        showToast(`💔 "${product.name}" sevimlilardan olib tashlandi`);
    } else {
        favorites.push(productId);
        showToast(`❤️ "${product.name}" sevimlilarga saqlandi!`);
    }

    saveState();
    renderHomeProducts();
    if (document.getElementById("page-catalog").classList.contains("active")) {
        renderCatalogProducts();
    }
    if (document.getElementById("page-favorites").classList.contains("active")) {
        renderFavoritesPage();
    }
}

function updateHeaderBadges() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cartCountBadge").textContent = totalQty;
    document.getElementById("favCountBadge").textContent = favorites.length;
}

function renderFavoritesPage() {
    const grid = document.getElementById("favoritesGrid");
    const emptyState = document.getElementById("emptyFavoritesState");

    const favProducts = PRODUCTS.filter(p => favorites.includes(p.id));
    if (favProducts.length === 0) {
        grid.innerHTML = "";
        emptyState.style.display = "block";
        return;
    }

    emptyState.style.display = "none";
    grid.innerHTML = favProducts.map(createProductCardHTML).join("");
}

function renderCartPage() {
    const container = document.getElementById("cartItemsContainer");
    const layout = document.getElementById("cartContentLayout");
    const emptyState = document.getElementById("emptyCartState");

    if (cart.length === 0) {
        layout.style.display = "none";
        emptyState.style.display = "block";
        return;
    }

    layout.style.display = "grid";
    emptyState.style.display = "none";

    container.innerHTML = cart.map((item, idx) => `
        <div class="cart-item-row">
            <img src="${item.image}" alt="${item.name}" onerror="handleImageError(this, '${item.name.replace(/'/g, "")}')">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-meta">O‘lcham: <strong>${item.size}</strong> | Rang: <strong>${item.color}</strong></div>
                <div class="new-price">${formatPrice(item.price * item.qty)}</div>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="changeCartQty(${idx}, -1)">-</button>
                <span class="qty-value">${item.qty}</span>
                <button class="qty-btn" onclick="changeCartQty(${idx}, 1)">+</button>
            </div>
            <button class="remove-cart-btn" onclick="removeCartItem(${idx})" title="O‘chirish">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        </div>
    `).join("");

    const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
    const originalTotal = cart.reduce((sum, i) => sum + (i.oldPrice * i.qty), 0);
    const finalTotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    const saved = originalTotal - finalTotal;

    document.getElementById("summaryTotalQty").textContent = `${totalQty} dona`;
    document.getElementById("summaryOriginalPrice").textContent = formatPrice(originalTotal);
    document.getElementById("summaryDiscountSaved").textContent = `-${formatPrice(saved)}`;
    document.getElementById("summaryDeliveryFee").textContent = finalTotal >= 500000 ? "Bepul" : "30 000 so‘m";
    document.getElementById("summaryFinalPrice").textContent = formatPrice(finalTotal >= 500000 ? finalTotal : finalTotal + 30000);
}

function changeCartQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveState();
    renderCartPage();
}

function removeCartItem(index) {
    cart.splice(index, 1);
    saveState();
    renderCartPage();
    showToast("Mahsulot savatchadan o‘chirildi");
}

/* ==========================================================================
   BUYURTMA BERISH SAHIFASI VA TASDIQLASH
   ========================================================================== */
function renderCheckoutPage() {
    const listEl = document.getElementById("checkoutItemsList");
    const totalEl = document.getElementById("checkoutTotalAmount");

    if (cart.length === 0) {
        listEl.innerHTML = `<p style="color: var(--color-muted);">Savatchangiz bo‘sh. Avval mahsulot tanlang.</p>`;
        totalEl.textContent = "0 so‘m";
        return;
    }

    listEl.innerHTML = cart.map(item => `
        <div class="checkout-mini-item">
            <img src="${item.image}" alt="${item.name}">
            <div style="flex: 1;">
                <strong>${item.name}</strong>
                <div style="color: var(--color-muted);">${item.size}, ${item.color} × ${item.qty} dona</div>
            </div>
            <strong>${formatPrice(item.price * item.qty)}</strong>
        </div>
    `).join("");

    const finalTotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    const grandTotal = finalTotal >= 500000 ? finalTotal : finalTotal + 30000;
    totalEl.textContent = formatPrice(grandTotal);
}

document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (cart.length === 0) {
        showToast("⚠️ Buyurtma berish uchun avval savatchaga mahsulot qo‘shing!");
        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const payment = document.getElementById("paymentMethod").value;

    const finalTotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    const grandTotal = finalTotal >= 500000 ? finalTotal : finalTotal + 30000;
    const orderNumber = "NYF-" + Math.floor(100000 + Math.random() * 900000);

    document.getElementById("orderSuccessMessage").textContent =
        `Hurmatli ${name}, buyurtmangiz #${orderNumber} raqami bilan qabul qilindi! Operatorimiz tez orada ${phone} raqamiga qo‘ng‘iroq qiladi.`;

    document.getElementById("orderReceiptDetails").innerHTML = `
        <p><strong>Buyurtma raqami:</strong> #${orderNumber}</p>
        <p><strong>Mijoz:</strong> ${name}</p>
        <p><strong>Manzil:</strong> ${address}</p>
        <p><strong>To‘lov usuli:</strong> ${payment}</p>
        <p><strong>Jami summa:</strong> ${formatPrice(grandTotal)}</p>
    `;

    cart = [];
    saveState();
    e.target.reset();
    document.getElementById("orderSuccessModal").classList.add("open");
});

document.getElementById("closeSuccessModalBtn").addEventListener("click", () => {
    document.getElementById("orderSuccessModal").classList.remove("open");
    navigateToPage("home");
});

/* ==========================================================================
   SAHIFALARARO NAVIGATSIYA (SPA ROUTING)
   ========================================================================== */
function navigateToPage(pageName) {
    document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active"));
    document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));

    const activeNav = document.querySelector(`.nav-link[data-page="${pageName}"]`);
    if (activeNav) activeNav.classList.add("active");

    if (["women", "men", "kids", "sale"].includes(pageName)) {
        document.getElementById("page-catalog").classList.add("active");
        openCatalogPage(pageName);
    } else {
        const targetSection = document.getElementById(`page-${pageName}`);
        if (targetSection) targetSection.classList.add("active");

        if (pageName === "favorites") renderFavoritesPage();
        if (pageName === "cart") renderCartPage();
        if (pageName === "checkout") renderCheckoutPage();
    }

    document.getElementById("mainNav").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (e) => {
    const pageTrigger = e.target.closest("[data-page]");
    if (pageTrigger) {
        e.preventDefault();
        navigateToPage(pageTrigger.dataset.page);
    }
});

/* ==========================================================================
   HODISA TINGLOVCHILAR (EVENT LISTENERS)
   ========================================================================== */
function initEventListeners() {
    // Mobil menyu
    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
        document.getElementById("mainNav").classList.toggle("open");
    });

    // Global qidiruv
    const searchInput = document.getElementById("globalSearchInput");
    searchInput.addEventListener("input", (e) => {
        homeState.search = e.target.value;
        homeState.page = 1;
        if (!document.getElementById("page-home").classList.contains("active")) {
            navigateToPage("home");
        }
        renderHomeProducts();
    });

    document.getElementById("globalSearchBtn").addEventListener("click", () => {
        navigateToPage("home");
        document.querySelector(".showcase-tabs").scrollIntoView({ behavior: "smooth" });
    });

    // Bosh sahifa vitrina tablari
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            homeState.tab = btn.dataset.homeTab;
            homeState.page = 1;
            renderHomeProducts();
        });
    });

    // Bosh sahifa filtrlari
    document.getElementById("filterCategory").addEventListener("change", (e) => {
        homeState.category = e.target.value;
        homeState.subcategory = "all";
        homeState.page = 1;
        populateSubcategoryFilter();
        renderHomeProducts();
    });

    document.getElementById("filterSubcategory").addEventListener("change", (e) => {
        homeState.subcategory = e.target.value;
        homeState.page = 1;
        renderHomeProducts();
    });

    document.getElementById("filterSize").addEventListener("change", (e) => {
        homeState.size = e.target.value;
        homeState.page = 1;
        renderHomeProducts();
    });

    document.getElementById("filterColor").addEventListener("change", (e) => {
        homeState.color = e.target.value;
        homeState.page = 1;
        renderHomeProducts();
    });

    document.getElementById("sortSelect").addEventListener("change", (e) => {
        homeState.sort = e.target.value;
        homeState.page = 1;
        renderHomeProducts();
    });

    document.getElementById("resetFiltersBtn").addEventListener("click", () => {
        homeState = { tab: "all", search: "", category: "all", subcategory: "all", size: "all", color: "all", sort: "default", page: 1, perPage: 16 };
        document.getElementById("globalSearchInput").value = "";
        document.getElementById("filterCategory").value = "all";
        populateSubcategoryFilter();
        document.getElementById("filterSize").value = "all";
        document.getElementById("filterColor").value = "all";
        document.getElementById("sortSelect").value = "default";
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        document.querySelector('.tab-btn[data-home-tab="all"]').classList.add("active");
        renderHomeProducts();
    });

    // Katalog ichidagi filtrlar
    document.getElementById("catFilterSize").addEventListener("change", (e) => {
        catalogState.size = e.target.value;
        renderCatalogProducts();
    });
    document.getElementById("catFilterColor").addEventListener("change", (e) => {
        catalogState.color = e.target.value;
        renderCatalogProducts();
    });
    document.getElementById("catSortSelect").addEventListener("change", (e) => {
        catalogState.sort = e.target.value;
        renderCatalogProducts();
    });

    // Maxsus taklif tugmalari
    document.getElementById("filterGiftsBtn").addEventListener("click", () => {
        document.querySelector('.tab-btn[data-home-tab="gift"]').click();
        document.querySelector(".showcase-tabs").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("filterNewArrivalsBtn").addEventListener("click", () => {
        document.querySelector('.tab-btn[data-home-tab="new"]').click();
        document.querySelector(".showcase-tabs").scrollIntoView({ behavior: "smooth" });
    });

    // Savatcha tugmalari
    document.getElementById("proceedToCheckoutBtn").addEventListener("click", () => navigateToPage("checkout"));
    document.getElementById("clearCartBtn").addEventListener("click", () => {
        cart = [];
        saveState();
        renderCartPage();
        showToast("Savatcha tozalandi");
    });

    // Aloqa formasi
    document.getElementById("contactForm").addEventListener("submit", (e) => {
        e.preventDefault();
        e.target.reset();
        showToast("✅ Xabaringiz yuborildi! Tez orada javob beramiz.");
    });
}

/* ==========================================================================
   YANGI YIL QOR YOG'ISHI ANIMATSIYASI VA TAYMER
   ========================================================================== */
function initSnowfall() {
    const canvas = document.getElementById("snowCanvas");
    const ctx = canvas.getContext("2d");
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const flakes = Array.from({ length: 65 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 3.2 + 1.2,
        d: Math.random() * 1 + 0.4
    }));

    function drawSnow() {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
        ctx.beginPath();
        for (const f of flakes) {
            ctx.moveTo(f.x, f.y);
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        }
        ctx.fill();

        for (const f of flakes) {
            f.y += f.d;
            f.x += Math.sin(f.y * 0.015) * 0.5;
            if (f.y > height) {
                f.y = -5;
                f.x = Math.random() * width;
            }
        }
        requestAnimationFrame(drawSnow);
    }

    drawSnow();
}

function initNewYearCountdown() {
    const timerEl = document.getElementById("countdownTimer");
    function updateTimer() {
        const now = new Date();
        const nextYear = new Date(now.getFullYear() + 1, 0, 1);
        const diff = nextYear - now;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        timerEl.textContent = `${days}k : ${String(hours).padStart(2, "0")}s : ${String(mins).padStart(2, "0")}d : ${String(secs).padStart(2, "0")}son`;
    }
    updateTimer();
    setInterval(updateTimer, 1000);
}

/* ==========================================================================
   ILOVANI ISHGA TUSHIRISH
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    populateSubcategoryFilter();
    updateHeaderBadges();
    renderHomeProducts();
    initEventListeners();
    initSnowfall();
    initNewYearCountdown();
});
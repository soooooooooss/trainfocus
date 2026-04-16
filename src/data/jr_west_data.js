
// JR West Data
// Includes Seto-Ohashi Line, and potential Osaka/Kyoto area lines.

// Seto-Ohashi Line (Great Seto Bridge)
// Shared by JR West and JR Shikoku
// Range: Okayama (JR West) - Kojima (Boundary) - Sakaide/Utazu (JR Shikoku)
// NOTE: Actual Seto-Ohashi Line is 'Honshi-Bisan Line'.
// For game purposes, we link Okayama to Sakaide/Utazu.

export const JR_WEST_STATIONS = {
    // Okayama is the hub.
    // Coordinates for Okayama are in Sanyo Shinkansen (shinkansen_data.js).
    // We reference it by ID in routes.

    // Marine Liner Route Stations (Okayama - Takamatsu)
    // Chaya-machi is key junction.

    chayamachi: { id: 'chayamachi', name: 'Chayamachi', nameJp: '茶屋町', km: 14.9, lat: 34.5450, lng: 133.8230 }, // From Okayama
    kojima: { id: 'kojima', name: 'Kojima', nameJp: '児島', km: 27.8, lat: 34.4690, lng: 133.8050 }, // Boundary station

    // Seto Bridge Stations (Scenic) - typically express passes over, but logical nodes.
    // kaminosho: { ... } - local stations often skipped.
    // For this game, Kojima is the gateway.

    // Uno Line (Okayama - Uno) - 'Uno Port Line'
    uno: { id: 'uno', name: 'Uno', nameJp: '宇野', km: 32.8, lat: 34.4920, lng: 133.9550 },

    // JR Kobe Line / Kyoto Line / Biwako Line (Tokaido Main Line)
    // Hubs: Osaka, Kyoto (in Shinkansen/Kintetsu), Sannomiya (near Shin-Kobe)

    // Osaka Loop Line
    osaka: { id: 'osaka', name: 'Osaka', nameJp: '大阪', km: 0.0, lat: 34.7025, lng: 135.4960, transfer: ['tokaido_main_line', 'osaka_loop_line', 'hanwa_line', 'midosuji_line', 'thunderbird', 'umeda_m', 'osaka_umeda', 'hanshin_osaka_umeda'] },
    fukushima_osaka: { id: 'fukushima_osaka', name: 'Fukushima', nameJp: '福島', km: 1.0, lat: 34.6970, lng: 135.4870 },
    noda: { id: 'noda', name: 'Noda', nameJp: '野田', km: 2.4, lat: 34.6890, lng: 135.4750 },
    nishikujo: { id: 'nishikujo', name: 'Nishikujo', nameJp: '西九条', km: 3.6, lat: 34.6830, lng: 135.4670, transfer: ['sakurajima_line'] },
    bentencho: { id: 'bentencho', name: 'Bentencho', nameJp: '弁天町', km: 5.2, lat: 34.6700, lng: 135.4620, transfer: ['chuo_line_metro'] },
    taisho: { id: 'taisho', name: 'Taisho', nameJp: '大正', km: 7.0, lat: 34.6650, lng: 135.4800, transfer: ['nagahori_tsurumi_ryokuchi_line'] },
    ashiharabashi: { id: 'ashiharabashi', name: 'Ashiharabashi', nameJp: '芦原橋', km: 8.2, lat: 34.6590, lng: 135.4920 },
    imamiya: { id: 'imamiya', name: 'Imamiya', nameJp: '今宮', km: 8.8, lat: 34.6540, lng: 135.4930, transfer: ['yamatoji_line'] },
    shin_imamiya: { id: 'shin_imamiya', name: 'Shin-Imamiya', nameJp: '新今宮', km: 10.0, lat: 34.6500, lng: 135.5000, transfer: ['nankai_line', 'yamatoji_line'] },
    tennoji: { id: 'tennoji', name: 'Tennoji', nameJp: '天王寺', km: 11.0, lat: 34.6460, lng: 135.5140, transfer: ['hanwa_line', 'yamatoji_line', 'midosuji_line'] },
    teradacho: { id: 'teradacho', name: 'Teradacho', nameJp: '寺田町', km: 12.0, lat: 34.6480, lng: 135.5230 },
    momodani: { id: 'momodani', name: 'Momodani', nameJp: '桃谷', km: 13.2, lat: 34.6580, lng: 135.5290 },
    tsuruhashi: { id: 'tsuruhashi', name: 'Tsuruhashi', nameJp: '鶴橋', km: 14.0, lat: 34.6650, lng: 135.5300, transfer: ['kintetsu_nara_line'] },
    tamatsukuri: { id: 'tamatsukuri', name: 'Tamatsukuri', nameJp: '玉造', km: 14.9, lat: 34.6740, lng: 135.5320, transfer: ['nagahori_tsurumi_ryokuchi_line'] },
    morinomiya: { id: 'morinomiya', name: 'Morinomiya', nameJp: '森ノ宮', km: 15.8, lat: 34.6810, lng: 135.5340, transfer: ['chuo_line_metro'] },
    osakajokoen: { id: 'osakajokoen', name: 'Osakajokoen', nameJp: '大阪城公園', km: 16.7, lat: 34.6890, lng: 135.5340 },
    kyobashi: { id: 'kyobashi', name: 'Kyobashi', nameJp: '京橋', km: 17.5, lat: 34.6960, lng: 135.5340, transfer: ['keihan_main_line', 'tozai_line_jr'] },
    sakuranomiya: { id: 'sakuranomiya', name: 'Sakuranomiya', nameJp: '桜ノ宮', km: 19.3, lat: 34.7040, lng: 135.5210 },
    temma: { id: 'temma', name: 'Temma', nameJp: '天満', km: 20.1, lat: 34.7050, lng: 135.5110 },

    // Hanwa Line (Partial)
    wakayama: { id: 'wakayama', name: 'Wakayama', nameJp: '和歌山', km: 61.3, lat: 34.2260, lng: 135.1920, transfer: ['kinokuni_line'] },
    sakai_shi: { id: 'sakai_shi', name: 'Sakaishi', nameJp: '堺市', km: 8.8, lat: 34.5820, lng: 135.5020 },
    otori: { id: 'otori', name: 'Otori', nameJp: '鳳', km: 15.1, lat: 34.5360, lng: 135.4670 },
    izumi_fuchu: { id: 'izumi_fuchu', name: 'Izumi-Fuchu', nameJp: '和泉府中', km: 20.9, lat: 34.4880, lng: 135.4260 },
    higashi_kishiwada: { id: 'higashi_kishiwada', name: 'Higashi-Kishiwada', nameJp: '東岸和田', km: 26.6, lat: 34.4530, lng: 135.3940 },
    kumatori: { id: 'kumatori', name: 'Kumatori', nameJp: '熊取', km: 30.0, lat: 34.4070, lng: 135.3470 },
    hineno: { id: 'hineno', name: 'Hineno', nameJp: '日根野', km: 34.9, lat: 34.4070, lng: 135.3340, transfer: ['kansai_airport_line'] },

    // Yamatoji Line (Kansai Main Line: Kamo - JR Namba)
    kamo: { id: 'kamo', name: 'Kamo', nameJp: '加茂', km: 0.0, lat: 34.7520, lng: 135.8710 },
    kizu: { id: 'kizu', name: 'Kizu', nameJp: '木津', km: 6.0, lat: 34.7340, lng: 135.8210, transfer: ['nara_line'] },
    narayama: { id: 'narayama', name: 'Narayama', nameJp: '平城山', km: 9.2, lat: 34.7100, lng: 135.8090 },
    nara: { id: 'nara', name: 'Nara', nameJp: '奈良', km: 13.0, lat: 34.6800, lng: 135.8190 }, // Kintetsu Nara is walkable but not direct.
    yamato_koriyama: { id: 'yamato_koriyama', name: 'Yamato-Koriyama', nameJp: '大和郡山', km: 17.8, lat: 34.6460, lng: 135.7920 },
    yamato_koizumi: { id: 'yamato_koizumi', name: 'Yamato-Koizumi', nameJp: '大和小泉', km: 21.6, lat: 34.6290, lng: 135.7760 },
    horyuji: { id: 'horyuji', name: 'Horyuji', nameJp: '法隆寺', km: 24.8, lat: 34.6130, lng: 135.7420 },
    oji_nara: { id: 'oji_nara', name: 'Oji', nameJp: '王寺', km: 28.4, lat: 34.5980, lng: 135.7040, transfer: ['wakayama_line', 'kintetsu_ikoma_line'] },
    sango: { id: 'sango', name: 'Sango', nameJp: '三郷', km: 30.2, lat: 34.5910, lng: 135.6880 },
    kawachi_katakami: { id: 'kawachi_katakami', name: 'Kawachi-Katakami', nameJp: '河内堅上', km: 33.1, lat: 34.5800, lng: 135.6600 },
    takaida_yamatoji: { id: 'takaida_yamatoji', name: 'Takaida', nameJp: '高井田', km: 35.5, lat: 34.5700, lng: 135.6370 },
    kashiwara: { id: 'kashiwara', name: 'Kashiwara', nameJp: '柏原', km: 37.9, lat: 34.5840, lng: 135.6260, transfer: ['kintetsu_domyoji_line'] },
    shiki: { id: 'shiki', name: 'Shiki', nameJp: '志紀', km: 39.6, lat: 34.6000, lng: 135.6020 },
    yao: { id: 'yao', name: 'Yao', nameJp: '八尾', km: 42.2, lat: 34.6160, lng: 135.5860 },
    kyuhoji: { id: 'kyuhoji', name: 'Kyuhoji', nameJp: '久宝寺', km: 43.4, lat: 34.6220, lng: 135.5780, transfer: ['osaka_higashi_line'] },
    kami: { id: 'kami', name: 'Kami', nameJp: '加美', km: 45.1, lat: 34.6250, lng: 135.5600 },
    hirano: { id: 'hirano', name: 'Hirano', nameJp: '平野', km: 46.6, lat: 34.6300, lng: 135.5450 },
    tobushijo_mae: { id: 'tobushijo_mae', name: 'Tobushijo-mae', nameJp: '東部市場前', km: 48.1, lat: 34.6400, lng: 135.5340 },
    // Tennoji, Imamiya, Shin-Imamiya defined in Loop Line section
    jr_namba: { id: 'jr_namba', name: 'JR Namba', nameJp: 'JR難波', km: 54.0, lat: 34.6670, lng: 135.4950 },

    // Sannomiya
    sannomiya: { id: 'sannomiya', name: 'Sannomiya', nameJp: '三ノ宮', km: 587.0, lat: 34.6940, lng: 135.1950, transfer: ['hankyu_kobe_line', 'hanshin_main_line'] },
    // Kosei Line (Yamashina - Omi-Shiotsu) & Hokuriku Main Line (Tsuruga etc)
    // Thunderbird Route Stations
    takatsuki: { id: 'takatsuki', name: 'Takatsuki', nameJp: '高槻', km: 573.8, lat: 34.8510, lng: 135.6170 }, // Kyoto Line
    yamashina: { id: 'yamashina', name: 'Yamashina', nameJp: '山科', km: 519.1, lat: 34.9920, lng: 135.8170 }, // Kosei Line Start (from Kyoto)
    otsu: { id: 'otsu', name: 'Otsu', nameJp: '大津', km: 523.6, lat: 35.0030, lng: 135.8640 }, // Note: Thunderbird usually takes Kosei Line, Otsu is Biwako Line. 
    // Actually Thunderbird takes Kosei Line (Yamashina -> Katata -> Omi-Imazu -> Tsuruga). 
    // Otsu is on Biwako Line. Thunderbird usually SKIPS Otsu (goes via tunnel to Katata side).
    // Wait, Kosei Line splits at Yamashina. 
    // Stops: Osaka, Shin-Osaka, (Takatsuki), Kyoto, (Yamashina), (Katata), (Omi-Imazu), Tsuruga.
    // Let's add Kosei Line stations.

    otsukyo: { id: 'otsukyo', name: 'Otsukyo', nameJp: '大津京', km: 524.5, lat: 35.0230, lng: 135.8570 }, // Kosei Line
    katata: { id: 'katata', name: 'Katata', nameJp: '堅田', km: 536.8, lat: 35.1200, lng: 135.9180 },
    omi_imazu: { id: 'omi_imazu', name: 'Omi-Imazu', nameJp: '近江今津', km: 568.0, lat: 35.3980, lng: 136.0330 },
    omi_shiotsu: { id: 'omi_shiotsu', name: 'Omi-Shiotsu', nameJp: '近江塩津', km: 599.9, lat: 35.5390, lng: 136.1420 },
};

export const JR_WEST_ROUTES = [
    {
        id: 'thunderbird',
        company: 'JR西日本',
        range: '大阪 ⇄ 敦賀',
        name: 'Thunderbird',
        nameJp: '特急サンダーバード',
        stations: [
            'osaka', 'shin_osaka', 'takatsuki', 'kyoto', 'yamashina', 'otsukyo', 'katata', 'omi_imazu', 'tsuruga'
        ],
        description: 'Limited Express Thunderbird (via Kosei Line)',
        waypoints: {
            'osaka-shin_osaka': [[34.7200, 135.5000]],
            'kyoto-yamashina': [[34.9900, 135.7900]],
            'yamashina-otsukyo': [[35.0100, 135.8300]] // Kosei Line path
        }
    },
    {
        id: 'seto_ohashi_line',
        company: 'JR西日本・四国',
        range: '岡山 ⇄ 高松',
        name: 'Seto-Ohashi Line',
        nameJp: '瀬戸大橋線',
        stations: [
            'okayama', 'chayamachi', 'kojima', 'sakaide', 'takamatsu'
        ],
        // Note: 'okayama' is in SHINKANSEN_STATIONS
        // 'sakaide', 'takamatsu' are in YOSAN_STATIONS
        description: 'Marine Liner (Okayama - Takamatsu)',
        waypoints: {
            'kojima-sakaide': [
                [34.3980, 133.8100] // Bridge midpoint approx
            ]
        }
    },
    {
        id: 'uno_line',
        company: 'JR西日本',
        range: '岡山 ⇄ 宇野',
        name: 'Uno Port Line',
        nameJp: '宇野みなと線',
        stations: [
            'okayama', 'chayamachi', 'uno'
        ]
    },
    {
        id: 'osaka_loop_line',
        company: 'JR西日本',
        range: '環状線',
        name: 'Osaka Loop Line',
        nameJp: '大阪環状線',
        stations: [
            'osaka', 'fukushima_osaka', 'noda', 'nishikujo', 'bentencho', 'taisho', 'ashiharabashi',
            'imamiya', 'shin_imamiya', 'tennoji', 'teradacho', 'momodani', 'tsuruhashi',
            'tamatsukuri', 'morinomiya', 'osakajokoen', 'kyobashi', 'sakuranomiya', 'temma'
        ],
        description: 'Osaka Loop Line',
        waypoints: {}
    },
    {
        id: 'hanwa_line',
        company: 'JR西日本',
        range: '天王寺 ⇄ 和歌山',
        name: 'Hanwa Line',
        nameJp: '阪和線',
        stations: [
            'tennoji', 'sakai_shi', 'otori', 'izumi_fuchu', 'higashi_kishiwada', 'kumatori', 'hineno', 'wakayama'
        ],
        description: 'Hanwa Line (Kishuji Rapid)',
        waypoints: {}
    },
    {
        id: 'yamatoji_line',
        company: 'JR西日本',
        range: '加茂 ⇄ JR難波',
        name: 'Yamatoji Line',
        nameJp: '大和路線',
        stations: [
            'kamo', 'kizu', 'narayama', 'nara', 'yamato_koriyama', 'yamato_koizumi', 'horyuji',
            'oji_nara', 'sango', 'kawachi_katakami', 'takaida_yamatoji', 'kashiwara',
            'shiki', 'yao', 'kyuhoji', 'kami', 'hirano', 'tobushijo_mae',
            'tennoji', 'shin_imamiya', 'imamiya', 'jr_namba'
        ],
        description: 'Yamatoji Line (Kansai Main Line)',
        waypoints: {}
    }
];

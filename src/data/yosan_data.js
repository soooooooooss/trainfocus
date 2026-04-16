
// Yosan Line Full Station List
// Range: Takamatsu (Y00) - Uwajima (U28)
// Main Route via Uchiko (Uchiko Line/New Line)
// Coastal Branch (Old Line) via Iyo-Nagahama (S)
// Color: #00AEEF

export const YOSAN_STATIONS = {
    // 1. Takamatsu - Sakaide
    takamatsu: { id: 'takamatsu', name: 'Takamatsu', nameJp: '高松', km: 0.0, lat: 34.3510, lng: 134.0460, region: 'shikoku' },
    kozai: { id: 'kozai', name: 'Kozai', nameJp: '香西', km: 3.4, lat: 34.3410, lng: 134.0150, region: 'shikoku' },
    kinashi: { id: 'kinashi', name: 'Kinashi', nameJp: '鬼無', km: 6.1, lat: 34.3210, lng: 133.9960, region: 'shikoku' },
    hashioka: { id: 'hashioka', name: 'Hashioka', nameJp: '端岡', km: 9.5, lat: 34.3050, lng: 133.9710, region: 'shikoku' },
    kokubu: { id: 'kokubu', name: 'Kokubu', nameJp: '国分', km: 11.9, lat: 34.2980, lng: 133.9480, region: 'shikoku' },
    sanuki_fuchu: { id: 'sanuki_fuchu', name: 'Sanuki-Fuchu', nameJp: '讃岐府中', km: 14.2, lat: 34.2900, lng: 133.9250, region: 'shikoku' },
    kamogawa: { id: 'kamogawa', name: 'Kamogawa', nameJp: '鴨川', km: 16.6, lat: 34.3000, lng: 133.9000, region: 'shikoku' },
    yasoba: { id: 'yasoba', name: 'Yasoba', nameJp: '八十場', km: 18.6, lat: 34.3100, lng: 133.8800, region: 'shikoku' },
    sakaide: { id: 'sakaide', name: 'Sakaide', nameJp: '坂出', km: 21.3, lat: 34.3160, lng: 133.8560, region: 'shikoku', transfer: ['seto_ohashi_line'] },

    // 2. Sakaide - Kannonji
    utazu: { id: 'utazu', name: 'Utazu', nameJp: '宇多津', km: 25.9, lat: 34.3100, lng: 133.8240, region: 'shikoku', transfer: ['seto_ohashi_line'] },
    marugame: { id: 'marugame', name: 'Marugame', nameJp: '丸亀', km: 28.5, lat: 34.2920, lng: 133.7910, region: 'shikoku' },
    sanuki_shioya: { id: 'sanuki_shioya', name: 'Sanuki-Shioya', nameJp: '讃岐塩屋', km: 30.0, lat: 34.2850, lng: 133.7750, region: 'shikoku' },
    tadotsu: { id: 'tadotsu', name: 'Tadotsu', nameJp: '多度津', km: 32.7, lat: 34.2720, lng: 133.7540, region: 'shikoku', transfer: ['dosan_line'] },
    kaiganji: { id: 'kaiganji', name: 'Kaiganji', nameJp: '海岸寺', km: 36.5, lat: 34.2600, lng: 133.7150, region: 'shikoku' },
    tsushimanomiya: { id: 'tsushimanomiya', name: 'Tsushimanomiya', nameJp: '津島ノ宮', km: 39.8, lat: 34.2400, lng: 133.6850, region: 'shikoku' },
    takuma: { id: 'takuma', name: 'Takuma', nameJp: '詫間', km: 42.0, lat: 34.2250, lng: 133.6650, region: 'shikoku' },
    mino: { id: 'mino', name: 'Mino', nameJp: 'みの', km: 44.5, lat: 34.2050, lng: 133.6600, region: 'shikoku' },
    takase_shikoku: { id: 'takase_shikoku', name: 'Takase', nameJp: '高瀬', km: 47.0, lat: 34.1850, lng: 133.6700, region: 'shikoku' },
    hijidai: { id: 'hijidai', name: 'Hijidai', nameJp: '比地大', km: 50.0, lat: 34.1600, lng: 133.6850, region: 'shikoku' },
    motoyama_shikoku: { id: 'motoyama_shikoku', name: 'Motoyama', nameJp: '本山', km: 52.4, lat: 34.1400, lng: 133.6800, region: 'shikoku' },
    kannonji: { id: 'kannonji', name: 'Kannonji', nameJp: '観音寺', km: 56.5, lat: 34.1250, lng: 133.6550, region: 'shikoku' },

    // 3. Kannonji - Iyo-Saijo
    toyohama: { id: 'toyohama', name: 'Toyohama', nameJp: '豊浜', km: 62.0, lat: 34.0800, lng: 133.6200, region: 'shikoku' },
    minoura: { id: 'minoura', name: 'Minoura', nameJp: '箕浦', km: 66.4, lat: 34.0500, lng: 133.6000, region: 'shikoku' },
    kawanoe: { id: 'kawanoe', name: 'Kawanoe', nameJp: '川之江', km: 72.2, lat: 34.0150, lng: 133.5780, region: 'shikoku' },
    iyo_mishima: { id: 'iyo_mishima', name: 'Iyo-Mishima', nameJp: '伊予三島', km: 77.6, lat: 33.9820, lng: 133.5430, region: 'shikoku' },
    iyo_sangawa: { id: 'iyo_sangawa', name: 'Iyo-Sangawa', nameJp: '伊予寒川', km: 81.7, lat: 33.9650, lng: 133.5100, region: 'shikoku' },
    akaboshi: { id: 'akaboshi', name: 'Akaboshi', nameJp: '赤星', km: 85.9, lat: 33.9600, lng: 133.4700, region: 'shikoku' },
    iyo_doi: { id: 'iyo_doi', name: 'Iyo-Doi', nameJp: '伊予土居', km: 88.6, lat: 33.9550, lng: 133.4400, region: 'shikoku' },
    sekigawa: { id: 'sekigawa', name: 'Sekigawa', nameJp: '関川', km: 92.2, lat: 33.9500, lng: 133.4000, region: 'shikoku' },
    takihama: { id: 'takihama', name: 'Takihama', nameJp: '多喜浜', km: 99.4, lat: 33.9450, lng: 133.3250, region: 'shikoku' },
    niihama: { id: 'niihama', name: 'Niihama', nameJp: '新居浜', km: 103.1, lat: 33.9410, lng: 133.2840, region: 'shikoku' },
    nakahagi: { id: 'nakahagi', name: 'Nakahagi', nameJp: '中萩', km: 107.9, lat: 33.9350, lng: 133.2400, region: 'shikoku' },
    iyo_saijo: { id: 'iyo_saijo', name: 'Iyo-Saijo', nameJp: '伊予西条', km: 114.3, lat: 33.9210, lng: 133.1850, region: 'shikoku' },

    // 4. Iyo-Saijo - Imabari
    ishizuchiyama: { id: 'ishizuchiyama', name: 'Ishizuchiyama', nameJp: '石鎚山', km: 117.8, lat: 33.9180, lng: 133.1500, region: 'shikoku' },
    iyo_himi: { id: 'iyo_himi', name: 'Iyo-Himi', nameJp: '伊予氷見', km: 120.3, lat: 33.9150, lng: 133.1250, region: 'shikoku' },
    iyo_komatsu: { id: 'iyo_komatsu', name: 'Iyo-Komatsu', nameJp: '伊予小松', km: 121.6, lat: 33.9100, lng: 133.1100, region: 'shikoku' },
    tamanoe: { id: 'tamanoe', name: 'Tamanoe', nameJp: '玉之江', km: 124.5, lat: 33.9120, lng: 133.0900, region: 'shikoku' },
    nyugawa: { id: 'nyugawa', name: 'Nyugawa', nameJp: '壬生川', km: 126.8, lat: 33.9180, lng: 133.0800, region: 'shikoku' },
    iyo_miyoshi: { id: 'iyo_miyoshi', name: 'Iyo-Miyoshi', nameJp: '伊予三芳', km: 130.2, lat: 33.9400, lng: 133.0600, region: 'shikoku' },
    iyo_sakurai: { id: 'iyo_sakurai', name: 'Iyo-Sakurai', nameJp: '伊予桜井', km: 137.8, lat: 33.9900, lng: 133.0450, region: 'shikoku' },
    iyo_tomiita: { id: 'iyo_tomiita', name: 'Iyo-Tomiita', nameJp: '伊予富田', km: 141.6, lat: 34.0300, lng: 133.0250, region: 'shikoku' },
    imabari: { id: 'imabari', name: 'Imabari', nameJp: '今治', km: 144.9, lat: 34.0660, lng: 132.9970, region: 'shikoku' },

    // 5. Imabari - Matsuyama
    hashihama: { id: 'hashihama', name: 'Hashihama', nameJp: '波止浜', km: 149.6, lat: 34.0850, lng: 132.9600, region: 'shikoku' },
    namikata: { id: 'namikata', name: 'Namikata', nameJp: '波方', km: 152.3, lat: 34.0950, lng: 132.9400, region: 'shikoku' },
    onishi: { id: 'onishi', name: 'Onishi', nameJp: '大西', km: 156.4, lat: 34.0700, lng: 132.9100, region: 'shikoku' },
    iyo_kameoka: { id: 'iyo_kameoka', name: 'Iyo-Kameoka', nameJp: '伊予亀岡', km: 161.9, lat: 34.0600, lng: 132.8800, region: 'shikoku' },
    kikuma: { id: 'kikuma', name: 'Kikuma', nameJp: '菊間', km: 165.9, lat: 34.0400, lng: 132.8500, region: 'shikoku' },
    asanami: { id: 'asanami', name: 'Asanami', nameJp: '浅海', km: 170.6, lat: 34.0100, lng: 132.8200, region: 'shikoku' },
    o_ura: { id: 'o_ura', name: 'Oura', nameJp: '大浦', km: 173.8, lat: 33.9900, lng: 132.8000, region: 'shikoku' },
    iyo_hojo: { id: 'iyo_hojo', name: 'Iyo-Hojo', nameJp: '伊予北条', km: 176.9, lat: 33.9650, lng: 132.7710, region: 'shikoku' },
    yanagihara: { id: 'yanagihara', name: 'Yanagihara', nameJp: '柳原', km: 179.3, lat: 33.9500, lng: 132.7600, region: 'shikoku' },
    awai: { id: 'awai', name: 'Awai', nameJp: '粟井', km: 180.5, lat: 33.9400, lng: 132.7650, region: 'shikoku' },
    koyo: { id: 'koyo', name: 'Koyo', nameJp: '光洋台', km: 182.3, lat: 33.9300, lng: 132.7600, region: 'shikoku' },
    horie: { id: 'horie', name: 'Horie', nameJp: '堀江', km: 184.9, lat: 33.9100, lng: 132.7500, region: 'shikoku' },
    iyo_wake: { id: 'iyo_wake', name: 'Iyo-Wake', nameJp: '伊予和気', km: 187.0, lat: 33.9000, lng: 132.7400, region: 'shikoku' },
    mitsuhama: { id: 'mitsuhama', name: 'Mitsuhama', nameJp: '三津浜', km: 189.6, lat: 33.8800, lng: 132.7300, region: 'shikoku' },
    matsuyama: {
        id: 'matsuyama', name: 'Matsuyama', nameJp: '松山', km: 194.4, lat: 33.8390, lng: 132.7520, region: 'shikoku',
        shop: [
            { id: 'botchan_dango', name: '坊っちゃん団子', price: 900, type: 'souvenir' },
            { id: 'ja_mikan', name: '愛媛みかんジュース', price: 350, type: 'drink' }
        ]
    },

    // 6. Matsuyama - Iyo-Ozu (via Uchiko)
    ichitsubo: { id: 'ichitsubo', name: 'Ichitsubo', nameJp: '市坪', km: 197.9, lat: 33.8150, lng: 132.7600, region: 'shikoku' },
    kita_iyo: { id: 'kita_iyo', name: 'Kita-Iyo', nameJp: '北伊予', km: 200.3, lat: 33.7950, lng: 132.7700, region: 'shikoku' },
    minami_iyo: { id: 'minami_iyo', name: 'Minami-Iyo', nameJp: '南伊予', km: 201.9, lat: 33.7800, lng: 132.7750, region: 'shikoku' },
    iyo_yokota: { id: 'iyo_yokota', name: 'Iyo-Yokota', nameJp: '伊予横田', km: 203.0, lat: 33.7700, lng: 132.7750, region: 'shikoku' },
    torinoki: { id: 'torinoki', name: 'Torinoki', nameJp: '鳥ノ木', km: 204.8, lat: 33.7600, lng: 132.7800, region: 'shikoku' },
    iyo_shi: { id: 'iyo_shi', name: 'Iyo-Shi', nameJp: '伊予市', km: 206.0, lat: 33.7540, lng: 132.7850, region: 'shikoku', transfer: ['yosan_line_coast'] },
    mukaibara: { id: 'mukaibara', name: 'Mukaibara', nameJp: '向井原', km: 208.5, lat: 33.7400, lng: 132.7700, region: 'shikoku' },

    // Uchiko Line Route
    iyo_ohiraki: { id: 'iyo_ohiraki', name: 'Iyo-Ohiraki', nameJp: '伊予大平', km: 213.5, lat: 33.7000, lng: 132.7500, region: 'shikoku' },
    iyo_nakayama: { id: 'iyo_nakayama', name: 'Iyo-Nakayama', nameJp: '伊予中山', km: 220.9, lat: 33.6400, lng: 132.7200, region: 'shikoku' },
    iyo_tachikawa: { id: 'iyo_tachikawa', name: 'Iyo-Tachikawa', nameJp: '伊予立川', km: 227.6, lat: 33.5900, lng: 132.6900, region: 'shikoku' },
    uchiko: { id: 'uchiko', name: 'Uchiko', nameJp: '内子', km: 231.0, lat: 33.5530, lng: 132.6510, region: 'shikoku' },
    ikazaki: { id: 'ikazaki', name: 'Ikazaki', nameJp: '五十崎', km: 232.6, lat: 33.5400, lng: 132.6300, region: 'shikoku' },
    kitayama_shikoku: { id: 'kitayama_shikoku', name: 'Kitayama', nameJp: '喜多山', km: 234.3, lat: 33.5300, lng: 132.6100, region: 'shikoku' },
    niiya: { id: 'niiya', name: 'Niiya', nameJp: '新谷', km: 235.8, lat: 33.5200, lng: 132.5800, region: 'shikoku' },
    iyo_ozu: { id: 'iyo_ozu', name: 'Iyo-Ozu', nameJp: '伊予大洲', km: 240.2, lat: 33.5080, lng: 132.5440, region: 'shikoku', transfer: ['yosan_line_coast'] },

    // 7. Iyo-Ozu - Uwajima
    nishi_ozu: { id: 'nishi_ozu', name: 'Nishi-Ozu', nameJp: '西大洲', km: 242.3, lat: 33.4900, lng: 132.5300, region: 'shikoku' },
    iyo_hirano: { id: 'iyo_hirano', name: 'Iyo-Hirano', nameJp: '伊予平野', km: 244.2, lat: 33.4800, lng: 132.5100, region: 'shikoku' },
    senjo: { id: 'senjo', name: 'Senjo', nameJp: '千丈', km: 246.3, lat: 33.4700, lng: 132.4500, region: 'shikoku' },
    yawatahama: { id: 'yawatahama', name: 'Yawatahama', nameJp: '八幡浜', km: 248.5, lat: 33.4610, lng: 132.4230, region: 'shikoku' },
    futaiwa: { id: 'futaiwa', name: 'Futaiwa', nameJp: '双岩', km: 253.4, lat: 33.4200, lng: 132.4400, region: 'shikoku' },
    iyo_iwaki: { id: 'iyo_iwaki', name: 'Iyo-Iwaki', nameJp: '伊予石城', km: 258.1, lat: 33.3900, lng: 132.4800, region: 'shikoku' },
    kami_uwa: { id: 'kami_uwa', name: 'Kami-Uwa', nameJp: '上宇和', km: 261.3, lat: 33.3700, lng: 132.5000, region: 'shikoku' },
    unomachi: { id: 'unomachi', name: 'Unomachi', nameJp: '卯之町', km: 263.3, lat: 33.3610, lng: 132.5120, region: 'shikoku' },
    shimouwa: { id: 'shimouwa', name: 'Shimouwa', nameJp: '下宇和', km: 266.0, lat: 33.3400, lng: 132.5200, region: 'shikoku' },
    tachima: { id: 'tachima', name: 'Tachima', nameJp: '立間', km: 269.6, lat: 33.3100, lng: 132.5400, region: 'shikoku' },
    iyo_yoshida: { id: 'iyo_yoshida', name: 'Iyo-Yoshida', nameJp: '伊予吉田', km: 275.4, lat: 33.2700, lng: 132.5300, region: 'shikoku' },
    takamitsu: { id: 'takamitsu', name: 'Takamitsu', nameJp: '高光', km: 280.0, lat: 33.2400, lng: 132.5500, region: 'shikoku' },
    kita_uwajima: { id: 'kita_uwajima', name: 'Kita-Uwajima', nameJp: '北宇和島', km: 282.4, lat: 33.2300, lng: 132.5650, region: 'shikoku' },
    uwajima: {
        id: 'uwajima', name: 'Uwajima', nameJp: '宇和島', km: 283.9, lat: 33.2240, lng: 132.5650, region: 'shikoku',
        shop: [
            { id: 'jakoten', name: 'じゃこ天', price: 500, type: 'food' },
            { id: 'taimeshi', name: '宇和島鯛めし', price: 1500, type: 'food' }
        ]
    },

    // Coastal Branch (Old Line)
    konokawa: { id: 'konokawa', name: 'Konokawa', nameJp: '高野川', km: 213.9, lat: 33.7000, lng: 132.7000, region: 'shikoku' },
    iyo_kaminada: { id: 'iyo_kaminada', name: 'Iyo-Kaminada', nameJp: '伊予上灘', km: 217.1, lat: 33.6800, lng: 132.6800, region: 'shikoku' },
    shimonada: {
        id: 'shimonada', name: 'Shimonada', nameJp: '下灘', km: 222.4, lat: 33.6550, lng: 132.5900, region: 'shikoku',
        shop: [
            { id: 'shimonada_coffee', name: '下灘珈琲', price: 500, type: 'drink' }
        ]
    },
    kushi: { id: 'kushi', name: 'Kushi', nameJp: '串', km: 225.0, lat: 33.6400, lng: 132.5700, region: 'shikoku' },
    kitanada: { id: 'kitanada', name: 'Kitanada', nameJp: '喜多灘', km: 228.2, lat: 33.6200, lng: 132.5500, region: 'shikoku' },
    iyo_nagahama: { id: 'iyo_nagahama', name: 'Iyo-Nagahama', nameJp: '伊予長浜', km: 233.1, lat: 33.6100, lng: 132.4800, region: 'shikoku' },
    iyo_izushi: { id: 'iyo_izushi', name: 'Iyo-Izushi', nameJp: '伊予出石', km: 235.9, lat: 33.5800, lng: 132.4900, region: 'shikoku' },
    iyo_shirataki: { id: 'iyo_shirataki', name: 'Iyo-Shirataki', nameJp: '伊予白滝', km: 239.3, lat: 33.5600, lng: 132.5000, region: 'shikoku' },
    hataki: { id: 'hataki', name: 'Hataki', nameJp: '八多喜', km: 241.7, lat: 33.5400, lng: 132.5200, region: 'shikoku' },
    haruka: { id: 'haruka', name: 'Haruka', nameJp: '春賀', km: 243.4, lat: 33.5300, lng: 132.5300, region: 'shikoku' },
    goro: { id: 'goro', name: 'Goro', nameJp: '五郎', km: 245.7, lat: 33.5200, lng: 132.5400, region: 'shikoku' }
};

export const YOSAN_ROUTES = [
    {
        id: 'yosan_line',
        company: 'JR四国',
        range: '高松 ⇄ 宇和島',
        name: 'Yosan Line',
        nameJp: '予讃線',
        stations: [
            'takamatsu', 'kozai', 'kinashi', 'hashioka', 'kokubu_yosan', 'sanuki_fuchu', 'kamogawa', 'yasoba', 'sakaide',
            'utazu', 'marugame', 'sanuki_shioya', 'tadotsu', 'kaiganji', 'tsushimanomiya', 'takuma', 'mino', 'takase_shikoku',
            'hijidai', 'motoyama_shikoku', 'kannonji', 'toyohama', 'minoura', 'kawanoe', 'iyo_mishima', 'iyo_sangawa',
            'akaboshi', 'iyo_doi', 'sekigawa', 'takihama', 'niihama', 'nakahagi', 'iyo_saijo', 'ishizuchiyama',
            'iyo_himi', 'iyo_komatsu', 'tamanoe', 'nyugawa', 'iyo_miyoshi', 'iyo_sakurai', 'iyo_tomiita', 'imabari',
            'hashihama', 'namikata', 'onishi', 'iyo_kameoka', 'kikuma', 'asanami', 'o_ura', 'iyo_hojo', 'yanagihara',
            'awai', 'koyo', 'horie', 'iyo_wake', 'mitsuhama', 'matsuyama',
            'ichitsubo', 'kita_iyo', 'minami_iyo', 'iyo_yokota', 'torinoki', 'iyo_shi', 'mukaibara',
            'iyo_ohiraki', 'iyo_nakayama', 'iyo_tachikawa', 'uchiko', 'ikazaki', 'kitayama_shikoku', 'niiya', 'iyo_ozu',
            'nishi_ozu', 'iyo_hirano', 'senjo', 'yawatahama', 'futaiwa', 'iyo_iwaki', 'kami_uwa', 'unomachi',
            'shimouwa', 'tachima', 'iyo_yoshida', 'takamitsu', 'kita_uwajima', 'uwajima'
        ],
        description: 'Yosan Line (via Uchiko)',
        waypoints: {}
    },
    {
        id: 'yosan_line_coast',
        company: 'JR四国',
        range: '伊予市 ⇄ 伊予大洲 (海線)',
        name: 'Yosan Line (Coastal)',
        nameJp: '予讃線 (海線)',
        stations: [
            'iyo_shi', 'mukaibara', 'konokawa', 'iyo_kaminada', 'shimonada', 'kushi', 'kitanada',
            'iyo_nagahama', 'iyo_izushi', 'iyo_shirataki', 'hataki', 'haruka', 'goro', 'iyo_ozu'
        ],
        description: 'Yosan Old Line (via Shimonada)',
        waypoints: {}
    }
];

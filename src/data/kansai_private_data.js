
export const KANSAI_PRIVATE_STATIONS = {
    // Hankyu Kyoto Line
    osaka_umeda: { id: 'osaka_umeda', name: 'Osaka-Umeda', nameJp: '大阪梅田', km: 0.0, lat: 34.7035, lng: 135.4980, transfer: ['osaka', 'midosuji_line'] },
    juso: { id: 'juso', name: 'Juso', nameJp: '十三', km: 2.4, lat: 34.7210, lng: 135.4820, transfer: ['hankyu_kobe_line', 'hankyu_takarazuka_line'] },
    minamikata: { id: 'minamikata', name: 'Minamikata', nameJp: '南方', km: 4.1, lat: 34.7260, lng: 135.4960, transfer: ['nishinakajima_minamigata'], linkedStation: 'nishinakajima_minamigata' },
    sozenji: { id: 'sozenji', name: 'Sozenji', nameJp: '崇禅寺', km: 5.3, lat: 34.7300, lng: 135.5060 },
    awaji: { id: 'awaji', name: 'Awaji', nameJp: '淡路', km: 6.3, lat: 34.7390, lng: 135.5160, transfer: ['hankyu_senri_line'] },
    kamishinjo: { id: 'kamishinjo', name: 'Kamishinjo', nameJp: '上新庄', km: 8.5, lat: 34.7500, lng: 135.5340 },
    aikawa: { id: 'aikawa', name: 'Aikawa', nameJp: '相川', km: 9.4, lat: 34.7550, lng: 135.5420 },
    shojaku: { id: 'shojaku', name: 'Shojaku', nameJp: '正雀', km: 11.6, lat: 34.7700, lng: 135.5500 },
    settsu_shi: { id: 'settsu_shi', name: 'Settsu-shi', nameJp: '摂津市', km: 13.1, lat: 34.7800, lng: 135.5600 },
    minami_ibaraki: { id: 'minami_ibaraki', name: 'Minami-Ibaraki', nameJp: '南茨木', km: 15.0, lat: 34.7990, lng: 135.5680 }, // Monorail xfer (not implemented)
    ibaraki_shi: { id: 'ibaraki_shi', name: 'Ibaraki-shi', nameJp: '茨木市', km: 16.9, lat: 34.8150, lng: 135.5760 },
    so_jiji: { id: 'so_jiji', name: 'So-jiji', nameJp: '総持寺', km: 18.3, lat: 34.8250, lng: 135.5860 },
    tonda: { id: 'tonda', name: 'Tonda', nameJp: '富田', km: 19.4, lat: 34.8350, lng: 135.5960 }, // Close to Settsu-Tonda (JR)
    takatsuki_shi: { id: 'takatsuki_shi', name: 'Takatsuki-shi', nameJp: '高槻市', km: 22.7, lat: 34.8515, lng: 135.6200 },
    kammaki: { id: 'kammaki', name: 'Kammaki', nameJp: '上牧', km: 27.0, lat: 34.8870, lng: 135.6600 },
    minase: { id: 'minase', name: 'Minase', nameJp: '水無瀬', km: 27.8, lat: 34.8940, lng: 135.6700 },
    oyamazaki: { id: 'oyamazaki', name: 'Oyamazaki', nameJp: '大山崎', km: 29.8, lat: 34.9080, lng: 135.6880 }, // Close to Yamazaki (JR)
    nishiyama_tennozan: { id: 'nishiyama_tennozan', name: 'Nishiyama-Tennozan', nameJp: '西山天王山', km: 32.3, lat: 34.9220, lng: 135.7000 },
    nagaoka_tenjin: { id: 'nagaoka_tenjin', name: 'Nagaoka-Tenjin', nameJp: '長岡天神', km: 33.8, lat: 34.9350, lng: 135.7010 },
    nishi_muko: { id: 'nishi_muko', name: 'Nishi-Muko', nameJp: '西向日', km: 35.7, lat: 34.9500, lng: 135.7030 },
    higashi_muko: { id: 'higashi_muko', name: 'Higashi-Muko', nameJp: '東向日', km: 37.2, lat: 34.9620, lng: 135.7050 }, // Close to Mukomachi (JR)
    rakusaiguchi: { id: 'rakusaiguchi', name: 'Rakusaiguchi', nameJp: '洛西口', km: 38.0, lat: 34.9660, lng: 135.7030 },
    katsura: { id: 'katsura', name: 'Katsura', nameJp: '桂', km: 39.7, lat: 34.9780, lng: 135.7030, transfer: ['hankyu_arashiyama_line'] },
    nishi_kyogoku: { id: 'nishi_kyogoku', name: 'Nishi-Kyogoku', nameJp: '西京極', km: 41.8, lat: 34.9920, lng: 135.7190 },
    saiin: { id: 'saiin', name: 'Saiin', nameJp: '西院', km: 43.4, lat: 35.0020, lng: 135.7330 }, // Randen
    omiya_kyoto: { id: 'omiya_kyoto', name: 'Omiya', nameJp: '大宮', km: 44.8, lat: 35.0030, lng: 135.7490 },
    karasuma: { id: 'karasuma', name: 'Karasuma', nameJp: '烏丸', km: 46.1, lat: 35.0035, lng: 135.7590, transfer: ['karasuma_line'] },
    kyoto_kawaramachi: { id: 'kyoto_kawaramachi', name: 'Kyoto-Kawaramachi', nameJp: '京都河原町', km: 47.7, lat: 35.0038, lng: 135.7690, transfer: ['keihan_main_line', 'gion_shijo'] },

    // Keihan Main Line
    // Yodoyabashi, Kitahama, Temmabashi, Kyobashi...

    // Stub Links for Transfer Merging
    sanjo_keihan: { id: 'sanjo_keihan', transfer: ['sanjo'] }, // Link Subway Sanjo Keihan -> Sanjo
    kintetsu_tambabashi: { id: 'kintetsu_tambabashi', transfer: ['tambabashi'] }, // Link Kintetsu -> Keihan
    gion_shijo: { id: 'gion_shijo', name: 'Gion-Shijo', nameJp: '祇園四条', km: 40.5, lat: 35.0040, lng: 135.7710, transfer: ['hankyu_kyoto_line', 'kyoto_kawaramachi'] }, // Link Gion-Shijo -> Kawaramachi (Walk)

    // Hankyu Transfer Merges
    osaka: { id: 'osaka', transfer: ['osaka_umeda'] }, // Link JR Osaka -> Hankyu Osaka-Umeda
    umeda_m: { id: 'umeda_m', transfer: ['osaka_umeda'] }, // Link Subway Umeda -> Hankyu Osaka-Umeda
    shijo: { id: 'shijo', transfer: ['karasuma'] }, // Link Subway Shijo -> Hankyu Karasuma

    // Keihan Main Line (Yodoyabashi - Sanjo) & Oto Line (Sanjo - Demachiyanagi)
    yodoyabashi: { id: 'yodoyabashi', name: 'Yodoyabashi', nameJp: '淀屋橋', km: 0.0, lat: 34.6930, lng: 135.5020, transfer: ['midosuji_line'] },
    kitahama: { id: 'kitahama', name: 'Kitahama', nameJp: '北浜', km: 0.5, lat: 34.6910, lng: 135.5060, transfer: ['sakaisuji_line'] },
    temmabashi: { id: 'temmabashi', name: 'Temmabashi', nameJp: '天満橋', km: 1.3, lat: 34.6900, lng: 135.5160 },
    keihan_kyobashi: { id: 'keihan_kyobashi', name: 'Kyobashi', nameJp: '京橋', km: 3.0, lat: 34.6960, lng: 135.5330, transfer: ['kyobashi', 'osaka_loop_line', 'tozai_line_jr'] },
    noe: { id: 'noe', name: 'Noe', nameJp: '野江', km: 4.6, lat: 34.7070, lng: 135.5430 },
    sekime: { id: 'sekime', name: 'Sekime', nameJp: '関目', km: 5.3, lat: 34.7130, lng: 135.5470 },
    morishoji: { id: 'morishoji', name: 'Morishoji', nameJp: '森小路', km: 6.2, lat: 34.7210, lng: 135.5510 },
    sembayashi: { id: 'sembayashi', name: 'Sembayashi', nameJp: '千林', km: 6.8, lat: 34.7260, lng: 135.5530 },
    takii: { id: 'takii', name: 'Takii', nameJp: '滝井', km: 7.2, lat: 34.7290, lng: 135.5550 },
    doi_keihan: { id: 'doi_keihan', name: 'Doi', nameJp: '土居', km: 7.6, lat: 34.7320, lng: 135.5570 },
    moriguchi_shi: { id: 'moriguchi_shi', name: 'Moriguchi-shi', nameJp: '守口市', km: 8.3, lat: 34.7380, lng: 135.5600 },
    nishi_sanso: { id: 'nishi_sanso', name: 'Nishi-Sanso', nameJp: '西三荘', km: 9.4, lat: 34.7440, lng: 135.5690 },
    kadoma_shi: { id: 'kadoma_shi', name: 'Kadoma-shi', nameJp: '門真市', km: 10.1, lat: 34.7470, lng: 135.5760 }, // Monorail
    furukawabashi: { id: 'furukawabashi', name: 'Furukawabashi', nameJp: '古川橋', km: 10.8, lat: 34.7490, lng: 135.5840 },
    owada: { id: 'owada', name: 'Owada', nameJp: '大和田', km: 12.0, lat: 34.7520, lng: 135.5960 },
    kayashima: { id: 'kayashima', name: 'Kayashima', nameJp: '萱島', km: 12.8, lat: 34.7560, lng: 135.6040 },
    neyagawa_shi: { id: 'neyagawa_shi', name: 'Neyagawa-shi', nameJp: '寝屋川市', km: 15.0, lat: 34.7640, lng: 135.6220 },
    korien: { id: 'korien', name: 'Korien', nameJp: '香里園', km: 17.6, lat: 34.7820, lng: 135.6330 },
    kozenji: { id: 'kozenji', name: 'Kozenji', nameJp: '光善寺', km: 19.1, lat: 34.7950, lng: 135.6400 },
    hirakata_koen: { id: 'hirakata_koen', name: 'Hirakata-koen', nameJp: '枚方公園', km: 20.8, lat: 34.8090, lng: 135.6450 },
    hirakatashi: { id: 'hirakatashi', name: 'Hirakatashi', nameJp: '枚方市', km: 21.8, lat: 34.8150, lng: 135.6490 },
    gotenyama: { id: 'gotenyama', name: 'Gotenyama', nameJp: '御殿山', km: 23.5, lat: 34.8290, lng: 135.6580 },
    makino: { id: 'makino', name: 'Makino', nameJp: '牧野', km: 25.5, lat: 34.8460, lng: 135.6660 },
    kuzuha: { id: 'kuzuha', name: 'Kuzuha', nameJp: '樟葉', km: 27.7, lat: 34.8700, lng: 135.6790 },
    hashimoto_keihan: { id: 'hashimoto_keihan', name: 'Hashimoto', nameJp: '橋本', km: 30.1, lat: 34.8880, lng: 135.6840 },
    iwashimizu_hachimangu: { id: 'iwashimizu_hachimangu', name: 'Iwashimizu-Hachimangu', nameJp: '石清水八幡宮', km: 31.8, lat: 34.8980, lng: 135.7000 },
    yodo: { id: 'yodo_keihan', name: 'Yodo', nameJp: '淀', km: 35.3, lat: 34.9120, lng: 135.7200, shop: [{ id: 'keiba_newspaper', name: '競馬新聞', price: 150, type: 'souvenir' }] },
    chushojima: { id: 'chushojima', name: 'Chushojima', nameJp: '中書島', km: 39.7, lat: 34.9250, lng: 135.7600, transfer: ['keihan_uji_line'] },
    fushimi_momoyama: { id: 'fushimi_momoyama', name: 'Fushimi-Momoyama', nameJp: '伏見桃山', km: 40.6, lat: 34.9330, lng: 135.7640, transfer: ['momoyamagoryomae'] }, // Close to Kintetsu
    tambabashi: { id: 'tambabashi', name: 'Tambabashi', nameJp: '丹波橋', km: 41.3, lat: 34.9380, lng: 135.7660, transfer: ['kintetsu_kyoto_line', 'kintetsu_tambabashi'], linkedStation: 'kintetsu_tambabashi' },
    sumizome: { id: 'sumizome', name: 'Sumizome', nameJp: '墨染', km: 42.3, lat: 34.9460, lng: 135.7680 },
    fujinomori: { id: 'fujinomori', name: 'Fujinomori', nameJp: '藤森', km: 43.3, lat: 34.9540, lng: 135.7700 },
    ryukokudai_mae_fukakusa: { id: 'ryukokudai_mae_fukakusa', name: 'Ryukokudai-mae-Fukakusa', nameJp: '龍谷大前深草', km: 44.1, lat: 34.9610, lng: 135.7700 },
    fushimi_inari: { id: 'fushimi_inari', name: 'Fushimi-Inari', nameJp: '伏見稲荷', km: 44.6, lat: 34.9670, lng: 135.7700, transfer: ['inari'] }, // JR Inari nearby
    toba_kaido: { id: 'toba_kaido', name: 'Toba-kaido', nameJp: '鳥羽街道', km: 45.2, lat: 34.9720, lng: 135.7710 },
    tofukuji_keihan: { id: 'tofukuji_keihan', name: 'Tofukuji', nameJp: '東福寺', km: 46.1, lat: 34.9810, lng: 135.7710, transfer: ['tofukuji'] }, // JR Tofukuji
    shichijo: { id: 'shichijo', name: 'Shichijo', nameJp: '七条', km: 47.0, lat: 34.9890, lng: 135.7660 },
    kiyomizu_gojo: { id: 'kiyomizu_gojo', name: 'Kiyomizu-Gojo', nameJp: '清水五条', km: 47.7, lat: 34.9960, lng: 135.7690 },
    gion_shijo: { id: 'gion_shijo', name: 'Gion-Shijo', nameJp: '祇園四条', km: 48.6, lat: 35.0040, lng: 135.7710, transfer: ['hankyu_kyoto_line', 'kyoto_kawaramachi'] },
    sanjo: { id: 'sanjo', name: 'Sanjo', nameJp: '三条', km: 49.3, lat: 35.0090, lng: 135.7720, transfer: ['tozai_line_kyoto', 'sanjo_keihan'] },
    jingu_marutamachi: { id: 'jingu_marutamachi', name: 'Jingu-Marutamachi', nameJp: '神宮丸太町', km: 50.3, lat: 35.0170, lng: 135.7730 },
    demachiyanagi: { id: 'demachiyanagi', name: 'Demachiyanagi', nameJp: '出町柳', km: 51.6, lat: 35.0300, lng: 135.7720, transfer: ['eizan_line'] }
};

export const KANSAI_PRIVATE_ROUTES = [
    {
        id: 'hankyu_kyoto_line',
        company: '阪急電鉄',
        range: '大阪梅田 ⇄ 京都河原町',
        name: 'Hankyu Kyoto Line',
        nameJp: '阪急京都線',
        stations: [
            'osaka_umeda', 'juso', 'minamikata', 'sozenji', 'awaji', 'kamishinjo', 'aikawa', 'shojaku', 'settsu_shi',
            'minami_ibaraki', 'ibaraki_shi', 'so_jiji', 'tonda', 'takatsuki_shi', 'kammaki', 'minase', 'oyamazaki',
            'nishiyama_tennozan', 'nagaoka_tenjin', 'nishi_muko', 'higashi_muko', 'rakusaiguchi', 'katsura',
            'nishi_kyogoku', 'saiin', 'omiya_kyoto', 'karasuma', 'kyoto_kawaramachi'
        ],
        description: 'Hankyu Kyoto Main Line',
        waypoints: {}
    },
    {
        id: 'keihan_main_line',
        company: '京阪電気鉄道',
        range: '淀屋橋 ⇄ 出町柳',
        name: 'Keihan Main Line',
        nameJp: '京阪本線',
        stations: [
            'yodoyabashi', 'kitahama', 'temmabashi', 'keihan_kyobashi', 'noe', 'sekime', 'morishoji', 'sembayashi',
            'takii', 'doi_keihan', 'moriguchi_shi', 'nishi_sanso', 'kadoma_shi', 'furukawabashi', 'owada', 'kayashima',
            'neyagawa_shi', 'korien', 'kozenji', 'hirakata_koen', 'hirakatashi', 'gotenyama', 'makino', 'kuzuha',
            'hashimoto_keihan', 'iwashimizu_hachimangu', 'yodo', 'chushojima', 'fushimi_momoyama', 'tambabashi',
            'sumizome', 'fujinomori', 'ryukokudai_mae_fukakusa', 'fushimi_inari', 'toba_kaido', 'tofukuji_keihan',
            'shichijo', 'kiyomizu_gojo', 'gion_shijo', 'sanjo', 'jingu_marutamachi', 'demachiyanagi'
        ],
        description: 'Keihan Main Line & Oto Line',
        waypoints: {}
    }
];

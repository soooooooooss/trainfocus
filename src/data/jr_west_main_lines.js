
export const JR_WEST_MAIN_STATIONS = {
    // Sanyo Main Line (Key stops from Himeji westwards)
    // Himeji is in Shinkansen/JR West
    agaho: { id: 'agaho', name: 'Agaho', nameJp: '英賀保', km: 645.1, lat: 34.8270, lng: 134.6600 },
    hariima_katsuhara: { id: 'hariima_katsuhara', name: 'Harima-Katsuhara', nameJp: 'はりま勝原', km: 648.1, lat: 34.8210, lng: 134.6290 },
    aboshi: { id: 'aboshi', name: 'Aboshi', nameJp: '網干', km: 651.0, lat: 34.8120, lng: 134.5980 },
    tatsuno: { id: 'tatsuno', name: 'Tatsuno', nameJp: '竜野', km: 656.9, lat: 34.8560, lng: 134.5490 },
    // Aioi (Shared)
    une: { id: 'une', name: 'Une', nameJp: '有年', km: 668.7, lat: 34.8380, lng: 134.4230 },
    kamigori: { id: 'kamigori', name: 'Kamigori', nameJp: '上郡', km: 681.3, lat: 34.8630, lng: 134.3570 },
    mitsuishi: { id: 'mitsuishi', name: 'Mitsuishi', nameJp: '三石', km: 694.1, lat: 34.8080, lng: 134.2750 },
    yoshimaga: { id: 'yoshimaga', name: 'Yoshinaga', nameJp: '吉永', km: 701.2, lat: 34.7860, lng: 134.2230 },
    wake: { id: 'wake', name: 'Wake', nameJp: '和気', km: 706.5, lat: 34.7820, lng: 134.1680 },
    kumayama: { id: 'kumayama', name: 'Kumayama', nameJp: '熊山', km: 711.1, lat: 34.7610, lng: 134.1250 },
    mantomi: { id: 'mantomi', name: 'Mantomi', nameJp: '万富', km: 713.5, lat: 34.7570, lng: 134.1000 },
    seto: { id: 'seto', name: 'Seto', nameJp: '瀬戸', km: 719.8, lat: 34.7330, lng: 134.0480 },
    johto: { id: 'johto', name: 'Joto', nameJp: '上道', km: 724.5, lat: 34.6980, lng: 134.0110 },
    higashi_okayama: { id: 'higashi_okayama', name: 'Higashi-Okayama', nameJp: '東岡山', km: 727.9, lat: 34.6780, lng: 133.9840 },
    takashima: { id: 'takashima', name: 'Takashima', nameJp: '高島', km: 730.7, lat: 34.6730, lng: 133.9550 },
    nishigawara: { id: 'nishigawara', name: 'Nishigawara', nameJp: '西川原', km: 732.6, lat: 34.6760, lng: 133.9350 },
    // Okayama (Shared)
    // Kurashiki (Shared - Shin-Kurashiki nearby but Kurashiki is Sanyo Main)
    kurashiki: { id: 'kurashiki', name: 'Kurashiki', nameJp: '倉敷', km: 745.6, lat: 34.6010, lng: 133.7650, transfer: ['hakubi_line'] },
    nishi_achi: { id: 'nishi_achi', name: 'Nishi-Achi', nameJp: '西阿知', km: 749.7, lat: 34.5870, lng: 133.7250 },
    // Shin-Kurashiki (Shared)
    konko: { id: 'konko', name: 'Konko', nameJp: '金光', km: 757.3, lat: 34.5450, lng: 133.6180 },
    kamogata: { id: 'kamogata', name: 'Kamogata', nameJp: '鴨方', km: 760.0, lat: 34.5360, lng: 133.5900 },
    satoshou: { id: 'satoshou', name: 'Satoshou', nameJp: '里庄', km: 762.8, lat: 34.5240, lng: 133.5620 },
    kasaoka: { id: 'kasaoka', name: 'Kasaoka', nameJp: '笠岡', km: 766.8, lat: 34.5070, lng: 133.5100 },
    daimon: { id: 'daimon', name: 'Daimon', nameJp: '大門', km: 773.9, lat: 34.5020, lng: 133.4350 },
    higashi_fukuyama: { id: 'higashi_fukuyama', name: 'Higashi-Fukuyama', nameJp: '東福山', km: 778.1, lat: 34.4960, lng: 133.3940 },
    // Fukuyama (Shared)
    bingo_akamasaka: { id: 'bingo_akamasaka', name: 'Bingo-Akasaka', nameJp: '備後赤坂', km: 787.7, lat: 34.4760, lng: 133.3100 },
    matsunaga: { id: 'matsunaga', name: 'Matsunaga', nameJp: '松永', km: 791.9, lat: 34.4530, lng: 133.2670 },
    higashi_onomichi: { id: 'higashi_onomichi', name: 'Higashi-Onomichi', nameJp: '東尾道', km: 794.8, lat: 34.4360, lng: 133.2420 },
    onomichi: { id: 'onomichi', name: 'Onomichi', nameJp: '尾道', km: 798.8, lat: 34.4100, lng: 133.1950 },
    itozaki: { id: 'itozaki', name: 'Itozaki', nameJp: '糸崎', km: 807.9, lat: 34.3900, lng: 133.1070 },
    // Mihara (Shared)
    hongo_sanyo: { id: 'hongo_sanyo', name: 'Hongo', nameJp: '本郷', km: 820.7, lat: 34.4180, lng: 132.9900 }, // Avoid Hongo (Nagoya/Tokyo) conflict? Nagoya is 'hongo', Tokyo is 'hongo_sanchome' maybe. Nagoya is 'hongo'. Renaming to hongo_sanyo
    kochi_sanyo: { id: 'kochi_sanyo', name: 'Kochi', nameJp: '河内', km: 833.0, lat: 34.4600, lng: 132.9100 }, // Kochi (Shikoku) is different
    nyuno: { id: 'nyuno', name: 'Nyuno', nameJp: '入野', km: 837.5, lat: 34.4780, lng: 132.8750 },
    shiraichi: { id: 'shiraichi', name: 'Shiraichi', nameJp: '白市', km: 841.9, lat: 34.4660, lng: 132.8340 },
    saijo: { id: 'saijo', name: 'Saijo', nameJp: '西条', km: 852.2, lat: 34.4310, lng: 132.7440 },
    hachihommatsu: { id: 'hachihommatsu', name: 'Hachihommatsu', nameJp: '八本松', km: 858.2, lat: 34.4440, lng: 132.6950 },
    seno: { id: 'seno', name: 'Seno', nameJp: '瀬野', km: 868.8, lat: 34.4230, lng: 132.6000 },
    nakano_higashi: { id: 'nakano_higashi', name: 'Nakanohigashi', nameJp: '中野東', km: 871.7, lat: 34.4080, lng: 132.5760 },
    aki_nakano: { id: 'aki_nakano', name: 'Aki-Nakano', nameJp: '安芸中野', km: 873.7, lat: 34.3940, lng: 132.5560 },
    kaitaichi: { id: 'kaitaichi', name: 'Kaitaichi', nameJp: '海田市', km: 877.6, lat: 34.3680, lng: 132.5320 },
    mukainada: { id: 'mukainada', name: 'Mukainada', nameJp: '向洋', km: 879.9, lat: 34.3750, lng: 132.5090 },
    tenjingawa: { id: 'tenjingawa', name: 'Tenjingawa', nameJp: '天神川', km: 882.1, lat: 34.3880, lng: 132.4920 },
    // Hiroshima (Shared)
    shin_hakushima: { id: 'shin_hakushima', name: 'Shin-Hakushima', nameJp: '新白島', km: 886.7, lat: 34.4060, lng: 132.4580 },
    yokogawa: { id: 'yokogawa', name: 'Yokogawa', nameJp: '横川', km: 887.8, lat: 34.4100, lng: 132.4490 },
    nishi_hiroshima: { id: 'nishi_hiroshima', name: 'Nishi-Hiroshima', nameJp: '西広島', km: 890.3, lat: 34.3980, lng: 132.4270 },
    shin_inou_kuchi: { id: 'shin_inou_kuchi', name: 'Shin-Inokuchi', nameJp: '新井口', km: 894.1, lat: 34.3780, lng: 132.3940 },
    itsukaichi: { id: 'itsukaichi', name: 'Itsukaichi', nameJp: '五日市', km: 895.8, lat: 34.3660, lng: 132.3780 },
    hatsukaichi: { id: 'hatsukaichi', name: 'Hatsukaichi', nameJp: '廿日市', km: 899.2, lat: 34.3510, lng: 132.3480 },
    miyauchi_kushido: { id: 'miyauchi_kushido', name: 'Miyauchi-Kushido', nameJp: '宮内串戸', km: 900.7, lat: 34.3430, lng: 132.3330 },
    ajina: { id: 'ajina', name: 'Ajina', nameJp: '阿品', km: 903.8, lat: 34.3180, lng: 132.3160 },
    miyojimaguchi: { id: 'miyojimaguchi', name: 'Miyajimaguchi', nameJp: '宮島口', km: 905.6, lat: 34.3120, lng: 132.3060 },
    maezora: { id: 'maezora', name: 'Maezora', nameJp: '前空', km: 907.4, lat: 34.2980, lng: 132.2960 },
    onoura: { id: 'onoura', name: 'Onoura', nameJp: '大野浦', km: 910.3, lat: 34.2810, lng: 132.2680 },
    kuba: { id: 'kuba', name: 'Kuba', nameJp: '玖波', km: 914.5, lat: 34.2540, lng: 132.2350 },
    otake: { id: 'otake', name: 'Otake', nameJp: '大竹', km: 918.9, lat: 34.2230, lng: 132.2220 },
    waki: { id: 'waki', name: 'Waki', nameJp: '和木', km: 921.4, lat: 34.2020, lng: 132.2190 },
    iwakuni: { id: 'iwakuni', name: 'Iwakuni', nameJp: '岩国', km: 925.9, lat: 34.1710, lng: 132.2250 },
    minami_iwakuni: { id: 'minami_iwakuni', name: 'Minami-Iwakuni', nameJp: '南岩国', km: 929.5, lat: 34.1480, lng: 132.2310 },
    fuju: { id: 'fuju', name: 'Fujyu', nameJp: '藤生', km: 932.1, lat: 34.1260, lng: 132.2310 },
    tsuzu: { id: 'tsuzu', name: 'Tsuzu', nameJp: '通津', km: 937.1, lat: 34.0850, lng: 132.2270 },
    yuu: { id: 'yuu', name: 'Yuu', nameJp: '由宇', km: 940.1, lat: 34.0620, lng: 132.2130 },
    oobatake: { id: 'oobatake', name: 'Obatake', nameJp: '大畠', km: 950.7, lat: 33.9570, lng: 132.1800 },
    yanai: { id: 'yanai', name: 'Yanai', nameJp: '柳井', km: 962.5, lat: 33.9610, lng: 132.1000 },
    tabuse: { id: 'tabuse', name: 'Tabuse', nameJp: '田布施', km: 968.7, lat: 33.9550, lng: 132.0370 },
    iwata_sanyo: { id: 'iwata_sanyo', name: 'Iwata', nameJp: '岩田', km: 974.1, lat: 33.9780, lng: 131.9930 },
    shimata: { id: 'shimata', name: 'Shimata', nameJp: '島田', km: 978.3, lat: 33.9870, lng: 131.9480 },
    hikari: { id: 'hikari', name: 'Hikari', nameJp: '光', km: 983.1, lat: 33.9750, lng: 131.9160 },
    kudamatsu: { id: 'kudamatsu', name: 'Kudamatsu', nameJp: '下松', km: 989.4, lat: 34.0090, lng: 131.8700 },
    kushigahama: { id: 'kushigahama', name: 'Kushigahama', nameJp: '櫛ヶ浜', km: 994.0, lat: 34.0300, lng: 131.8480 },
    // Tokuyama (Shared)
    shinnan_yo: { id: 'shinnan_yo', name: 'Shinnanyo', nameJp: '新南陽', km: 1003.3, lat: 34.0720, lng: 131.7820 },
    fukugawa: { id: 'fukugawa', name: 'Fukugawa', nameJp: '福川', km: 1007.1, lat: 34.0710, lng: 131.7450 },
    henota: { id: 'henota', name: 'Heta', nameJp: '戸田', km: 1010.9, lat: 34.0670, lng: 131.7060 },
    tonomi: { id: 'tonomi', name: 'Tonomi', nameJp: '富海', km: 1019.5, lat: 34.0410, lng: 131.6210 },
    hofu: { id: 'hofu', name: 'Hofu', nameJp: '防府', km: 1027.6, lat: 34.0530, lng: 131.5640 },
    daido: { id: 'daido', name: 'Daido', nameJp: '大道', km: 1035.4, lat: 34.0510, lng: 131.4810 },
    yotsutsuji: { id: 'yotsutsuji', name: 'Yotsutsuji', nameJp: '四辻', km: 1040.2, lat: 34.0720, lng: 131.4390 },
    // Shin-Yamaguchi (Shared)
    kagawa: { id: 'kagawa', name: 'Kagawa', nameJp: '嘉川', km: 1048.4, lat: 34.0740, lng: 131.3530 },
    hon_yura: { id: 'hon_yura', name: 'Hon-Yura', nameJp: '本由良', km: 1053.0, lat: 34.0560, lng: 131.3160 },
    ube: { id: 'ube', name: 'Ube', nameJp: '宇部', km: 1057.7, lat: 34.0070, lng: 131.2650, transfer: ['ube_line'] },
    onoda: { id: 'onoda', name: 'Onoda', nameJp: '小野田', km: 1063.9, lat: 34.0240, lng: 131.1820, transfer: ['onoda_line'] },
    // Asa (Shared)
    habu: { id: 'habu', name: 'Habu', nameJp: '埴生', km: 1069.7, lat: 34.0400, lng: 131.1110 },
    ozuki: { id: 'ozuki', name: 'Ozuki', nameJp: '小月', km: 1077.9, lat: 34.0530, lng: 131.0370 },
    chofu: { id: 'chofu', name: 'Chofu', nameJp: '長府', km: 1084.3, lat: 34.0200, lng: 130.9880 },
    // Shin-Shimonoseki (Shared)
    hatabu: { id: 'hatabu', name: 'Hatabu', nameJp: '幡生', km: 1090.9, lat: 33.9780, lng: 130.9300, transfer: ['sanin_main_line'] },
    shimonoseki: { id: 'shimonoseki', name: 'Shimonoseki', nameJp: '下関', km: 1094.4, lat: 33.9530, lng: 130.9250 },
    // Moji (Kyushu) - Included for connection
    moji: { id: 'moji', name: 'Moji', nameJp: '門司', km: 1100.7, lat: 33.9040, lng: 130.9320 },

    // San-in Main Line (Kyoto - Shimonoseki) - Select major stations + Kyoto section
    umekoji_kyotonishi: { id: 'umekoji_kyotonishi', name: 'Umekoji-Kyotonishi', nameJp: '梅小路京都西', km: 642.2, lat: 34.9870, lng: 135.7420 },
    tanbaguchi: { id: 'tanbaguchi', name: 'Tanbaguchi', nameJp: '丹波口', km: 643.0, lat: 34.9960, lng: 135.7420 },
    // Nijo (Shared)
    enmachi: { id: 'enmachi', name: 'Enmachi', nameJp: '円町', km: 646.3, lat: 35.0180, lng: 135.7310 },
    hanazono: { id: 'hanazono', name: 'Hanazono', nameJp: '花園', km: 647.4, lat: 35.0200, lng: 135.7200 },
    uzumasa: { id: 'uzumasa', name: 'Uzumasa', nameJp: '太秦', km: 649.1, lat: 35.0180, lng: 135.7050 },
    saga_arashiyama: { id: 'saga_arashiyama', name: 'Saga-Arashiyama', nameJp: '嵯峨嵐山', km: 650.8, lat: 35.0180, lng: 135.6810 },
    kameoka: { id: 'kameoka', name: 'Kameoka', nameJp: '亀岡', km: 660.7, lat: 35.0130, lng: 135.5830 },
    sonobe: { id: 'sonobe', name: 'Sonobe', nameJp: '園部', km: 674.7, lat: 35.1050, lng: 135.4740 },
    ayabe: { id: 'ayabe', name: 'Ayabe', nameJp: '綾部', km: 716.7, lat: 35.3000, lng: 135.2580 },
    fukuchiyama: { id: 'fukuchiyama', name: 'Fukuchiyama', nameJp: '福知山', km: 729.0, lat: 35.2950, lng: 135.1180, transfer: ['fukuchiyama_line'] },
    toyooka: { id: 'toyooka', name: 'Toyooka', nameJp: '豊岡', km: 788.9, lat: 35.5440, lng: 134.8190 },
    kinosaki_onsen: { id: 'kinosaki_onsen', name: 'Kinosaki Onsen', nameJp: '城崎温泉', km: 798.5, lat: 35.6240, lng: 134.8100 },
    tottori: { id: 'tottori', name: 'Tottori', nameJp: '鳥取', km: 870.8, lat: 35.4940, lng: 134.2260 },
    kurayoshi: { id: 'kurayoshi', name: 'Kurayoshi', nameJp: '倉吉', km: 910.6, lat: 35.4520, lng: 133.8560 },
    yonago: { id: 'yonago', name: 'Yonago', nameJp: '米子', km: 963.5, lat: 35.4230, lng: 133.3360 },
    matsue: { id: 'matsue', name: 'Matsue', nameJp: '松江', km: 992.0, lat: 35.4630, lng: 133.0640 },
    izumoshi: { id: 'izumoshi', name: 'Izumoshi', nameJp: '出雲市', km: 1025.1, lat: 35.3600, lng: 132.7560 },
    masuda: { id: 'masuda', name: 'Masuda', nameJp: '益田', km: 1142.7, lat: 34.6770, lng: 131.8390 },
    hagi: { id: 'hagi', name: 'Hagi', nameJp: '萩', km: 1201.9, lat: 34.4020, lng: 131.3990 },
    nagatoshi: { id: 'nagatoshi', name: 'Nagatoshi', nameJp: '長門市', km: 1233.6, lat: 34.3720, lng: 131.1890 },
};

export const JR_WEST_MAIN_ROUTES = [
    {
        id: 'sanyo_main_line',
        company: 'JR西日本',
        range: '姫路 ⇄ 門司',
        name: 'Sanyo Main Line',
        nameJp: '山陽本線',
        stations: [
            'himeji', 'agaho', 'hariima_katsuhara', 'aboshi', 'tatsuno', 'aioi',
            'une', 'kamigori', 'mitsuishi', 'yoshimaga', 'wake', 'kumayama', 'mantomi',
            'seto', 'johto', 'higashi_okayama', 'takashima', 'nishigawara', 'okayama',
            'kurashiki', 'nishi_achi', 'shin_kurashiki', 'konko', 'kamogata', 'satoshou',
            'kasaoka', 'daimon', 'higashi_fukuyama', 'fukuyama', 'bingo_akamasaka',
            'matsunaga', 'higashi_onomichi', 'onomichi', 'itozaki', 'mihara',
            'hongo_sanyo', 'kochi_sanyo', 'nyuno', 'shiraichi', 'saijo', 'hachihommatsu',
            'seno', 'nakano_higashi', 'aki_nakano', 'kaitaichi', 'mukainada', 'tenjingawa',
            'hiroshima', 'shin_hakushima', 'yokogawa', 'nishi_hiroshima', 'shin_inou_kuchi',
            'itsukaichi', 'hatsukaichi', 'miyauchi_kushido', 'ajina', 'miyojimaguchi',
            'maezora', 'onoura', 'kuba', 'otake', 'waki', 'iwakuni',
            'minami_iwakuni', 'fuju', 'tsuzu', 'yuu', 'oobatake', 'yanai', 'tabuse',
            'iwata_sanyo', 'shimata', 'hikari', 'kudamatsu', 'kushigahama', 'tokuyama',
            'shinnan_yo', 'fukugawa', 'tonomi', 'hofu', 'daido', 'yotsutsuji', 'shin_yamaguchi',
            'kagawa', 'hon_yura', 'ube', 'onoda', 'asa', 'habu', 'ozuki', 'chofu',
            'shin_shimonoseki', 'hatabu', 'shimonoseki', 'moji'
        ],
        description: 'JR West Sanyo Main Line',
        waypoints: {}
    },
    {
        id: 'sanin_main_line',
        company: 'JR西日本',
        range: '京都 ⇄ 下関',
        name: 'San-in Main Line',
        nameJp: '山陰本線',
        stations: [
            'kyoto', 'umekoji_kyotonishi', 'tanbaguchi', 'nijo', 'enmachi',
            'hanazono', 'uzumasa', 'saga_arashiyama', 'kameoka', 'sonobe',
            'ayabe', 'fukuchiyama', 'toyooka', 'kinosaki_onsen', 'tottori',
            'kurayoshi', 'yonago', 'matsue', 'izumoshi', 'masuda', 'hagi',
            'nagatoshi', 'hatabu', 'shimonoseki'
        ],
        description: 'JR West San-in Main Line (Select Stations)',
        waypoints: {}
    }
];

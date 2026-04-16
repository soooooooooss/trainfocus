
// 東海道・山陽・九州・西九州・東北・上越・北陸・山形・秋田・北海道新幹線

export const SHINKANSEN_STATIONS = {
    // Tokaido Shinkansen (Tokyo - Shin-Osaka)
    tokyo: {
        id: 'tokyo', name: 'Tokyo', nameJp: '東京', km: 0, lat: 35.6812, lng: 139.7671,
        shop: [
            { id: 'tokyo_banana', name: '東京ばな奈', price: 1000 }
        ]
    },
    shinagawa: { id: 'shinagawa', name: 'Shinagawa', nameJp: '品川', km: 6.8, lat: 35.6284, lng: 139.7387 },
    shin_yokohama: {
        id: 'shin_yokohama', name: 'Shin-Yokohama', nameJp: '新横浜', km: 28.8, lat: 35.5075, lng: 139.6175,
        shop: [
            { id: 'shumai_bento', name: 'シウマイ弁当', price: 900 }
        ]
    },
    odawara: { id: 'odawara', name: 'Odawara', nameJp: '小田原', km: 83.9, lat: 35.2562, lng: 139.1553 },
    atami: { id: 'atami', name: 'Atami', nameJp: '熱海', km: 104.6, lat: 35.1032, lng: 139.0777 },
    mishima: { id: 'mishima', name: 'Mishima', nameJp: '三島', km: 120.7, lat: 35.1264, lng: 138.9109 },
    shin_fuji: { id: 'shin_fuji', name: 'Shin-Fuji', nameJp: '新富士', km: 146.2, lat: 35.1610, lng: 138.6630 },
    shizuoka: {
        id: 'shizuoka', name: 'Shizuoka', nameJp: '静岡', km: 180.2, lat: 34.9716, lng: 138.3891,
        shop: [
            { id: 'unagi_pie', name: 'うなぎパイ', price: 1000 },
            { id: 'wasabi_zuke', name: 'わさび漬け', price: 600, }
        ]
    },
    kakegawa: { id: 'kakegawa', name: 'Kakegawa', nameJp: '掛川', km: 229.3, lat: 34.7690, lng: 138.0140 },
    hamamatsu: {
        id: 'hamamatsu', name: 'Hamamatsu', nameJp: '浜松', km: 257.1, lat: 34.7037, lng: 137.7347,
        shop: [
            { id: 'hamamatsu_gyoza', name: '浜松餃子', price: 1200 },
            { id: 'unagi_bento', name: 'うなぎ弁当', price: 2500 }
        ]
    },
    toyohashi: { id: 'toyohashi', name: 'Toyohashi', nameJp: '豊橋', km: 293.6, lat: 34.7629, lng: 137.3817 },
    mikawa_anjo: { id: 'mikawa_anjo', name: 'Mikawa-Anjo', nameJp: '三河安城', km: 336.3, lat: 34.9680, lng: 137.0600 },
    nagoya: {
        id: 'nagoya', name: 'Nagoya', nameJp: '名古屋', km: 366.0, lat: 35.1709, lng: 136.8815,
        shop: [
            { id: 'tebasaki', name: '手羽先', price: 1000 },
            { id: 'uiro', name: 'ういろう', price: 600 },
            { id: 'piyorin', name: 'ぴよりん', price: 1000 }
        ]
    },
    gifu_hashima: { id: 'gifu_hashima', name: 'Gifu-Hashima', nameJp: '岐阜羽島', km: 396.3, lat: 35.3157, lng: 136.6855 },
    maibara: { id: 'maibara', name: 'Maibara', nameJp: '米原', km: 445.9, lat: 35.3142, lng: 136.2900 },
    kyoto: {
        id: 'kyoto', name: 'Kyoto', nameJp: '京都', km: 513.6, lat: 34.9858, lng: 135.7588,
        shop: [
            { id: 'yatsuhashi', name: '八ツ橋', price: 600 },
            { id: 'matcha', name: '高級抹茶', price: 1200 }
        ], transfer: ['kyoto_sanin', 'thunderbird']
    },
    shin_osaka: {
        id: 'shin_osaka', name: 'Shin-Osaka', nameJp: '新大阪', km: 552.6, lat: 34.7335, lng: 135.5003,
        shop: [
            { id: 'takoyaki_set', name: 'たこ焼き', price: 800 },
            { id: '551_horai', name: '551豚まん', price: 900 }
        ], transfer: ['shin_osaka_m', 'sanyo_shinkansen', 'thunderbird']
    }, // Link to Midosuji

    // Sanyo Shinkansen (Shin-Osaka - Hakata)
    // base: Shin-Osaka 552.6
    shin_kobe: { id: 'shin_kobe', name: 'Shin-Kobe', nameJp: '新神戸', km: 585.2, lat: 34.7077, lng: 135.2000 },
    nishi_akashi: { id: 'nishi_akashi', name: 'Nishi-Akashi', nameJp: '西明石', km: 608.0, lat: 34.6650, lng: 134.9600, transfer: ['nishi_akashi_z'] },
    himeji: {
        id: 'himeji', name: 'Himeji', nameJp: '姫路', km: 640.5, lat: 34.8270, lng: 134.6900, transfer: ['himeji_z'],
        shop: [
            { id: 'himeji_oden', name: '姫路おでん', price: 800 },
            { id: 'almond_toast', name: 'アーモンドトースト', price: 500, type: 'food' }
        ]
    },
    aioi: { id: 'aioi', name: 'Aioi', nameJp: '相生', km: 660.0, lat: 34.8180, lng: 134.4750, transfer: ['aioi_z'] },
    okayama: {
        id: 'okayama', name: 'Okayama', nameJp: '岡山', km: 713.5, lat: 34.6660, lng: 133.9180, transfer: ['okayama_z', 'seto_ohashi_line'],
        shop: [
            { id: 'kibi_dango', name: 'きびだんご', price: 500 },
            { id: 'muscat', name: 'マスカット', price: 2000, type: 'food' }
        ]
    },
    shin_kurashiki: { id: 'shin_kurashiki', name: 'Shin-Kurashiki', nameJp: '新倉敷', km: 739.3, lat: 34.5660, lng: 133.7250 },
    fukuyama: { id: 'fukuyama', name: 'Fukuyama', nameJp: '福山', km: 770.3, lat: 34.4890, lng: 133.3610 },
    shin_onomichi: { id: 'shin_onomichi', name: 'Shin-Onomichi', nameJp: '新尾道', km: 790.4, lat: 34.4280, lng: 133.2050 },
    mihara: { id: 'mihara', name: 'Mihara', nameJp: '三原', km: 801.8, lat: 34.4060, lng: 133.0850 },
    higashi_hiroshima: { id: 'higashi_hiroshima', name: 'Higashi-Hiroshima', nameJp: '東広島', km: 833.5, lat: 34.4160, lng: 132.7440 },
    hiroshima: {
        id: 'hiroshima', name: 'Hiroshima', nameJp: '広島', km: 858.4, lat: 34.3970, lng: 132.4750,
        shop: [
            { id: 'momiji_manju', name: 'もみじ饅頭', price: 800 },
            { id: 'oyster', name: '牡蠣のオイル漬け', price: 1500 },
            { id: 'okonomiyaki', name: '広島風お好み焼き', price: 1000, type: 'food' }
        ]
    },
    shin_iwakuni: { id: 'shin_iwakuni', name: 'Shin-Iwakuni', nameJp: '新岩国', km: 893.4, lat: 34.1560, lng: 132.2030 },
    tokuyama: { id: 'tokuyama', name: 'Tokuyama', nameJp: '徳山', km: 937.2, lat: 34.0530, lng: 131.8030 },
    shin_yamaguchi: { id: 'shin_yamaguchi', name: 'Shin-Yamaguchi', nameJp: '新山口', km: 979.8, lat: 34.0930, lng: 131.3960 },
    asa: { id: 'asa', name: 'Asa', nameJp: '厚狭', km: 1005.1, lat: 34.0530, lng: 131.1570 },
    shin_shimonoseki: { id: 'shin_shimonoseki', name: 'Shin-Shimonoseki', nameJp: '新下関', km: 1031.8, lat: 34.0040, lng: 130.9490 },
    kokura: {
        id: 'kokura', name: 'Kokura', nameJp: '小倉', km: 1050.5, lat: 33.8860, lng: 130.8820,
        shop: [
            { id: 'yaki_udon', name: '焼きうどん', price: 700 },
            { id: 'nukamiso_daki', name: 'ぬかみそだき', price: 800 },
            { id: 'shiroya_bread', name: 'シロヤのサニーパン', price: 300, type: 'food' }
        ]
    },
    hakata: {
        id: 'hakata', name: 'Hakata', nameJp: '博多', km: 1106.3, lat: 33.5890, lng: 130.4200,
        shop: [
            { id: 'mentaiko', name: '辛子明太子', price: 1500 },
            { id: 'hakata_ramen', name: '博多ラーメンセット', price: 1000, type: 'food' }
        ]
    },

    // Tohoku Shinkansen
    omiya: { id: 'omiya', name: 'Omiya', nameJp: '大宮', km: 30.3, lat: 35.9063, lng: 139.6240 },
    oyama: { id: 'oyama', name: 'Oyama', nameJp: '小山', km: 80.6, lat: 36.3158, lng: 139.8039 },
    utsunomiya: {
        id: 'utsunomiya', name: 'Utsunomiya', nameJp: '宇都宮', km: 109.5, lat: 36.5590, lng: 139.9010,
        shop: [
            { id: 'utsunomiya_gyoza', name: '宇都宮餃子', price: 1000 },
            { id: 'lemon_milk', name: 'レモン牛乳', price: 200, type: 'food' }
        ]
    },
    nasushiobara: { id: 'nasushiobara', name: 'Nasushiobara', nameJp: '那須塩原', km: 157.8, lat: 36.9317, lng: 139.9872 },
    shin_shirakawa: { id: 'shin_shirakawa', name: 'Shin-Shirakawa', nameJp: '新白河', km: 185.4, lat: 37.1228, lng: 140.1894 },
    koriyama: {
        id: 'koriyama', name: 'Koriyama', nameJp: '郡山', km: 226.7, lat: 37.3990, lng: 140.3880,
        shop: [
            { id: 'mamador', name: 'ままどおる', price: 600 },
            { id: 'usukawa_manju', name: '薄皮饅頭', price: 500, type: 'food' }
        ]
    },
    fukushima: { id: 'fukushima', name: 'Fukushima', nameJp: '福島', km: 272.8, lat: 37.7540, lng: 140.4570 },
    shiroishizao: { id: 'shiroishizao', name: 'Shiroishi-Zao', nameJp: '白石蔵王', km: 306.8, lat: 38.0016, lng: 140.6406 },
    sendai: {
        id: 'sendai', name: 'Sendai', nameJp: '仙台', km: 351.8, lat: 38.2600, lng: 140.8820,
        shop: [
            { id: 'gyutan', name: '厚切り牛タン', price: 3000 },
            { id: 'zunda_mochi', name: 'ずんだ餅', price: 600 },
            { id: 'hagi_no_tsuki', name: '萩の月', price: 1200, type: 'food' }
        ]
    },
    furukawa: { id: 'furukawa', name: 'Furukawa', nameJp: '古川', km: 395.0, lat: 38.5720, lng: 140.9540 },
    kurikoma_kogen: { id: 'kurikoma_kogen', name: 'Kurikoma-Kogen', nameJp: 'くりこま高原', km: 416.2, lat: 38.8152, lng: 141.0267 },
    ichinoseki: { id: 'ichinoseki', name: 'Ichinoseki', nameJp: '一ノ関', km: 445.1, lat: 38.9260, lng: 141.1390 },
    mizusawa_esashi: { id: 'mizusawa_esashi', name: 'Mizusawa-Esashi', nameJp: '水沢江刺', km: 470.1, lat: 39.1465, lng: 141.1664 },
    kitakami: { id: 'kitakami', name: 'Kitakami', nameJp: '北上', km: 487.6, lat: 39.2818, lng: 141.1219 },
    shin_hanamaki: { id: 'shin_hanamaki', name: 'Shin-Hanamaki', nameJp: '新花巻', km: 500.0, lat: 39.4069, lng: 141.1764 },
    morioka: {
        id: 'morioka', name: 'Morioka', nameJp: '盛岡', km: 535.3, lat: 39.7010, lng: 141.1360,
        shop: [
            { id: 'wanko_soba', name: 'わんこそばセット', price: 1500 },
            { id: 'morioka_reimen', name: '盛岡冷麺', price: 1000 },
            { id: 'jajamen', name: 'じゃじゃ麺', price: 900, type: 'food' }
        ]
    },
    iwate_numakunai: { id: 'iwate_numakunai', name: 'Iwate-Numakunai', nameJp: 'いわて沼宮内', km: 566.4, lat: 39.9630, lng: 141.2140 },
    ninohe: { id: 'ninohe', name: 'Ninohe', nameJp: '二戸', km: 601.0, lat: 40.2590, lng: 141.2850 },
    hachinohe: { id: 'hachinohe', name: 'Hachinohe', nameJp: '八戸', km: 631.9, lat: 40.5090, lng: 141.4330 },
    shichinohe_towada: { id: 'shichinohe_towada', name: 'Shichinohe-Towada', nameJp: '七戸十和田', km: 668.0, lat: 40.7200, lng: 141.1560 },
    shin_aomori: {
        id: 'shin_aomori', name: 'Shin-Aomori', nameJp: '新青森', km: 713.7, lat: 40.8280, lng: 140.6940,
        shop: [
            { id: 'apple_juice', name: '青森りんごジュース', price: 200 },
            { id: 'nebuta_mask', name: 'ねぶたのお面', price: 1500, type: 'souvenir' }
        ]
    },

    // Joetsu Shinkansen
    kumagaya: { id: 'kumagaya', name: 'Kumagaya', nameJp: '熊谷', km: 64.7, lat: 36.1398, lng: 139.3894 },
    honjo_waseda: { id: 'honjo_waseda', name: 'Honjo-Waseda', nameJp: '本庄早稲田', km: 86.0, lat: 36.2198, lng: 139.1788 },
    takasaki: {
        id: 'takasaki', name: 'Takasaki', nameJp: '高崎', km: 105.0, lat: 36.3220, lng: 139.0125,
        shop: [
            { id: 'daruma_bento', name: 'だるま弁当', price: 1100 },
            { id: 'gateau_rusk', name: 'ガトーフェスタハラダ', price: 1000, type: 'food' }
        ]
    },
    jomo_kogen: { id: 'jomo_kogen', name: 'Jomo-Kogen', nameJp: '上毛高原', km: 152.4, lat: 36.6933, lng: 138.9772 },
    echigo_yuzawa: { id: 'echigo_yuzawa', name: 'Echigo-Yuzawa', nameJp: '越後湯沢', km: 199.2, lat: 36.9360, lng: 138.8097 },
    urasa: { id: 'urasa', name: 'Urasa', nameJp: '浦佐', km: 228.9, lat: 37.1683, lng: 138.9228 },
    nagaoka: { id: 'nagaoka', name: 'Nagaoka', nameJp: '長岡', km: 270.6, lat: 37.4475, lng: 138.8536 },
    tsubame_sanjo: { id: 'tsubame_sanjo', name: 'Tsubame-Sanjo', nameJp: '燕三条', km: 293.8, lat: 37.6483, lng: 138.9388 },
    niigata: {
        id: 'niigata', name: 'Niigata', nameJp: '新潟', km: 333.9, lat: 37.9120, lng: 139.0600,
        shop: [
            { id: 'koshihikari', name: '魚沼産コシヒカリ', price: 1500 },
            { id: 'sake', name: '純米大吟醸', price: 3000 },
            { id: 'sasa_dango', name: '笹団子', price: 700, type: 'food' }
        ]
    },

    // Hokuriku Shinkansen
    annaka_haruna: { id: 'annaka_haruna', name: 'Annaka-Haruna', nameJp: '安中榛名', km: 123.5, lat: 36.3190, lng: 138.8500 },
    karuizawa: { id: 'karuizawa', name: 'Karuizawa', nameJp: '軽井沢', km: 146.8, lat: 36.3420, lng: 138.6360 },
    sakudaira: { id: 'sakudaira', name: 'Sakudaira', nameJp: '佐久平', km: 164.4, lat: 36.2770, lng: 138.4630 },
    ueda: { id: 'ueda', name: 'Ueda', nameJp: '上田', km: 189.2, lat: 36.3890, lng: 138.2500 },
    nagano: { id: 'nagano', name: 'Nagano', nameJp: '長野', km: 222.4, lat: 36.6430, lng: 138.1880 },
    iiyama: { id: 'iiyama', name: 'Iiyama', nameJp: '飯山', km: 252.3, lat: 36.8520, lng: 138.3630 },
    joetsu_myoko: { id: 'joetsu_myoko', name: 'Joetsu-Myoko', nameJp: '上越妙高', km: 281.9, lat: 37.0620, lng: 138.2400 },
    itoigawa: { id: 'itoigawa', name: 'Itoigawa', nameJp: '糸魚川', km: 319.0, lat: 37.0360, lng: 137.8600 },
    kurobe_unazukionsen: { id: 'kurobe_unazukionsen', name: 'Kurobe-Unazukionsen', nameJp: '黒部宇奈月温泉', km: 358.5, lat: 36.8770, lng: 137.4800 },
    toyama: { id: 'toyama', name: 'Toyama', nameJp: '富山', km: 391.9, lat: 36.7010, lng: 137.2130 },
    shin_takaoka: { id: 'shin_takaoka', name: 'Shin-Takaoka', nameJp: '新高岡', km: 410.8, lat: 36.7270, lng: 137.0160 },
    kanazawa: {
        id: 'kanazawa', name: 'Kanazawa', nameJp: '金沢', km: 450.5, lat: 36.5780, lng: 136.6480,
        shop: [
            { id: 'gold_ice', name: '金箔ソフト', price: 800 },
            { id: 'seafood_bowl', name: '海鮮丼', price: 2500 },
            { id: 'kutani_yaki', name: '九谷焼の小皿', price: 2000, type: 'souvenir' }
        ]
    },
    komatsu: { id: 'komatsu', name: 'Komatsu', nameJp: '小松', km: 476.4, lat: 36.4020, lng: 136.4520 },
    kaga_onsen: { id: 'kaga_onsen', name: 'Kaga-Onsen', nameJp: '加賀温泉', km: 490.5, lat: 36.3150, lng: 136.3570 },
    awara_onsen: { id: 'awara_onsen', name: 'Awara-Onsen', nameJp: '芦原温泉', km: 506.7, lat: 36.2160, lng: 136.2300 },
    fukui: { id: 'fukui', name: 'Fukui', nameJp: '福井', km: 524.1, lat: 36.0620, lng: 136.2210 },
    echizen_takefu: { id: 'echizen_takefu', name: 'Echizen-Takefu', nameJp: '越前たけふ', km: 543.1, lat: 35.8950, lng: 136.1950 },
    tsuruga: {
        id: 'tsuruga', name: 'Tsuruga', nameJp: '敦賀', km: 574.7, lat: 35.6420, lng: 136.0750,
        shop: [
            { id: 'yaki_saba', name: '焼き鯖寿司', price: 1200, type: 'food' }
        ], transfer: ['thunderbird']
    },

    // Yamagata Shinkansen
    yonezawa: { id: 'yonezawa', name: 'Yonezawa', nameJp: '米沢', km: 312.9, lat: 37.9100, lng: 140.1160 },
    takahata: { id: 'takahata', name: 'Takahata', nameJp: '高畠', km: 322.7, lat: 38.0030, lng: 140.1500 },
    akayu: { id: 'akayu', name: 'Akayu', nameJp: '赤湯', km: 328.9, lat: 38.0480, lng: 140.1470 },
    kaminoyama_onsen: { id: 'kaminoyama_onsen', name: 'Kaminoyama-Onsen', nameJp: 'かみのやま温泉', km: 347.8, lat: 38.1560, lng: 140.2760 },
    yamagata: {
        id: 'yamagata', name: 'Yamagata', nameJp: '山形', km: 359.9, lat: 38.2480, lng: 140.3260,
        shop: [
            { id: 'sakurambo', name: 'さくらんぼ', price: 1000 },
            { id: 'imoni', name: '芋煮', price: 800, type: 'food' }
        ]
    },
    tendo: { id: 'tendo', name: 'Tendo', nameJp: '天童', km: 373.2, lat: 38.3580, lng: 140.3700 },
    sakurambo_higashine: { id: 'sakurambo_higashine', name: 'Sakurambo-Higashine', nameJp: 'さくらんぼ東根', km: 380.9, lat: 38.4280, lng: 140.3780 },
    murayama: { id: 'murayama', name: 'Murayama', nameJp: '村山', km: 386.3, lat: 38.4780, lng: 140.3800 },
    oishida: { id: 'oishida', name: 'Oishida', nameJp: '大石田', km: 399.7, lat: 38.5940, lng: 140.3720 },
    shinjo: { id: 'shinjo', name: 'Shinjo', nameJp: '新庄', km: 421.4, lat: 38.7650, lng: 140.3010 },

    // Akita Shinkansen
    shizukuishi: { id: 'shizukuishi', name: 'Shizukuishi', nameJp: '雫石', km: 551.3, lat: 39.6960, lng: 141.0180 },
    tazawako: { id: 'tazawako', name: 'Tazawako', nameJp: '田沢湖', km: 575.4, lat: 39.7000, lng: 140.7220 },
    kakunodate: { id: 'kakunodate', name: 'Kakunodate', nameJp: '角館', km: 594.8, lat: 39.5910, lng: 140.5630 },
    omagari: { id: 'omagari', name: 'Omagari', nameJp: '大曲', km: 610.8, lat: 39.4650, lng: 140.4800 },
    akita: {
        id: 'akita', name: 'Akita', nameJp: '秋田', km: 662.6, lat: 39.7160, lng: 140.1290,
        shop: [
            { id: 'kiritanpo', name: 'きりたんぽ鍋', price: 1200 },
            { id: 'inaniwa_udon', name: '稲庭うどん', price: 1000, type: 'food' }
        ]
    },

    // Hokkaido Shinkansen
    okutsugaru_imabetsu: { id: 'okutsugaru_imabetsu', name: 'Okutsugaru-Imabetsu', nameJp: '奥津軽いまべつ', km: 752.2, lat: 41.1500, lng: 140.5160 },
    kikonai: { id: 'kikonai', name: 'Kikonai', nameJp: '木古内', km: 827.0, lat: 41.6780, lng: 140.4340 },
    shin_hakodate_hokuto: {
        id: 'shin_hakodate_hokuto', name: 'Shin-Hakodate-Hokuto', nameJp: '新函館北斗', km: 862.5, lat: 41.9050, lng: 140.6480,
        shop: [
            { id: 'melon_jelly', name: '夕張メロンゼリー', price: 600 },
            { id: 'ika_meshi', name: 'いかめし', price: 800, type: 'food' }
        ]
    },

    // Kyushu Shinkansen
    shin_tosu: { id: 'shin_tosu', name: 'Shin-Tosu', nameJp: '新鳥栖', km: 1134.9, lat: 33.3730, lng: 130.4900 },
    kurume: { id: 'kurume', name: 'Kurume', nameJp: '久留米', km: 1142.0, lat: 33.3196, lng: 130.5083 },
    chikugo_funagoya: { id: 'chikugo_funagoya', name: 'Chikugo-Funagoya', nameJp: '筑後船小屋', km: 1157.8, lat: 33.1780, lng: 130.4930 },
    shin_omuta: { id: 'shin_omuta', name: 'Shin-Omuta', nameJp: '新大牟田', km: 1175.6, lat: 33.0640, lng: 130.4930 },
    shin_tamana: { id: 'shin_tamana', name: 'Shin-Tamana', nameJp: '新玉名', km: 1204.0, lat: 32.9440, lng: 130.5690 },
    kumamoto: {
        id: 'kumamoto', name: 'Kumamoto', nameJp: '熊本', km: 1224.7, lat: 32.7900, lng: 130.6860,
        shop: [
            { id: 'karashi_renkon', name: 'からし蓮根', price: 1200 },
            { id: 'ikinari_dango', name: 'いきなり団子', price: 200 },
            { id: 'kumamoto_ramen', name: '熊本ラーメン', price: 900, type: 'food' }
        ]
    },
    shin_yatsushiro: { id: 'shin_yatsushiro', name: 'Shin-Yatsushiro', nameJp: '新八代', km: 1257.6, lat: 32.5180, lng: 130.6350 },
    shin_minamata: { id: 'shin_minamata', name: 'Shin-Minamata', nameJp: '新水俣', km: 1300.4, lat: 32.2220, lng: 130.4350 },
    izumi: { id: 'izumi', name: 'Izumi', nameJp: '出水', km: 1316.4, lat: 32.0880, lng: 130.3420 },
    sendai_kagoshima: { id: 'sendai_kagoshima', name: 'Sendai (Kagoshima)', nameJp: '川内', km: 1349.1, lat: 31.8150, lng: 130.3120 },
    kagoshima_chuo: {
        id: 'kagoshima_chuo', name: 'Kagoshima-Chuo', nameJp: '鹿児島中央', km: 1395.2, lat: 31.5850, lng: 130.5410,
        shop: [
            { id: 'satsuma_age', name: 'さつま揚げ', price: 700 },
            { id: 'shirokuma', name: '白くまアイス', price: 400 },
            { id: 'kurobuta_man', name: '黒豚まん', price: 350, type: 'food' }
        ]
    },

    // Nishi-Kyushu Shinkansen
    ureshino_onsen: { id: 'ureshino_onsen', name: 'Ureshino-Onsen', nameJp: '嬉野温泉', km: 1198.2, lat: 33.0970, lng: 129.9820 },
    shin_omura: { id: 'shin_omura', name: 'Shin-Omura', nameJp: '新大村', km: 1219.5, lat: 32.9230, lng: 129.9570 },
    isahaya: { id: 'isahaya', name: 'Isahaya', nameJp: '諫早', km: 1232.0, lat: 32.8500, lng: 130.0400 },
    nagasaki: {
        id: 'nagasaki', name: 'Nagasaki', nameJp: '長崎', km: 1253.3, lat: 32.7520, lng: 129.8700,
        shop: [
            { id: 'castella', name: 'カステラ', price: 1200 },
            { id: 'champon', name: 'ちゃんぽん麺', price: 800, type: 'food' }
        ]
    },
};

export const SHINKANSEN_ROUTES = [
    {
        id: 'tokaido_shinkansen',
        company: 'JR東海',
        range: '東京 ⇄ 新大阪',
        name: 'Tokaido Shinkansen',
        nameJp: '東海道新幹線',
        stations: [
            'tokyo', 'shinagawa', 'shin_yokohama', 'odawara', 'atami', 'mishima',
            'shin_fuji', 'shizuoka', 'kakegawa', 'hamamatsu', 'toyohashi',
            'mikawa_anjo', 'nagoya', 'gifu_hashima', 'maibara', 'kyoto', 'shin_osaka'
        ],
        waypoints: {
            'odawara-atami': [
                [35.2285, 139.1030],
                [35.1388, 139.0763]
            ],
            'atami-mishima': [
                [35.1147, 139.0069]
            ],
            'mishima-shizuoka': [
                [35.1436, 138.6836],
                [35.0485, 138.5303]
            ],
            'shizuoka-hamamatsu': [
                [34.8690, 138.2560],
                [34.7679, 138.0163],
                [34.7088, 137.8349]
            ],
            'hamamatsu-toyohashi': [
                [34.6888, 137.6063],
                [34.7214, 137.4727]
            ],
            'maibara-kyoto': [
                [35.2500, 136.1500],
                [35.1500, 136.0500],
                [35.0500, 135.9500]
            ]
        }
    },
    {
        id: 'tohoku_shinkansen',
        company: 'JR東日本',
        range: '東京 ⇄ 新青森',
        name: 'Tohoku Shinkansen',
        nameJp: '東北新幹線',
        stations: [
            'tokyo', 'ueno', 'omiya', 'oyama', 'utsunomiya', 'nasushiobara', 'shin_shirakawa',
            'koriyama', 'fukushima', 'shiroishizao', 'sendai', 'furukawa', 'kurikoma_kogen',
            'ichinoseki', 'mizusawa_esashi', 'kitakami', 'shin_hanamaki', 'morioka',
            'iwate_numakunai', 'ninohe', 'hachinohe', 'shichinohe_towada', 'shin_aomori'
        ],
        description: 'JR East Shinkansen from Tokyo to Aomori',
        waypoints: {}
    },
    {
        id: 'sanyo_shinkansen',
        company: 'JR西日本',
        range: '新大阪 ⇄ 博多',
        name: 'Sanyo Shinkansen',
        nameJp: '山陽新幹線',
        stations: [
            'shin_osaka', 'shin_kobe', 'nishi_akashi', 'himeji', 'aioi',
            'okayama', 'shin_kurashiki', 'fukuyama', 'shin_onomichi', 'mihara',
            'higashi_hiroshima', 'hiroshima', 'shin_iwakuni', 'tokuyama', 'shin_yamaguchi',
            'asa', 'shin_shimonoseki', 'kokura', 'hakata'
        ],
        description: 'JR West Shinkansen from Shin-Osaka to Hakata',
        waypoints: {}
    },
    {
        id: 'joetsu_shinkansen',
        company: 'JR東日本',
        range: '東京 ⇄ 新潟',
        name: 'Joetsu Shinkansen',
        nameJp: '上越新幹線',
        stations: [
            'tokyo', 'ueno', 'omiya', 'kumagaya', 'honjo_waseda', 'takasaki',
            'jomo_kogen', 'echigo_yuzawa', 'urasa', 'nagaoka', 'tsubame_sanjo', 'niigata'
        ],
        description: 'JR East Shinkansen from Tokyo to Niigata',
        waypoints: {}
    },
    {
        id: 'hokuriku_shinkansen',
        company: 'JR東日本・西日本',
        range: '東京 ⇄ 敦賀',
        name: 'Hokuriku Shinkansen',
        nameJp: '北陸新幹線',
        stations: [
            'tokyo', 'ueno', 'omiya', 'kumagaya', 'honjo_waseda', 'takasaki',
            'annaka_haruna', 'karuizawa', 'sakudaira', 'ueda', 'nagano',
            'iiyama', 'joetsu_myoko', 'itoigawa', 'kurobe_unazukionsen', 'toyama',
            'shin_takaoka', 'kanazawa', 'komatsu', 'kaga_onsen', 'awara_onsen', 'fukui',
            'echizen_takefu', 'tsuruga'
        ],
        description: 'JR East/West Shinkansen from Tokyo to Tsuruga',
        waypoints: {}
    },
    {
        id: 'yamagata_shinkansen',
        company: 'JR東日本',
        range: '東京 ⇄ 新庄',
        name: 'Yamagata Shinkansen',
        nameJp: '山形新幹線',
        stations: [
            'tokyo', 'ueno', 'omiya', 'fukushima',
            'yonezawa', 'takahata', 'akayu', 'kaminoyama_onsen', 'yamagata',
            'tendo', 'sakurambo_higashine', 'murayama', 'oishida', 'shinjo'
        ],
        description: 'JR East Mini-Shinkansen to Shinjo',
        waypoints: {}
    },
    {
        id: 'akita_shinkansen',
        company: 'JR東日本',
        range: '東京 ⇄ 秋田',
        name: 'Akita Shinkansen',
        nameJp: '秋田新幹線',
        stations: [
            'tokyo', 'ueno', 'omiya', 'morioka',
            'shizukuishi', 'tazawako', 'kakunodate', 'omagari', 'akita'
        ],
        description: 'JR East Mini-Shinkansen to Akita',
        waypoints: {}
    },
    {
        id: 'hokkaido_shinkansen',
        company: 'JR北海道',
        range: '新青森 ⇄ 新函館北斗',
        name: 'Hokkaido Shinkansen',
        nameJp: '北海道新幹線',
        stations: [
            'tokyo', 'ueno', 'omiya', 'sendai', 'morioka',
            'shin_aomori', 'okutsugaru_imabetsu', 'kikonai', 'shin_hakodate_hokuto'
        ],
        description: 'JR Hokkaido Shinkansen to Hakodate',
        waypoints: {}
    },
    {
        id: 'kyushu_shinkansen',
        company: 'JR九州',
        range: '博多 ⇄ 鹿児島中央',
        name: 'Kyushu Shinkansen',
        nameJp: '九州新幹線',
        stations: [
            'hakata', 'shin_tosu', 'kurume', 'chikugo_funagoya', 'shin_omuta', 'shin_tamana',
            'kumamoto', 'shin_yatsushiro', 'shin_minamata', 'izumi', 'sendai_kagoshima', 'kagoshima_chuo'
        ],
        description: 'JR Kyushu Shinkansen from Hakata to Kagoshima-Chuo',
        waypoints: {}
    },
    {
        id: 'nishi_kyushu_shinkansen',
        company: 'JR九州',
        range: '武雄温泉 ⇄ 長崎',
        name: 'Nishi-Kyushu Shinkansen',
        nameJp: '西九州新幹線',
        stations: [
            'takeo_onsen', 'ureshino_onsen', 'shin_omura', 'isahaya', 'nagasaki'
        ],
        description: 'JR Kyushu Shinkansen from Takeo-Onsen to Nagasaki',
        waypoints: {}
    }
];

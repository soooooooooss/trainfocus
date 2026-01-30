// 東海道新幹線駅データ (東京〜新大阪)
// 座標: 実際の緯度経度 (Lat, Lng)
export const STATIONS = {
    tokyo: { id: 'tokyo', name: 'Tokyo', nameJp: '東京', km: 0, lat: 35.6812, lng: 139.7671 },
    shinagawa: { id: 'shinagawa', name: 'Shinagawa', nameJp: '品川', km: 6.8, lat: 35.6284, lng: 139.7387 },
    shin_yokohama: { id: 'shin_yokohama', name: 'Shin-Yokohama', nameJp: '新横浜', km: 28.8, lat: 35.5075, lng: 139.6175 },
    odawara: { id: 'odawara', name: 'Odawara', nameJp: '小田原', km: 83.9, lat: 35.2562, lng: 139.1553 },
    atami: { id: 'atami', name: 'Atami', nameJp: '熱海', km: 104.6, lat: 35.1032, lng: 139.0777 },
    mishima: { id: 'mishima', name: 'Mishima', nameJp: '三島', km: 120.7, lat: 35.1264, lng: 138.9109 },
    shin_fuji: { id: 'shin_fuji', name: 'Shin-Fuji', nameJp: '新富士', km: 146.2, lat: 35.1610, lng: 138.6630 },
    shizuoka: { id: 'shizuoka', name: 'Shizuoka', nameJp: '静岡', km: 180.2, lat: 34.9716, lng: 138.3891 },
    kakegawa: { id: 'kakegawa', name: 'Kakegawa', nameJp: '掛川', km: 229.3, lat: 34.7690, lng: 138.0140 },
    hamamatsu: { id: 'hamamatsu', name: 'Hamamatsu', nameJp: '浜松', km: 257.1, lat: 34.7037, lng: 137.7347 },
    toyohashi: { id: 'toyohashi', name: 'Toyohashi', nameJp: '豊橋', km: 293.6, lat: 34.7629, lng: 137.3817 },
    mikawa_anjo: { id: 'mikawa_anjo', name: 'Mikawa-Anjo', nameJp: '三河安城', km: 336.3, lat: 34.9680, lng: 137.0600 },
    nagoya: { id: 'nagoya', name: 'Nagoya', nameJp: '名古屋', km: 366.0, lat: 35.1709, lng: 136.8815 },
    gifu_hashima: { id: 'gifu_hashima', name: 'Gifu-Hashima', nameJp: '岐阜羽島', km: 396.3, lat: 35.3157, lng: 136.6855 },
    maibara: { id: 'maibara', name: 'Maibara', nameJp: '米原', km: 445.9, lat: 35.3142, lng: 136.2900 },
    kyoto: { id: 'kyoto', name: 'Kyoto', nameJp: '京都', km: 513.6, lat: 34.9858, lng: 135.7588 },
    shin_osaka: { id: 'shin_osaka', name: 'Shin-Osaka', nameJp: '新大阪', km: 552.6, lat: 34.7335, lng: 135.5003, transfer: ['shin_osaka_m', 'sanyo_shinkansen'] }, // Link to Midosuji
    // Yamanote...


    yurakucho: { id: 'yurakucho', name: 'Yurakucho', nameJp: '有楽町', km: 0.8, lat: 35.6751, lng: 139.7633 },
    shimbashi: { id: 'shimbashi', name: 'Shimbashi', nameJp: '新橋', km: 1.9, lat: 35.6664, lng: 139.7583 },
    hamamatsucho: { id: 'hamamatsucho', name: 'Hamamatsucho', nameJp: '浜松町', km: 3.1, lat: 35.6554, lng: 139.7571 },
    tamachi: { id: 'tamachi', name: 'Tamachi', nameJp: '田町', km: 4.6, lat: 35.6457, lng: 139.7476 },
    // Takanawa Gateway skippable for retro feel? defaulting to modern.
    takanawa_gw: { id: 'takanawa_gw', name: 'Takanawa Gateway', nameJp: '高輪GW', km: 5.9, lat: 35.6355, lng: 139.7407 },
    osaki: { id: 'osaki', name: 'Osaki', nameJp: '大崎', km: 8.9, lat: 35.6198, lng: 139.7282 },
    gotanda: { id: 'gotanda', name: 'Gotanda', nameJp: '五反田', km: 9.8, lat: 35.6262, lng: 139.7236 },
    meguro: { id: 'meguro', name: 'Meguro', nameJp: '目黒', km: 11.0, lat: 35.6340, lng: 139.7158 },
    ebisu: { id: 'ebisu', name: 'Ebisu', nameJp: '恵比寿', km: 12.5, lat: 35.6467, lng: 139.7101 },
    shibuya: { id: 'shibuya', name: 'Shibuya', nameJp: '渋谷', km: 14.1, lat: 35.6580, lng: 139.7016 },
    harajuku: { id: 'harajuku', name: 'Harajuku', nameJp: '原宿', km: 15.3, lat: 35.6702, lng: 139.7027 },
    yoyogi: { id: 'yoyogi', name: 'Yoyogi', nameJp: '代々木', km: 16.8, lat: 35.6830, lng: 139.7020 },
    shinjuku: { id: 'shinjuku', name: 'Shinjuku', nameJp: '新宿', km: 17.5, lat: 35.6896, lng: 139.7005 },
    shin_okubo: { id: 'shin_okubo', name: 'Shin-Okubo', nameJp: '新大久保', km: 18.8, lat: 35.7012, lng: 139.7000 },
    takadanobaba: { id: 'takadanobaba', name: 'Takadanobaba', nameJp: '高田馬場', km: 20.2, lat: 35.7126, lng: 139.7038 },
    mejiro: { id: 'mejiro', name: 'Mejiro', nameJp: '目白', km: 21.1, lat: 35.7212, lng: 139.7066 },
    ikebukuro: { id: 'ikebukuro', name: 'Ikebukuro', nameJp: '池袋', km: 22.3, lat: 35.7295, lng: 139.7109 },
    otsuka: { id: 'otsuka', name: 'Otsuka', nameJp: '大塚', km: 24.1, lat: 35.7318, lng: 139.7281 },
    sugamo: { id: 'sugamo', name: 'Sugamo', nameJp: '巣鴨', km: 25.2, lat: 35.7334, lng: 139.7395 },
    komagome: { id: 'komagome', name: 'Komagome', nameJp: '駒込', km: 25.9, lat: 35.7365, lng: 139.7469 },
    tabata: { id: 'tabata', name: 'Tabata', nameJp: '田端', km: 27.5, lat: 35.7381, lng: 139.7608 },
    nishi_nippori: { id: 'nishi_nippori', name: 'Nishi-Nippori', nameJp: '西日暮里', km: 28.3, lat: 35.7320, lng: 139.7668 },
    nippori: { id: 'nippori', name: 'Nippori', nameJp: '日暮里', km: 28.8, lat: 35.7281, lng: 139.7706 },
    uguisudani: { id: 'uguisudani', name: 'Uguisudani', nameJp: '鶯谷', km: 29.9, lat: 35.7214, lng: 139.7780 },
    ueno: { id: 'ueno', name: 'Ueno', nameJp: '上野', km: 31.0, lat: 35.7141, lng: 139.7774 },
    okachimachi: { id: 'okachimachi', name: 'Okachimachi', nameJp: '御徒町', km: 31.6, lat: 35.7075, lng: 139.7747 },
    akihabara: { id: 'akihabara', name: 'Akihabara', nameJp: '秋葉原', km: 32.6, lat: 35.6983, lng: 139.7731 },
    kanda: { id: 'kanda', name: 'Kanda', nameJp: '神田', km: 33.3, lat: 35.6918, lng: 139.7709 },
    // Kyoto Municipal Subway Karasuma Line
    kokusaikaikan: { id: 'kokusaikaikan', name: 'Kokusaikaikan', nameJp: '国際会館', km: 0.0, lat: 35.0633, lng: 135.7865 },
    matsugasaki: { id: 'matsugasaki', name: 'Matsugasaki', nameJp: '松ヶ崎', km: 1.6, lat: 35.0531, lng: 135.7801 },
    kitayama: { id: 'kitayama', name: 'Kitayama', nameJp: '北山', km: 2.6, lat: 35.0494, lng: 135.7663 },
    kitaoji: { id: 'kitaoji', name: 'Kitaoji', nameJp: '北大路', km: 3.8, lat: 35.0442, lng: 135.7588 },
    kuramaguchi: { id: 'kuramaguchi', name: 'Kuramaguchi', nameJp: '鞍馬口', km: 4.6, lat: 35.0371, lng: 135.7588 },
    imadegawa: { id: 'imadegawa', name: 'Imadegawa', nameJp: '今出川', km: 5.4, lat: 35.0304, lng: 135.7589 },
    marutamachi: { id: 'marutamachi', name: 'Marutamachi', nameJp: '丸太町', km: 6.9, lat: 35.0175, lng: 135.7594 },
    karasumaoike: { id: 'karasumaoike', name: 'Karasuma Oike', nameJp: '烏丸御池', km: 7.6, lat: 35.0104, lng: 135.7597 },
    shijo: { id: 'shijo', name: 'Shijo', nameJp: '四条', km: 8.5, lat: 35.0036, lng: 135.7597, transfer: ['karasuma'] },
    gojo: { id: 'gojo', name: 'Gojo', nameJp: '五条', km: 9.3, lat: 34.9961, lng: 135.7598 },
    // Kyoto (reuse existing)
    kujo: { id: 'kujo', name: 'Kujo', nameJp: '九条', km: 11.1, lat: 34.9785, lng: 135.7598 },
    jujo: { id: 'jujo', name: 'Jujo', nameJp: '十条', km: 11.8, lat: 34.9719, lng: 135.7595 },
    kuinabashi: { id: 'kuinabashi', name: 'Kuinabashi', nameJp: 'くいな橋', km: 13.0, lat: 34.9626, lng: 135.7596 },
    takeda: { id: 'takeda', name: 'Takeda', nameJp: '竹田', km: 13.7, lat: 34.9567, lng: 135.7562 },
    // Nagoya Municipal Subway Sakura-dori Line
    taiko_dori: { id: 'taiko_dori', name: 'Taiko-dori', nameJp: '太閤通', km: 0.0, lat: 35.1695, lng: 136.8732 },
    // Nagoya (reuse existing: 0.9km)
    kokusai_center: { id: 'kokusai_center', name: 'Kokusai Center', nameJp: '国際センター', km: 1.6, lat: 35.1720, lng: 136.8893 },
    marunouchi: { id: 'marunouchi', name: 'Marunouchi', nameJp: '丸の内', km: 2.4, lat: 35.1740, lng: 136.8973 },
    hisaya_odori: { id: 'hisaya_odori', name: 'Hisaya-odori', nameJp: '久屋大通', km: 3.3, lat: 35.1732, lng: 136.9077 },
    takaoka: { id: 'takaoka', name: 'Takaoka', nameJp: '高岳', km: 4.0, lat: 35.1730, lng: 136.9150 },
    kurumamichi: { id: 'kurumamichi', name: 'Kurumamichi', nameJp: '車道', km: 5.3, lat: 35.1730, lng: 136.9290 },
    imaike: { id: 'imaike', name: 'Imaike', nameJp: '今池', km: 6.3, lat: 35.1675, lng: 136.9372 },
    fukiage: { id: 'fukiage', name: 'Fukiage', nameJp: '吹上', km: 7.4, lat: 35.1585, lng: 136.9360 },
    gokiso: { id: 'gokiso', name: 'Gokiso', nameJp: '御器所', km: 8.4, lat: 35.1495, lng: 136.9348 },
    sakurayama: { id: 'sakurayama', name: 'Sakurayama', nameJp: '桜山', km: 9.5, lat: 35.1400, lng: 136.9333 },
    mizuho_kuyakusho: { id: 'mizuho_kuyakusho', name: 'Mizuho Kuyakusho', nameJp: '瑞穂区役所', km: 10.4, lat: 35.1320, lng: 136.9315 },
    mizuho_undojo_nishi: { id: 'mizuho_undojo_nishi', name: 'Mizuho Undojo Nishi', nameJp: '瑞穂運動場西', km: 11.1, lat: 35.1255, lng: 136.9300 },
    aratamabashi: { id: 'aratamabashi', name: 'Aratamabashi', nameJp: '新瑞橋', km: 11.8, lat: 35.1180, lng: 136.9328 },
    sakura_hommachi: { id: 'sakura_hommachi', name: 'Sakura-hommachi', nameJp: '桜本町', km: 12.9, lat: 35.1105, lng: 136.9365 },
    tsuru_sato: { id: 'tsuru_sato', name: 'Tsuru-sato', nameJp: '鶴里', km: 13.8, lat: 35.1065, lng: 136.9460 },
    nonami: { id: 'nonami', name: 'Nonami', nameJp: '野並', km: 14.9, lat: 35.1030, lng: 136.9570 },
    naruko_kita: { id: 'naruko_kita', name: 'Naruko Kita', nameJp: '鳴子北', km: 16.0, lat: 35.0990, lng: 136.9680 },
    aioiyama: { id: 'aioiyama', name: 'Aioiyama', nameJp: '相生山', km: 16.9, lat: 35.0970, lng: 136.9770 },
    kamisawa: { id: 'kamisawa', name: 'Kamisawa', nameJp: '神沢', km: 18.3, lat: 35.0950, lng: 136.9920 },
    tokushige: { id: 'tokushige', name: 'Tokushige', nameJp: '徳重', km: 19.1, lat: 35.0935, lng: 137.0010 },
};

// Add Tohoku Shinkansen Stations
export const TOHOKU_STATIONS = {
    // Tokyo (reuse)
    // Ueno (reuse)
    omiya: { id: 'omiya', name: 'Omiya', nameJp: '大宮', km: 30.3, lat: 35.9063, lng: 139.6240 },
    oyama: { id: 'oyama', name: 'Oyama', nameJp: '小山', km: 80.6, lat: 36.3158, lng: 139.8039 },
    utsunomiya: { id: 'utsunomiya', name: 'Utsunomiya', nameJp: '宇都宮', km: 109.5, lat: 36.5590, lng: 139.9010 },
    nasushiobara: { id: 'nasushiobara', name: 'Nasushiobara', nameJp: '那須塩原', km: 157.8, lat: 36.9317, lng: 139.9872 },
    shin_shirakawa: { id: 'shin_shirakawa', name: 'Shin-Shirakawa', nameJp: '新白河', km: 185.4, lat: 37.1228, lng: 140.1894 },
    koriyama: { id: 'koriyama', name: 'Koriyama', nameJp: '郡山', km: 226.7, lat: 37.3990, lng: 140.3880 },
    fukushima: { id: 'fukushima', name: 'Fukushima', nameJp: '福島', km: 272.8, lat: 37.7540, lng: 140.4570 },
    shiroishizao: { id: 'shiroishizao', name: 'Shiroishi-Zao', nameJp: '白石蔵王', km: 306.8, lat: 38.0016, lng: 140.6406 },
    sendai: { id: 'sendai', name: 'Sendai', nameJp: '仙台', km: 351.8, lat: 38.2600, lng: 140.8820 },
    furukawa: { id: 'furukawa', name: 'Furukawa', nameJp: '古川', km: 395.0, lat: 38.5720, lng: 140.9540 },
    kurikoma_kogen: { id: 'kurikoma_kogen', name: 'Kurikoma-Kogen', nameJp: 'くりこま高原', km: 416.2, lat: 38.8152, lng: 141.0267 },
    ichinoseki: { id: 'ichinoseki', name: 'Ichinoseki', nameJp: '一ノ関', km: 445.1, lat: 38.9260, lng: 141.1390 },
    mizusawa_esashi: { id: 'mizusawa_esashi', name: 'Mizusawa-Esashi', nameJp: '水沢江刺', km: 470.1, lat: 39.1465, lng: 141.1664 },
    kitakami: { id: 'kitakami', name: 'Kitakami', nameJp: '北上', km: 487.6, lat: 39.2818, lng: 141.1219 },
    shin_hanamaki: { id: 'shin_hanamaki', name: 'Shin-Hanamaki', nameJp: '新花巻', km: 500.0, lat: 39.4069, lng: 141.1764 },
    morioka: { id: 'morioka', name: 'Morioka', nameJp: '盛岡', km: 535.3, lat: 39.7010, lng: 141.1360 },
    iwate_numakunai: { id: 'iwate_numakunai', name: 'Iwate-Numakunai', nameJp: 'いわて沼宮内', km: 566.4, lat: 39.9630, lng: 141.2140 },
    ninohe: { id: 'ninohe', name: 'Ninohe', nameJp: '二戸', km: 601.0, lat: 40.2590, lng: 141.2850 },
    hachinohe: { id: 'hachinohe', name: 'Hachinohe', nameJp: '八戸', km: 631.9, lat: 40.5090, lng: 141.4330 },
    shichinohe_towada: { id: 'shichinohe_towada', name: 'Shichinohe-Towada', nameJp: '七戸十和田', km: 668.0, lat: 40.7200, lng: 141.1560 },
    shin_aomori: { id: 'shin_aomori', name: 'Shin-Aomori', nameJp: '新青森', km: 713.7, lat: 40.8280, lng: 140.6940 },
};

// Add Sanyo Shinkansen Stations
export const SANYO_STATIONS = {
    // base: Shin-Osaka 552.6
    shin_kobe: { id: 'shin_kobe', name: 'Shin-Kobe', nameJp: '新神戸', km: 585.2, lat: 34.7077, lng: 135.2000 },
    nishi_akashi: { id: 'nishi_akashi', name: 'Nishi-Akashi', nameJp: '西明石', km: 608.0, lat: 34.6650, lng: 134.9600 },
    himeji: { id: 'himeji', name: 'Himeji', nameJp: '姫路', km: 640.5, lat: 34.8270, lng: 134.6900 },
    aioi: { id: 'aioi', name: 'Aioi', nameJp: '相生', km: 660.0, lat: 34.8180, lng: 134.4750 },
    okayama: { id: 'okayama', name: 'Okayama', nameJp: '岡山', km: 713.5, lat: 34.6660, lng: 133.9180 },
    shin_kurashiki: { id: 'shin_kurashiki', name: 'Shin-Kurashiki', nameJp: '新倉敷', km: 739.3, lat: 34.5660, lng: 133.7250 },
    fukuyama: { id: 'fukuyama', name: 'Fukuyama', nameJp: '福山', km: 770.3, lat: 34.4890, lng: 133.3610 },
    shin_onomichi: { id: 'shin_onomichi', name: 'Shin-Onomichi', nameJp: '新尾道', km: 790.4, lat: 34.4280, lng: 133.2050 },
    mihara: { id: 'mihara', name: 'Mihara', nameJp: '三原', km: 801.8, lat: 34.4060, lng: 133.0850 },
    higashi_hiroshima: { id: 'higashi_hiroshima', name: 'Higashi-Hiroshima', nameJp: '東広島', km: 833.5, lat: 34.4160, lng: 132.7440 },
    hiroshima: { id: 'hiroshima', name: 'Hiroshima', nameJp: '広島', km: 858.4, lat: 34.3970, lng: 132.4750 },
    shin_iwakuni: { id: 'shin_iwakuni', name: 'Shin-Iwakuni', nameJp: '新岩国', km: 893.4, lat: 34.1560, lng: 132.2030 },
    tokuyama: { id: 'tokuyama', name: 'Tokuyama', nameJp: '徳山', km: 937.2, lat: 34.0530, lng: 131.8030 },
    shin_yamaguchi: { id: 'shin_yamaguchi', name: 'Shin-Yamaguchi', nameJp: '新山口', km: 979.8, lat: 34.0930, lng: 131.3960 },
    asa: { id: 'asa', name: 'Asa', nameJp: '厚狭', km: 1005.1, lat: 34.0530, lng: 131.1570 },
    shin_shimonoseki: { id: 'shin_shimonoseki', name: 'Shin-Shimonoseki', nameJp: '新下関', km: 1031.8, lat: 34.0040, lng: 130.9490 },
    kokura: { id: 'kokura', name: 'Kokura', nameJp: '小倉', km: 1050.5, lat: 33.8860, lng: 130.8820 },
    hakata: { id: 'hakata', name: 'Hakata', nameJp: '博多', km: 1106.3, lat: 33.5890, lng: 130.4200 },
};

// Add Joetsu Shinkansen Stations
export const JOETSU_STATIONS = {
    // Tokyo (reuse)
    // Ueno (reuse)
    // Omiya (reuse)
    kumagaya: { id: 'kumagaya', name: 'Kumagaya', nameJp: '熊谷', km: 64.7, lat: 36.1398, lng: 139.3894 },
    honjo_waseda: { id: 'honjo_waseda', name: 'Honjo-Waseda', nameJp: '本庄早稲田', km: 86.0, lat: 36.2198, lng: 139.1788 },
    takasaki: { id: 'takasaki', name: 'Takasaki', nameJp: '高崎', km: 105.0, lat: 36.3220, lng: 139.0125 },
    jomo_kogen: { id: 'jomo_kogen', name: 'Jomo-Kogen', nameJp: '上毛高原', km: 152.4, lat: 36.6933, lng: 138.9772 },
    echigo_yuzawa: { id: 'echigo_yuzawa', name: 'Echigo-Yuzawa', nameJp: '越後湯沢', km: 199.2, lat: 36.9360, lng: 138.8097 },
    urasa: { id: 'urasa', name: 'Urasa', nameJp: '浦佐', km: 228.9, lat: 37.1683, lng: 138.9228 },
    nagaoka: { id: 'nagaoka', name: 'Nagaoka', nameJp: '長岡', km: 270.6, lat: 37.4475, lng: 138.8536 },
    tsubame_sanjo: { id: 'tsubame_sanjo', name: 'Tsubame-Sanjo', nameJp: '燕三条', km: 293.8, lat: 37.6483, lng: 138.9388 },
    niigata: { id: 'niigata', name: 'Niigata', nameJp: '新潟', km: 333.9, lat: 37.9120, lng: 139.0600 },
};

// Add Hokuriku Shinkansen Stations
export const HOKURIKU_STATIONS = {
    // Tokyo (reuse), Ueno (reuse), Omiya (reuse), Takasaki (reuse)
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
    kanazawa: { id: 'kanazawa', name: 'Kanazawa', nameJp: '金沢', km: 450.5, lat: 36.5780, lng: 136.6480 },
    komatsu: { id: 'komatsu', name: 'Komatsu', nameJp: '小松', km: 476.4, lat: 36.4020, lng: 136.4520 },
    kaga_onsen: { id: 'kaga_onsen', name: 'Kaga-Onsen', nameJp: '加賀温泉', km: 490.5, lat: 36.3150, lng: 136.3570 },
    awara_onsen: { id: 'awara_onsen', name: 'Awara-Onsen', nameJp: '芦原温泉', km: 506.7, lat: 36.2160, lng: 136.2300 },
    fukui: { id: 'fukui', name: 'Fukui', nameJp: '福井', km: 524.1, lat: 36.0620, lng: 136.2210 },
    echizen_takefu: { id: 'echizen_takefu', name: 'Echizen-Takefu', nameJp: '越前たけふ', km: 543.1, lat: 35.8950, lng: 136.1950 },
    tsuruga: { id: 'tsuruga', name: 'Tsuruga', nameJp: '敦賀', km: 574.7, lat: 35.6420, lng: 136.0750 },
};

// Add Yamagata Shinkansen Stations
export const YAMAGATA_STATIONS = {
    // Fukushima (reuse)
    yonezawa: { id: 'yonezawa', name: 'Yonezawa', nameJp: '米沢', km: 312.9, lat: 37.9100, lng: 140.1160 },
    takahata: { id: 'takahata', name: 'Takahata', nameJp: '高畠', km: 322.7, lat: 38.0030, lng: 140.1500 },
    akayu: { id: 'akayu', name: 'Akayu', nameJp: '赤湯', km: 328.9, lat: 38.0480, lng: 140.1470 },
    kaminoyama_onsen: { id: 'kaminoyama_onsen', name: 'Kaminoyama-Onsen', nameJp: 'かみのやま温泉', km: 347.8, lat: 38.1560, lng: 140.2760 },
    yamagata: { id: 'yamagata', name: 'Yamagata', nameJp: '山形', km: 359.9, lat: 38.2480, lng: 140.3260 },
    tendo: { id: 'tendo', name: 'Tendo', nameJp: '天童', km: 373.2, lat: 38.3580, lng: 140.3700 },
    sakurambo_higashine: { id: 'sakurambo_higashine', name: 'Sakurambo-Higashine', nameJp: 'さくらんぼ東根', km: 380.9, lat: 38.4280, lng: 140.3780 },
    murayama: { id: 'murayama', name: 'Murayama', nameJp: '村山', km: 386.3, lat: 38.4780, lng: 140.3800 },
    oishida: { id: 'oishida', name: 'Oishida', nameJp: '大石田', km: 399.7, lat: 38.5940, lng: 140.3720 },
    shinjo: { id: 'shinjo', name: 'Shinjo', nameJp: '新庄', km: 421.4, lat: 38.7650, lng: 140.3010 },
};

// Add Akita Shinkansen Stations
export const AKITA_STATIONS = {
    // Morioka (reuse)
    shizukuishi: { id: 'shizukuishi', name: 'Shizukuishi', nameJp: '雫石', km: 551.3, lat: 39.6960, lng: 141.0180 },
    tazawako: { id: 'tazawako', name: 'Tazawako', nameJp: '田沢湖', km: 575.4, lat: 39.7000, lng: 140.7220 },
    kakunodate: { id: 'kakunodate', name: 'Kakunodate', nameJp: '角館', km: 594.8, lat: 39.5910, lng: 140.5630 },
    omagari: { id: 'omagari', name: 'Omagari', nameJp: '大曲', km: 610.8, lat: 39.4650, lng: 140.4800 },
    akita: { id: 'akita', name: 'Akita', nameJp: '秋田', km: 662.6, lat: 39.7160, lng: 140.1290 },
};

// Add Hokkaido Shinkansen Stations
export const HOKKAIDO_STATIONS = {
    // Shin-Aomori (reuse)
    okutsugaru_imabetsu: { id: 'okutsugaru_imabetsu', name: 'Okutsugaru-Imabetsu', nameJp: '奥津軽いまべつ', km: 752.2, lat: 41.1500, lng: 140.5160 },
    kikonai: { id: 'kikonai', name: 'Kikonai', nameJp: '木古内', km: 827.0, lat: 41.6780, lng: 140.4340 },
    shin_hakodate_hokuto: { id: 'shin_hakodate_hokuto', name: 'Shin-Hakodate-Hokuto', nameJp: '新函館北斗', km: 862.5, lat: 41.9050, lng: 140.6480 },
};

// Add Kyushu Shinkansen Stations
export const KYUSHU_STATIONS = {
    // Hakata (reuse: 1106.3)
    shin_tosu: { id: 'shin_tosu', name: 'Shin-Tosu', nameJp: '新鳥栖', km: 1134.9, lat: 33.3730, lng: 130.4900 },
    kurume: { id: 'kurume', name: 'Kurume', nameJp: '久留米', km: 1142.0, lat: 33.3196, lng: 130.5083 },
    chikugo_funagoya: { id: 'chikugo_funagoya', name: 'Chikugo-Funagoya', nameJp: '筑後船小屋', km: 1157.8, lat: 33.1780, lng: 130.4930 },
    shin_omuta: { id: 'shin_omuta', name: 'Shin-Omuta', nameJp: '新大牟田', km: 1175.6, lat: 33.0640, lng: 130.4930 },
    shin_tamana: { id: 'shin_tamana', name: 'Shin-Tamana', nameJp: '新玉名', km: 1204.0, lat: 32.9440, lng: 130.5690 },
    kumamoto: { id: 'kumamoto', name: 'Kumamoto', nameJp: '熊本', km: 1224.7, lat: 32.7900, lng: 130.6860 },
    shin_yatsushiro: { id: 'shin_yatsushiro', name: 'Shin-Yatsushiro', nameJp: '新八代', km: 1257.6, lat: 32.5180, lng: 130.6350 },
    shin_minamata: { id: 'shin_minamata', name: 'Shin-Minamata', nameJp: '新水俣', km: 1300.4, lat: 32.2220, lng: 130.4350 },
    izumi: { id: 'izumi', name: 'Izumi', nameJp: '出水', km: 1316.4, lat: 32.0880, lng: 130.3420 },
    sendai_kagoshima: { id: 'sendai_kagoshima', name: 'Sendai (Kagoshima)', nameJp: '川内', km: 1349.1, lat: 31.8150, lng: 130.3120 },
    kagoshima_chuo: { id: 'kagoshima_chuo', name: 'Kagoshima-Chuo', nameJp: '鹿児島中央', km: 1395.2, lat: 31.5850, lng: 130.5410 },
};

// Add Seto Ohashi Line Stations
export const SETO_OHASHI_STATIONS = {
    // Okayama (reuse from Sanyo: 713.5)
    omoto: { id: 'omoto', name: 'Omoto', nameJp: '大元', km: 716.0, lat: 34.6360, lng: 133.9100 },
    bizen_nishiichi: { id: 'bizen_nishiichi', name: 'Bizen-Nishiichi', nameJp: '備前西市', km: 718.0, lat: 34.6280, lng: 133.8900 },
    senoo: { id: 'senoo', name: 'Senoo', nameJp: '妹尾', km: 721.8, lat: 34.6060, lng: 133.8640 },
    bitchu_mishima: { id: 'bitchu_mishima', name: 'Bitchu-Mishima', nameJp: '備中箕島', km: 723.7, lat: 34.5975, lng: 133.8543 },
    hayashima: { id: 'hayashima', name: 'Hayashima', nameJp: '早島', km: 725.4, lat: 34.5880, lng: 133.8440 },
    kuguhara: { id: 'kuguhara', name: 'Kuguhara', nameJp: '久々原', km: 726.7, lat: 34.5710, lng: 133.8290 },
    chayamachi: { id: 'chayamachi', name: 'Chayamachi', nameJp: '茶屋町', km: 728.4, lat: 34.5458, lng: 133.8242 },
    uematsu: { id: 'uematsu', name: 'Uematsu', nameJp: '植松', km: 731.3, lat: 34.5260, lng: 133.8180 },
    kimi: { id: 'kimi', name: 'Kimi', nameJp: '木見', km: 734.0, lat: 34.5020, lng: 133.8090 },
    kaminocho: { id: 'kaminocho', name: 'Kami-no-cho', nameJp: '上の町', km: 738.0, lat: 34.4690, lng: 133.8050 },
    kojima: { id: 'kojima', name: 'Kojima', nameJp: '児島', km: 741.3, lat: 34.4442, lng: 133.8058 },
    // Seto Ohashi Bridge
    sakaide: { id: 'sakaide', name: 'Sakaide', nameJp: '坂出', km: 767.1, lat: 34.3167, lng: 133.8569 },
    kamogawa: { id: 'kamogawa', name: 'Kamogawa', nameJp: '鴨川', km: 773.4, lat: 34.2980, lng: 133.9180 },
    sanuki_fuchu: { id: 'sanuki_fuchu', name: 'Sanuki-Fuchu', nameJp: '讃岐府中', km: 775.1, lat: 34.2950, lng: 133.9450 },
    kokubu: { id: 'kokubu', name: 'Kokubu', nameJp: '国分', km: 778.4, lat: 34.2980, lng: 133.9720 },
    hashioka: { id: 'hashioka', name: 'Hashioka', nameJp: '端岡', km: 780.7, lat: 34.3080, lng: 133.9920 },
    kinashi: { id: 'kinashi', name: 'Kinashi', nameJp: '鬼無', km: 783.4, lat: 34.3210, lng: 134.0150 },
    kozai: { id: 'kozai', name: 'Kozai', nameJp: '香西', km: 783.9, lat: 34.3364, lng: 134.0289 },
    showacho: { id: 'showacho', name: 'Showacho', nameJp: '昭和町', km: 786.8, lat: 34.3387, lng: 134.0436 },
    takamatsu: { id: 'takamatsu', name: 'Takamatsu', nameJp: '高松', km: 785.3, lat: 34.3510, lng: 134.0460 },
};

// Add Relay Kamome Stations
export const RELAY_KAMOME_STATIONS = {
    // Hakata (reuse 1106.3)
    // Shin-Tosu (reuse 1134.9)
    saga: { id: 'saga', name: 'Saga', nameJp: '佐賀', km: 1159.9, lat: 33.2640, lng: 130.2980 },
    kohoku: { id: 'kohoku', name: 'Kohoku', nameJp: '江北', km: 1173.6, lat: 33.2180, lng: 130.1550 },
    takeo_onsen: { id: 'takeo_onsen', name: 'Takeo-Onsen', nameJp: '武雄温泉', km: 1187.3, lat: 33.1970, lng: 130.0220 },
};

// Add Nishi-Kyushu Shinkansen Stations
export const NISHI_KYUSHU_STATIONS = {
    // Takeo-Onsen (reuse 1187.3)
    ureshino_onsen: { id: 'ureshino_onsen', name: 'Ureshino-Onsen', nameJp: '嬉野温泉', km: 1198.2, lat: 33.0970, lng: 129.9820 },
    shin_omura: { id: 'shin_omura', name: 'Shin-Omura', nameJp: '新大村', km: 1219.5, lat: 32.9230, lng: 129.9570 },
    isahaya: { id: 'isahaya', name: 'Isahaya', nameJp: '諫早', km: 1232.0, lat: 32.8500, lng: 130.0400 },
    nagasaki: { id: 'nagasaki', name: 'Nagasaki', nameJp: '長崎', km: 1253.3, lat: 32.7520, lng: 129.8700 },
};

// Merge stations into STATIONS
Object.assign(STATIONS, TOHOKU_STATIONS, SANYO_STATIONS, JOETSU_STATIONS, HOKURIKU_STATIONS, YAMAGATA_STATIONS, AKITA_STATIONS, HOKKAIDO_STATIONS, KYUSHU_STATIONS, SETO_OHASHI_STATIONS, RELAY_KAMOME_STATIONS, NISHI_KYUSHU_STATIONS);

export const ROUTES = [
    {
        id: 'tokaido_shinkansen',
        name: 'Tokaido Shinkansen',
        nameJp: '東海道新幹線',
        stations: [
            'tokyo', 'shinagawa', 'shin_yokohama', 'odawara', 'atami', 'mishima',
            'shin_fuji', 'shizuoka', 'kakegawa', 'hamamatsu', 'toyohashi',
            'mikawa_anjo', 'nagoya', 'gifu_hashima', 'maibara', 'kyoto', 'shin_osaka'
        ],
        // Detailed waypoints to avoid crossing "Sea" (Manual simplistic nodes)
        // Key format: 'fromId-toId'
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
            // Maibara -> Kyoto (Detour South to avoid Lake Biwa)
            'maibara-kyoto': [
                [35.2500, 136.1500], // Hikone inland
                [35.1500, 136.0500], // Omihachiman inland
                [35.0500, 135.9500]  // Kusatsu inland
            ]
        }
    },
    {
        id: 'tohoku_shinkansen',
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
        name: 'Kyushu Shinkansen',
        nameJp: '九州新幹線',
        stations: [
            'hakata', 'shin_tosu', 'kurume', 'chikugo_funagoya', 'shin_omuta', 'shin_tamana',
            'kumamoto', 'shin_yatsushiro', 'shin_minamata', 'izumi', 'sendai_kagoshima', 'kagoshima_chuo'
        ],
        description: 'JR Kyushu Shinkansen from Hakata to Kagoshima',
        waypoints: {}
    },
    {
        id: 'seto_ohashi_line',
        name: 'Seto-Ohashi Line (Marine Liner)',
        nameJp: '瀬戸大橋線 (快速マリンライナー)',
        stations: [
            'okayama', 'omoto', 'bizen_nishiichi', 'senoo', 'bitchu_mishima', 'hayashima', 'kuguhara', 'chayamachi',
            'uematsu', 'kimi', 'kaminocho', 'kojima',
            'sakaide', 'kamogawa', 'sanuki_fuchu', 'kokubu', 'hashioka', 'kinashi', 'kozai', 'showacho', 'takamatsu'
        ],
        description: 'Rapid Marine Liner connecting Honshu and Shikoku',
        waypoints: {}
    },
    {
        id: 'relay_kamome',
        name: 'Relay Kamome',
        nameJp: 'リレーかもめ',
        stations: [
            'hakata', 'shin_tosu', 'saga', 'kohoku', 'takeo_onsen'
        ],
        description: 'Relay Limited Express to Nishi-Kyushu Shinkansen',
        waypoints: {}
    },
    {
        id: 'nishi_kyushu_shinkansen',
        name: 'Nishi-Kyushu Shinkansen',
        nameJp: '西九州新幹線',
        stations: [
            'takeo_onsen', 'ureshino_onsen', 'shin_omura', 'isahaya', 'nagasaki'
        ],
        description: 'JR Kyushu Shinkansen to Nagasaki',
        waypoints: {}
    },
    {
        id: 'yamanote_line',
        name: 'Yamanote Line',
        nameJp: '山手線',
        stations: [
            'tokyo', 'yurakucho', 'shimbashi', 'hamamatsucho', 'tamachi',
            'takanawa_gw', 'shinagawa', 'osaki', 'gotanda', 'meguro',
            'ebisu', 'shibuya', 'harajuku', 'yoyogi', 'shinjuku',
            'shin_okubo', 'takadanobaba', 'mejiro', 'ikebukuro', 'otsuka',
            'sugamo', 'komagome', 'tabata', 'nishi_nippori', 'nippori',
            'uguisudani', 'ueno', 'okachimachi', 'akihabara', 'kanda'
        ],
        description: 'Circular Loop Line',
        waypoints: {}
    },
    {
        id: 'karasuma_line',
        name: 'Karasuma Line',
        nameJp: '烏丸線',
        stations: [
            'kokusaikaikan', 'matsugasaki', 'kitayama', 'kitaoji', 'kuramaguchi',
            'imadegawa', 'marutamachi', 'karasumaoike', 'shijo', 'gojo',
            'kyoto', 'kujo', 'jujo', 'kuinabashi', 'takeda'
        ],
        description: 'Kyoto Municipal Subway',
        waypoints: {}
    },
    {
        id: 'sakura_dori_line',
        name: 'Sakura-dori Line',
        nameJp: '桜通線',
        stations: [
            'taiko_dori', 'nagoya', 'kokusai_center', 'marunouchi', 'hisaya_odori',
            'takaoka', 'kurumamichi', 'imaike', 'fukiage', 'gokiso', 'sakurayama',
            'mizuho_kuyakusho', 'mizuho_undojo_nishi', 'aratamabashi', 'sakura_hommachi',
            'tsuru_sato', 'nonami', 'naruko_kita', 'aioiyama', 'kamisawa', 'tokushige'
        ],
        description: 'Nagoya Municipal Subway',
        waypoints: {}
    }
];

// Add Meijo Line Stations
export const MEIJO_STATIONS = {
    kanayama: { id: 'kanayama', name: 'Kanayama', nameJp: '金山', km: 0.0, lat: 35.1430, lng: 136.9015 },
    higashi_betsuin: { id: 'higashi_betsuin', name: 'Higashi Betsuin', nameJp: '東別院', km: 0.7, lat: 35.1500, lng: 136.9060 },
    kamimaezu: { id: 'kamimaezu', name: 'Kamimaezu', nameJp: '上前津', km: 1.6, lat: 35.1570, lng: 136.9060 },
    yaba_cho: { id: 'yaba_cho', name: 'Yaba-cho', nameJp: '矢場町', km: 2.3, lat: 35.1640, lng: 136.9080 },
    sakae: { id: 'sakae', name: 'Sakae', nameJp: '栄', km: 3.0, lat: 35.1700, lng: 136.9085 },
    // Hisaya-odori (reuse, KM needs override in loop logic, visually placeholder km here doesn't matter much if consistent)
    // Actually we merge into STATIONS main object below
    shiyakusho: { id: 'shiyakusho', name: 'Nagoya Castle', nameJp: '名古屋城', km: 4.3, lat: 35.1810, lng: 136.9070 },
    meijo_koen: { id: 'meijo_koen', name: 'Meijo Koen', nameJp: '名城公園', km: 5.4, lat: 35.1900, lng: 136.9050 },
    kurokawa: { id: 'kurokawa', name: 'Kurokawa', nameJp: '黒川', km: 6.4, lat: 35.1970, lng: 136.9080 },
    shiga_hondori: { id: 'shiga_hondori', name: 'Shiga-hondori', nameJp: '志賀本通', km: 7.4, lat: 35.2000, lng: 136.9180 },
    heian_dori: { id: 'heian_dori', name: 'Heian-dori', nameJp: '平安通', km: 8.2, lat: 35.2000, lng: 136.9270 },
    ozone: { id: 'ozone', name: 'Ozone', nameJp: '大曽根', km: 8.9, lat: 35.1920, lng: 136.9360 },
    nagoya_dome: { id: 'nagoya_dome', name: 'Nagoya Dome-mae Yada', nameJp: 'ナゴヤドーム前矢田', km: 9.7, lat: 35.1880, lng: 136.9440 },
    sunadabashi: { id: 'sunadabashi', name: 'Sunadabashi', nameJp: '砂田橋', km: 10.6, lat: 35.1850, lng: 136.9530 },
    chayagasaka: { id: 'chayagasaka', name: 'Chayagasaka', nameJp: '茶屋ヶ坂', km: 11.5, lat: 35.1830, lng: 136.9630 },
    jiyugaoka: { id: 'jiyugaoka', name: 'Jiyugaoka', nameJp: '自由ヶ丘', km: 12.7, lat: 35.1750, lng: 136.9630 },
    motoyama: { id: 'motoyama', name: 'Motoyama', nameJp: '本山', km: 14.1, lat: 35.1630, lng: 136.9630 },
    nagoya_daigaku: { id: 'nagoya_daigaku', name: 'Nagoya Daigaku', nameJp: '名古屋大学', km: 15.1, lat: 35.1550, lng: 136.9660 },
    yagoto_nisseki: { id: 'yagoto_nisseki', name: 'Yagoto Nisseki', nameJp: '八事日赤', km: 16.2, lat: 35.1460, lng: 136.9660 },
    yagoto: { id: 'yagoto', name: 'Yagoto', nameJp: '八事', km: 17.0, lat: 35.1380, lng: 136.9660 },
    sogo_rehab: { id: 'sogo_rehab', name: 'Sogo Rihabiri Center', nameJp: '総合リハビリセンター', km: 18.5, lat: 35.1300, lng: 136.9580 },
    mizuho_undojo_higashi: { id: 'mizuho_undojo_higashi', name: 'Mizuho Undojo Higashi', nameJp: '瑞穂運動場東', km: 19.5, lat: 35.1220, lng: 136.9500 },
    // Aratamabashi (reuse)
    myohoin: { id: 'myohoin', name: 'Myohoin-mae', nameJp: '妙音通', km: 21.4, lat: 35.1180, lng: 136.9200 },
    horita: { id: 'horita', name: 'Horita', nameJp: '堀田', km: 22.2, lat: 35.1200, lng: 136.9150 },
    temma_cho: { id: 'temma_cho', name: 'Atsuta Jingu Temma-cho', nameJp: '熱田神宮伝馬町', km: 23.4, lat: 35.1220, lng: 136.9080 },
    jingu_nishi: { id: 'jingu_nishi', name: 'Atsuta Jingu Nishi', nameJp: '熱田神宮西', km: 24.4, lat: 35.1280, lng: 136.9030 },
    nishi_takakura: { id: 'nishi_takakura', name: 'Nishi Takakura', nameJp: '西高蔵', km: 25.3, lat: 35.1350, lng: 136.9010 },
};

// Merge Meijo stations into STATIONS
Object.assign(STATIONS, MEIJO_STATIONS);

// Update ROUTES with Meijo Line
ROUTES.push({
    id: 'meijo_line',
    name: 'Meijo Line',
    nameJp: '名城線',
    stations: [
        'kanayama', 'higashi_betsuin', 'kamimaezu', 'yaba_cho',
        'sakae', 'hisaya_odori', 'shiyakusho', 'meijo_koen',
        'kurokawa', 'shiga_hondori', 'heian_dori', 'ozone',
        'nagoya_dome', 'sunadabashi', 'chayagasaka', 'jiyugaoka',
        'motoyama', 'nagoya_daigaku', 'yagoto_nisseki', 'yagoto',
        'sogo_rehab', 'mizuho_undojo_higashi', 'aratamabashi',
        'myohoin', 'horita', 'temma_cho', 'jingu_nishi', 'nishi_takakura'
    ],
    description: 'Nagoya Municipal Subway Loop Line',
    waypoints: {}
});

// Hankyu Kyoto Line Data
const HANKYU_STATIONS = {
    osaka_umeda: { id: 'osaka_umeda', name: 'Osaka-Umeda', nameJp: '大阪梅田', km: 0.0, lat: 34.7025, lng: 135.4958, transfer: ['osaka', 'umeda_m'] },
    juso: { id: 'juso', name: 'Juso', nameJp: '十三', km: 2.4, lat: 34.7196, lng: 135.4820 },
    minamikata: { id: 'minamikata', name: 'Minamikata', nameJp: '南方', km: 4.3, lat: 34.7260, lng: 135.4960 },
    sozenji: { id: 'sozenji', name: 'Sozenji', nameJp: '崇禅寺', km: 5.6, lat: 34.7310, lng: 135.5060 },
    awaji: { id: 'awaji', name: 'Awaji', nameJp: '淡路', km: 6.6, lat: 34.7397, lng: 135.5152 },
    kami_shinjo: { id: 'kami_shinjo', name: 'Kami-Shinjo', nameJp: '上新庄', km: 8.7, lat: 34.7490, lng: 135.5290 },
    aikawa: { id: 'aikawa', name: 'Aikawa', nameJp: '相川', km: 9.6, lat: 34.7550, lng: 135.5360 },
    shojaku: { id: 'shojaku', name: 'Shojaku', nameJp: '正雀', km: 11.8, lat: 34.7700, lng: 135.5480 },
    settsu_shi: { id: 'settsu_shi', name: 'Settsu-shi', nameJp: '摂津市', km: 13.3, lat: 34.7800, lng: 135.5560 },
    minami_ibaraki: { id: 'minami_ibaraki', name: 'Minami-Ibaraki', nameJp: '南茨木', km: 15.3, lat: 34.7990, lng: 135.5670 },
    ibaraki_shi: { id: 'ibaraki_shi', name: 'Ibaraki-shi', nameJp: '茨木市', km: 17.2, lat: 34.8157, lng: 135.5765 },
    sojiji: { id: 'sojiji', name: 'Sojiji', nameJp: '総持寺', km: 19.2, lat: 34.8280, lng: 135.5840 },
    tonda: { id: 'tonda', name: 'Tonda', nameJp: '富田', km: 19.7, lat: 34.8350, lng: 135.5950 },
    takatsuki_shi: { id: 'takatsuki_shi', name: 'Takatsuki-shi', nameJp: '高槻市', km: 23.0, lat: 34.8488, lng: 135.6186 },
    kammaki: { id: 'kammaki', name: 'Kammaki', nameJp: '上牧', km: 27.3, lat: 34.8700, lng: 135.6600 },
    minase: { id: 'minase', name: 'Minase', nameJp: '水無瀬', km: 28.1, lat: 34.8770, lng: 135.6700 },
    oyamazaki: { id: 'oyamazaki', name: 'Oyamazaki', nameJp: '大山崎', km: 30.1, lat: 34.8920, lng: 135.6820 },
    nishiyama_tennozan: { id: 'nishiyama_tennozan', name: 'Nishiyama-Tennozan', nameJp: '西山天王山', km: 32.6, lat: 34.9120, lng: 135.6980 },
    nagaoka_tenjin: { id: 'nagaoka_tenjin', name: 'Nagaoka-Tenjin', nameJp: '長岡天神', km: 34.1, lat: 34.9240, lng: 135.6990 },
    nishimuko: { id: 'nishimuko', name: 'Nishi-Muko', nameJp: '西向日', km: 36.0, lat: 34.9400, lng: 135.7020 },
    higashimuko: { id: 'higashimuko', name: 'Higashi-Muko', nameJp: '東向日', km: 37.4, lat: 34.9520, lng: 135.7040 },
    rakusaiguchi: { id: 'rakusaiguchi', name: 'Rakusaiguchi', nameJp: '洛西口', km: 38.6, lat: 34.9650, lng: 135.7030 },
    katsura: { id: 'katsura', name: 'Katsura', nameJp: '桂', km: 39.9, lat: 34.9796, lng: 135.6988 },
    nishi_kyogoku: { id: 'nishi_kyogoku', name: 'Nishi-Kyogoku', nameJp: '西京極', km: 42.0, lat: 34.9930, lng: 135.7180 },
    saiin: { id: 'saiin', name: 'Saiin', nameJp: '西院', km: 44.2, lat: 35.0020, lng: 135.7320 },
    hankyu_omiya: { id: 'hankyu_omiya', name: 'Omiya', nameJp: '大宮', km: 45.2, lat: 35.0040, lng: 135.7490 },
    karasuma: { id: 'karasuma', name: 'Karasuma', nameJp: '烏丸', km: 46.1, lat: 35.0035, lng: 135.7594, transfer: ['shijo'] }, // Connects to Shijo (Karasuma Line)
    kyoto_kawaramachi: { id: 'kyoto_kawaramachi', name: 'Kyoto-Kawaramachi', nameJp: '京都河原町', km: 47.7, lat: 35.0039, lng: 135.7687 },
};

// Merge Hankyu stations into STATIONS
Object.assign(STATIONS, HANKYU_STATIONS);

ROUTES.push({
    id: 'hankyu_kyoto_line',
    name: 'Hankyu Kyoto Line',
    nameJp: '阪急京都線',
    stations: [
        'osaka_umeda', 'juso', 'minamikata', 'sozenji', 'awaji',
        'kami_shinjo', 'aikawa', 'shojaku', 'settsu_shi', 'minami_ibaraki',
        'ibaraki_shi', 'sojiji', 'tonda', 'takatsuki_shi', 'kammaki',
        'minase', 'oyamazaki', 'nishiyama_tennozan', 'nagaoka_tenjin',
        'nishimuko', 'higashimuko', 'rakusaiguchi', 'katsura',
        'nishi_kyogoku', 'saiin', 'hankyu_omiya', 'karasuma', 'kyoto_kawaramachi'
    ],
    description: 'Hankyu Railway Kyoto Line',
    waypoints: {}
});

// Osaka Loop Line Stations
const OSAKA_LOOP_STATIONS = {
    osaka: { id: 'osaka', name: 'Osaka', nameJp: '大阪', km: 0.0, lat: 34.7024, lng: 135.4959, transfer: ['osaka_umeda', 'umeda_m'] }, // Link to Hankyu & Midosuji
    fukushima_osaka: { id: 'fukushima_osaka', name: 'Fukushima (Osaka)', nameJp: '福島', km: 1.0, lat: 34.6967, lng: 135.4878 },
    noda: { id: 'noda', name: 'Noda', nameJp: '野田', km: 2.4, lat: 34.6896, lng: 135.4748 },
    nishikujo: { id: 'nishikujo', name: 'Nishikujo', nameJp: '西九条', km: 3.6, lat: 34.6827, lng: 135.4608 },
    bentencho: { id: 'bentencho', name: 'Bentencho', nameJp: '弁天町', km: 5.4, lat: 34.6705, lng: 135.4627 },
    taisho: { id: 'taisho', name: 'Taisho', nameJp: '大正', km: 7.2, lat: 34.6658, lng: 135.4808 },
    ashiharabashi: { id: 'ashiharabashi', name: 'Ashiharabashi', nameJp: '芦原橋', km: 8.4, lat: 34.6588, lng: 135.4893 },
    imamiya: { id: 'imamiya', name: 'Imamiya', nameJp: '今宮', km: 9.0, lat: 34.6547, lng: 135.4929 },
    shin_imamiya: { id: 'shin_imamiya', name: 'Shin-Imamiya', nameJp: '新今宮', km: 10.2, lat: 34.6502, lng: 135.5005 },
    tennoji: { id: 'tennoji', name: 'Tennoji', nameJp: '天王寺', km: 11.2, lat: 34.6479, lng: 135.5135, transfer: ['tennoji_m'] },
    teradacho: { id: 'teradacho', name: 'Teradacho', nameJp: '寺田町', km: 12.2, lat: 34.6477, lng: 135.5235 },
    momodani: { id: 'momodani', name: 'Momodani', nameJp: '桃谷', km: 13.4, lat: 34.6587, lng: 135.5284 },
    tsuruhashi: { id: 'tsuruhashi', name: 'Tsuruhashi', nameJp: '鶴橋', km: 14.3, lat: 34.6654, lng: 135.5303 },
    tamatsukuri: { id: 'tamatsukuri', name: 'Tamatsukuri', nameJp: '玉造', km: 15.2, lat: 34.6748, lng: 135.5332 },
    morinomiya: { id: 'morinomiya', name: 'Morinomiya', nameJp: '森ノ宮', km: 16.1, lat: 34.6811, lng: 135.5336 },
    osakajokoen: { id: 'osakajokoen', name: 'Osakajokoen', nameJp: '大阪城公園', km: 17.0, lat: 34.6891, lng: 135.5330 },
    kyobashi: { id: 'kyobashi', name: 'Kyobashi', nameJp: '京橋', km: 17.8, lat: 34.6968, lng: 135.5340, transfer: ['keihan_kyobashi'] },
    sakuranomiya: { id: 'sakuranomiya', name: 'Sakuranomiya', nameJp: '桜ノ宮', km: 19.6, lat: 34.7042, lng: 135.5218 },
    temma: { id: 'temma', name: 'Temma', nameJp: '天満', km: 20.4, lat: 34.7047, lng: 135.5117 },
};

// Merge Osaka Loop stations into STATIONS
Object.assign(STATIONS, OSAKA_LOOP_STATIONS);

ROUTES.push({
    id: 'osaka_loop_line',
    name: 'Osaka Loop Line',
    nameJp: '大阪環状線',
    stations: [
        'osaka', 'fukushima_osaka', 'noda', 'nishikujo', 'bentencho',
        'taisho', 'ashiharabashi', 'imamiya', 'shin_imamiya', 'tennoji',
        'teradacho', 'momodani', 'tsuruhashi', 'tamatsukuri', 'morinomiya',
        'osakajokoen', 'kyobashi', 'sakuranomiya', 'temma'
    ],
    description: 'Osaka Loop Line',
    waypoints: {}
});

// Hanwa Line Stations
const HANWA_STATIONS = {
    // Tennoji (Reuse from Osaka Loop Line)
    bishoen: { id: 'bishoen', name: 'Bishoen', nameJp: '美章園', km: 1.5, lat: 34.6390, lng: 135.5180 },
    minami_tanabe: { id: 'minami_tanabe', name: 'Minamitanabe', nameJp: '南田辺', km: 3.0, lat: 34.6270, lng: 135.5170 },
    tsurugaoka: { id: 'tsurugaoka', name: 'Tsurugaoka', nameJp: '鶴ヶ丘', km: 3.9, lat: 34.6180, lng: 135.5150 },
    nagai: { id: 'nagai', name: 'Nagai', nameJp: '長居', km: 4.7, lat: 34.6110, lng: 135.5140 },
    abiko_cho: { id: 'abiko_cho', name: 'Abikocho', nameJp: '我孫子町', km: 5.9, lat: 34.6010, lng: 135.5120 },
    sugimoto_cho: { id: 'sugimoto_cho', name: 'Sugimotocho', nameJp: '杉本町', km: 6.9, lat: 34.5930, lng: 135.5100 },
    asaka: { id: 'asaka', name: 'Asaka', nameJp: '浅香', km: 8.9, lat: 34.5820, lng: 135.4970 },
    sakaishi: { id: 'sakaishi', name: 'Sakaishi', nameJp: '堺市', km: 10.5, lat: 34.5720, lng: 135.4930 },
    mikunigaoka: { id: 'mikunigaoka', name: 'Mikunigaoka', nameJp: '三国ヶ丘', km: 11.9, lat: 34.5640, lng: 135.4920 },
    mozu: { id: 'mozu', name: 'Mozu', nameJp: '百舌鳥', km: 13.8, lat: 34.5510, lng: 135.4850 },
    ueno_shiba: { id: 'ueno_shiba', name: 'Uenoshiba', nameJp: '上野芝', km: 15.1, lat: 34.5420, lng: 135.4780 },
    tsukuno: { id: 'tsukuno', name: 'Tsukuno', nameJp: '津久野', km: 16.3, lat: 34.5360, lng: 135.4700 },
    otori: { id: 'otori', name: 'Otori', nameJp: '鳳', km: 17.4, lat: 34.5310, lng: 135.4620 },
    tonoki: { id: 'tonoki', name: 'Tonoki', nameJp: '富木', km: 19.0, lat: 34.5220, lng: 135.4510 },
    kita_shinoda: { id: 'kita_shinoda', name: 'Kita-Shinoda', nameJp: '北信太', km: 20.6, lat: 34.5090, lng: 135.4410 },
    shinodayama: { id: 'shinodayama', name: 'Shinodayama', nameJp: '信太山', km: 22.5, lat: 34.4940, lng: 135.4380 },
    izumi_fuchu: { id: 'izumi_fuchu', name: 'Izumi-Fuchu', nameJp: '和泉府中', km: 24.0, lat: 34.4840, lng: 135.4280 },
    kumeda: { id: 'kumeda', name: 'Kumeda', nameJp: '久米田', km: 27.0, lat: 34.4630, lng: 135.4180 },
    shimamatsu: { id: 'shimamatsu', name: 'Shimamatsu', nameJp: '下松', km: 28.2, lat: 34.4560, lng: 135.4090 },
    higashi_kishiwada: { id: 'higashi_kishiwada', name: 'Higashi-Kishiwada', nameJp: '東岸和田', km: 29.6, lat: 34.4490, lng: 135.3970 },
    higashi_kaizuka: { id: 'higashi_kaizuka', name: 'Higashi-Kaizuka', nameJp: '東貝塚', km: 31.2, lat: 34.4410, lng: 135.3850 },
    izumi_hashimoto: { id: 'izumi_hashimoto', name: 'Izumi-Hashimoto', nameJp: '和泉橋本', km: 33.1, lat: 34.4320, lng: 135.3680 },
    higashi_sano: { id: 'higashi_sano', name: 'Higashi-Sano', nameJp: '東佐野', km: 34.6, lat: 34.4230, lng: 135.3560 },
    kumatori: { id: 'kumatori', name: 'Kumatori', nameJp: '熊取', km: 36.1, lat: 34.4100, lng: 135.3500 },
    hineno: { id: 'hineno', name: 'Hineno', nameJp: '日根野', km: 37.3, lat: 34.4020, lng: 135.3370 },
    nagataki: { id: 'nagataki', name: 'Nagataki', nameJp: '長滝', km: 39.0, lat: 34.3900, lng: 135.3260 },
    shinge: { id: 'shinge', name: 'Shinge', nameJp: '新家', km: 41.3, lat: 34.3720, lng: 135.3120 },
    izumi_sunagawa: { id: 'izumi_sunagawa', name: 'Izumi-Sunagawa', nameJp: '和泉砂川', km: 43.2, lat: 34.3580, lng: 135.3040 },
    izumi_tottori: { id: 'izumi_tottori', name: 'Izumi-Tottori', nameJp: '和泉鳥取', km: 46.0, lat: 34.3360, lng: 135.2920 },
    yamanakadani: { id: 'yamanakadani', name: 'Yamanakadani', nameJp: '山中渓', km: 47.6, lat: 34.3260, lng: 135.2780 },
    kii: { id: 'kii', name: 'Kii', nameJp: '紀伊', km: 55.7, lat: 34.2690, lng: 135.2440 },
    musota: { id: 'musota', name: 'Musota', nameJp: '六十谷', km: 59.6, lat: 34.2500, lng: 135.2150 },
    kii_nakanoshima: { id: 'kii_nakanoshima', name: 'Kii-Nakanoshima', nameJp: '紀伊中ノ島', km: 60.9, lat: 34.2390, lng: 135.1950 },
    wakayama: { id: 'wakayama', name: 'Wakayama', nameJp: '和歌山', km: 61.3, lat: 34.2320, lng: 135.1910 },
};

// Merge Hanwa stations
Object.assign(STATIONS, HANWA_STATIONS);

ROUTES.push({
    id: 'hanwa_line',
    name: 'Hanwa Line',
    nameJp: '阪和線',
    stations: [
        'tennoji', 'bishoen', 'minami_tanabe', 'tsurugaoka', 'nagai',
        'abiko_cho', 'sugimoto_cho', 'asaka', 'sakaishi', 'mikunigaoka',
        'mozu', 'ueno_shiba', 'tsukuno', 'otori', 'tonoki', 'kita_shinoda',
        'shinodayama', 'izumi_fuchu', 'kumeda', 'shimamatsu', 'higashi_kishiwada',
        'higashi_kaizuka', 'izumi_hashimoto', 'higashi_sano', 'kumatori',
        'hineno', 'nagataki', 'shinge', 'izumi_sunagawa', 'izumi_tottori',
        'yamanakadani', 'kii', 'musota', 'kii_nakanoshima', 'wakayama'
    ],
    description: 'Hanwa Line',
    waypoints: {}
});

// Kyoto Subway Tozai Line Stations
const TOZAI_STATIONS = {
    uzumasa_tenjingawa: { id: 'uzumasa_tenjingawa', name: 'Uzumasa-Tenjingawa', nameJp: '太秦天神川', km: 0.0, lat: 35.0160, lng: 135.7170 },
    nishi_oji_oike: { id: 'nishi_oji_oike', name: 'Nishi-Oji Oike', nameJp: '西大路御池', km: 0.8, lat: 35.0110, lng: 135.7280 },
    nijo: { id: 'nijo', name: 'Nijo', nameJp: '二条', km: 1.9, lat: 35.0110, lng: 135.7420 },
    nijo_jo_mae: { id: 'nijo_jo_mae', name: 'Nijo-jo-mae', nameJp: '二条城前', km: 2.7, lat: 35.0110, lng: 135.7490 },
    // Karasuma Oike (Reuse: 3.5km)
    kyoto_shiyakusho_mae: { id: 'kyoto_shiyakusho_mae', name: 'Kyoto Shiyakusho-mae', nameJp: '京都市役所前', km: 4.4, lat: 35.0110, lng: 135.7680 },
    sanjo_keihan: { id: 'sanjo_keihan', name: 'Sanjo-Keihan', nameJp: '三条京阪', km: 5.0, lat: 35.0090, lng: 135.7730, transfer: ['sanjo'] }, // Link to Keihan Sanjo
    higashiyama: { id: 'higashiyama', name: 'Higashiyama', nameJp: '東山', km: 5.6, lat: 35.0060, lng: 135.7830 },
    keage: { id: 'keage', name: 'Keage', nameJp: '蹴上', km: 6.6, lat: 35.0060, lng: 135.7900 },
    misasagi: { id: 'misasagi', name: 'Misasagi', nameJp: '御陵', km: 8.7, lat: 34.9960, lng: 135.8050 },
    yamashina: { id: 'yamashina', name: 'Yamashina', nameJp: '山科', km: 9.9, lat: 34.9920, lng: 135.8160 }, // Future JR link
    higashino: { id: 'higashino', name: 'Higashino', nameJp: '東野', km: 11.0, lat: 34.9830, lng: 135.8160 },
    nagitsuji: { id: 'nagitsuji', name: 'Nagitsuji', nameJp: '椥辻', km: 12.1, lat: 34.9730, lng: 135.8160 },
    ono: { id: 'ono', name: 'Ono', nameJp: '小野', km: 13.1, lat: 34.9650, lng: 135.8140 },
    daigo: { id: 'daigo', name: 'Daigo', nameJp: '醍醐', km: 14.3, lat: 34.9540, lng: 135.8140 },
    ishida: { id: 'ishida', name: 'Ishida', nameJp: '石田', km: 15.5, lat: 34.9450, lng: 135.8070 },
    rokujizo: { id: 'rokujizo', name: 'Rokujizo', nameJp: '六地蔵', km: 17.5, lat: 34.9320, lng: 135.7940 }, // Future JR link
};

// Midosuji Line Stations
// Midosuji Line Stations
const MIDOSUJI_STATIONS = {
    esaka: { id: 'esaka', name: 'Esaka', nameJp: '江坂', km: 0.0, lat: 34.7580, lng: 135.4970 },
    higashi_mikuni: { id: 'higashi_mikuni', name: 'Higashi-Mikuni', nameJp: '東三国', km: 2.0, lat: 34.7410, lng: 135.4990 },
    // Shin-Osaka (Separate ID for correct KM)
    shin_osaka_m: { id: 'shin_osaka_m', name: 'Shin-Osaka', nameJp: '新大阪', km: 2.9, lat: 34.7335, lng: 135.5003, transfer: ['shin_osaka'] },
    nishinakajima_minamigata: { id: 'nishinakajima_minamigata', name: 'Nishinakajima-Minamigata', nameJp: '西中島南方', km: 3.7, lat: 34.7320, lng: 135.4990 },
    nakatsu: { id: 'nakatsu', name: 'Nakatsu', nameJp: '中津', km: 5.5, lat: 34.7110, lng: 135.4960 },
    // Umeda (Separate ID, link to Osaka-Umeda/Osaka)
    umeda_m: { id: 'umeda_m', name: 'Umeda', nameJp: '梅田', km: 6.4, lat: 34.7025, lng: 135.4958, transfer: ['osaka', 'osaka_umeda'] },
    yodoyabashi: { id: 'yodoyabashi', name: 'Yodoyabashi', nameJp: '淀屋橋', km: 7.7, lat: 34.6930, lng: 135.5010 },
    hommachi: { id: 'hommachi', name: 'Hommachi', nameJp: '本町', km: 8.9, lat: 34.6820, lng: 135.5000 },
    shinsaibashi: { id: 'shinsaibashi', name: 'Shinsaibashi', nameJp: '心斎橋', km: 9.9, lat: 34.6720, lng: 135.5000 },
    namba: { id: 'namba', name: 'Namba', nameJp: 'なんば', km: 10.8, lat: 34.6660, lng: 135.5010 },
    daikokucho: { id: 'daikokucho', name: 'Daikokucho', nameJp: '大国町', km: 12.0, lat: 34.6550, lng: 135.4990 },
    dobutsuen_mae: { id: 'dobutsuen_mae', name: 'Dobutsuen-mae', nameJp: '動物園前', km: 13.2, lat: 34.6480, lng: 135.5050 },
    // Tennoji (Separate ID)
    tennoji_m: { id: 'tennoji_m', name: 'Tennoji', nameJp: '天王寺', km: 14.2, lat: 34.6470, lng: 135.5140, transfer: ['tennoji'] },
    showacho_midosuji: { id: 'showacho_midosuji', name: 'Showacho', nameJp: '昭和町', km: 15.3, lat: 34.6360, lng: 135.5180 },
    nishitanabe: { id: 'nishitanabe', name: 'Nishitanabe', nameJp: '西田辺', km: 16.6, lat: 34.6240, lng: 135.5170 },
    // Nagai (Separate ID)
    nagai_m: { id: 'nagai_m', name: 'Nagai', nameJp: '長居', km: 17.9, lat: 34.6120, lng: 135.5130, transfer: ['nagai'] },
    abiko: { id: 'abiko', name: 'Abiko', nameJp: 'あびこ', km: 19.1, lat: 34.6080, lng: 135.5130 },
    kitahanada: { id: 'kitahanada', name: 'Kitahanada', nameJp: '北花田', km: 21.0, lat: 34.5900, lng: 135.5160 },
    shinkanaoka: { id: 'shinkanaoka', name: 'Shinkanaoka', nameJp: '新金岡', km: 22.6, lat: 34.5760, lng: 135.5160 },
    nakamozu: { id: 'nakamozu', name: 'Nakamozu', nameJp: 'なかもず', km: 24.5, lat: 34.5580, lng: 135.5160 },
};

// Merge Tozai & Midosuji stations
Object.assign(STATIONS, TOZAI_STATIONS, MIDOSUJI_STATIONS);

ROUTES.push({
    id: 'tozai_line',
    name: 'Tozai Line',
    nameJp: '東西線',
    stations: [
        'uzumasa_tenjingawa', 'nishi_oji_oike', 'nijo', 'nijo_jo_mae',
        'karasumaoike', 'kyoto_shiyakusho_mae', 'sanjo_keihan',
        'higashiyama', 'keage', 'misasagi', 'yamashina', 'higashino',
        'nagitsuji', 'ono', 'daigo', 'ishida', 'rokujizo'
    ],
    description: 'Kyoto Municipal Subway Tozai Line',
    waypoints: {}
});

ROUTES.push({
    id: 'midosuji_line',
    name: 'Midosuji Line',
    nameJp: '御堂筋線',
    stations: [
        'esaka', 'higashi_mikuni', 'shin_osaka_m', 'nishinakajima_minamigata',
        'nakatsu', 'umeda_m', 'yodoyabashi', 'hommachi', 'shinsaibashi',
        'namba', 'daikokucho', 'dobutsuen_mae', 'tennoji_m', 'showacho_midosuji',
        'nishitanabe', 'nagai_m', 'abiko', 'kitahanada', 'shinkanaoka', 'nakamozu'
    ],
    description: 'Osaka Metro Midosuji Line',
    waypoints: {}
});

// Keihan Main Line Stations
const KEIHAN_STATIONS = {
    yodoyabashi: { id: 'yodoyabashi', name: 'Yodoyabashi', nameJp: '淀屋橋', km: 0.0, lat: 34.6931, lng: 135.5015 },
    kitahama: { id: 'kitahama', name: 'Kitahama', nameJp: '北浜', km: 0.5, lat: 34.6923, lng: 135.5065 },
    temmabashi: { id: 'temmabashi', name: 'Temmabashi', nameJp: '天満橋', km: 1.3, lat: 34.6908, lng: 135.5165 },
    keihan_kyobashi: { id: 'keihan_kyobashi', name: 'Kyobashi', nameJp: '京橋', km: 3.0, lat: 34.6963, lng: 135.5340, transfer: ['kyobashi'] }, // Link to JR Kyobashi
    no_e: { id: 'no_e', name: 'Noe', nameJp: '野江', km: 4.6, lat: 34.7080, lng: 135.5460 },
    sekime: { id: 'sekime', name: 'Sekime', nameJp: '関目', km: 5.3, lat: 34.7140, lng: 135.5480 },
    morishoji: { id: 'morishoji', name: 'Morishoji', nameJp: '森小路', km: 6.2, lat: 34.7210, lng: 135.5510 },
    sembayashi: { id: 'sembayashi', name: 'Sembayashi', nameJp: '千林', km: 6.8, lat: 34.7260, lng: 135.5530 },
    takii: { id: 'takii', name: 'Takii', nameJp: '滝井', km: 7.2, lat: 34.7290, lng: 135.5550 },
    doi: { id: 'doi', name: 'Doi', nameJp: '土居', km: 7.6, lat: 34.7320, lng: 135.5580 },
    moriguchishi: { id: 'moriguchishi', name: 'Moriguchishi', nameJp: '守口市', km: 8.3, lat: 34.7380, lng: 135.5640 },
    nishisanso: { id: 'nishisanso', name: 'Nishisanso', nameJp: '西三荘', km: 9.4, lat: 34.7430, lng: 135.5740 },
    kadomashi: { id: 'kadomashi', name: 'Kadomashi', nameJp: '門真市', km: 10.1, lat: 34.7470, lng: 135.5810 },
    furukawabashi: { id: 'furukawabashi', name: 'Furukawabashi', nameJp: '古川橋', km: 10.8, lat: 34.7510, lng: 135.5880 },
    owada: { id: 'owada', name: 'Owada', nameJp: '大和田', km: 12.0, lat: 34.7550, lng: 135.6000 },
    kayashima: { id: 'kayashima', name: 'Kayashima', nameJp: '萱島', km: 12.8, lat: 34.7600, lng: 135.6100 },
    neyagawashi: { id: 'neyagawashi', name: 'Neyagawashi', nameJp: '寝屋川市', km: 15.0, lat: 34.7670, lng: 135.6320 },
    korien: { id: 'korien', name: 'Korien', nameJp: '香里園', km: 17.6, lat: 34.7820, lng: 135.6450 },
    kozenji: { id: 'kozenji', name: 'Kozenji', nameJp: '光善寺', km: 19.1, lat: 34.7950, lng: 135.6510 },
    hirakatakoen: { id: 'hirakatakoen', name: 'Hirakata-koen', nameJp: '枚方公園', km: 20.8, lat: 34.8080, lng: 135.6480 },
    hirakatashi: { id: 'hirakatashi', name: 'Hirakatashi', nameJp: '枚方市', km: 21.8, lat: 34.8150, lng: 135.6500 },
    gotenyama: { id: 'gotenyama', name: 'Gotenyama', nameJp: '御殿山', km: 23.5, lat: 34.8250, lng: 135.6580 },
    makino: { id: 'makino', name: 'Makino', nameJp: '牧野', km: 25.5, lat: 34.8400, lng: 135.6700 },
    kuzuha: { id: 'kuzuha', name: 'Kuzuha', nameJp: '樟葉', km: 27.7, lat: 34.8600, lng: 135.6800 },
    hashimoto: { id: 'hashimoto', name: 'Hashimoto', nameJp: '橋本', km: 30.1, lat: 34.8820, lng: 135.6880 },
    yawatashi: { id: 'yawatashi', name: 'Iwashimizu-hachimangu', nameJp: '石清水八幡宮', km: 31.8, lat: 34.8950, lng: 135.7010 },
    yodo: { id: 'yodo', name: 'Yodo', nameJp: '淀', km: 35.3, lat: 34.9120, lng: 135.7200 },
    chushojima: { id: 'chushojima', name: 'Chushojima', nameJp: '中書島', km: 39.7, lat: 34.9250, lng: 135.7580 },
    fushimi_momoyama: { id: 'fushimi_momoyama', name: 'Fushimi-Momoyama', nameJp: '伏見桃山', km: 40.6, lat: 34.9310, lng: 135.7600 },
    tambabashi: { id: 'tambabashi', name: 'Tambabashi', nameJp: '丹波橋', km: 41.3, lat: 34.9380, lng: 135.7620 },
    sumizome: { id: 'sumizome', name: 'Sumizome', nameJp: '墨染', km: 42.3, lat: 34.9450, lng: 135.7650 },
    fujinomori: { id: 'fujinomori', name: 'Fujinomori', nameJp: '藤森', km: 43.3, lat: 34.9540, lng: 135.7670 },
    fukakusa: { id: 'fukakusa', name: 'Fukakusa', nameJp: '深草', km: 44.0, lat: 34.9600, lng: 135.7675 },
    ryukokudai_mae_fukakusa: { id: 'ryukokudai_mae_fukakusa', name: 'Ryukokudai-mae-Fukakusa', nameJp: '龍谷大前深草', km: 44.1, lat: 34.9610, lng: 135.7680 },
    fushimi_inari: { id: 'fushimi_inari', name: 'Fushimi-Inari', nameJp: '伏見稲荷', km: 44.6, lat: 34.9660, lng: 135.7700 },
    tobakaido: { id: 'tobakaido', name: 'Tobakaido', nameJp: '鳥羽街道', km: 45.2, lat: 34.9720, lng: 135.7710 },
    tofukuji: { id: 'tofukuji', name: 'Tofukuji', nameJp: '東福寺', km: 46.1, lat: 34.9800, lng: 135.7710 },
    shichijo: { id: 'shichijo', name: 'Shichijo', nameJp: '七条', km: 47.0, lat: 34.9870, lng: 135.7660 },
    kiyomizu_gojo: { id: 'kiyomizu_gojo', name: 'Kiyomizu-Gojo', nameJp: '清水五条', km: 47.7, lat: 34.9940, lng: 135.7670 },
    gion_shijo: { id: 'gion_shijo', name: 'Gion-Shijo', nameJp: '祇園四条', km: 48.6, lat: 35.0038, lng: 135.7720, transfer: ['kyoto_kawaramachi'] }, // Walk to Hankyu
    sanjo: { id: 'sanjo', name: 'Sanjo', nameJp: '三条', km: 49.3, lat: 35.0090, lng: 135.7730 },
    jingu_marutamachi: { id: 'jingu_marutamachi', name: 'Jingu-Marutamachi', nameJp: '神宮丸太町', km: 50.3, lat: 35.0180, lng: 135.7730 },
    demachiyanagi: { id: 'demachiyanagi', name: 'Demachiyanagi', nameJp: '出町柳', km: 51.6, lat: 35.0300, lng: 135.7750 },
};

// Merge Keihan stations into STATIONS
Object.assign(STATIONS, KEIHAN_STATIONS);

ROUTES.push({
    id: 'keihan_main_line',
    name: 'Keihan Main Line',
    nameJp: '京阪本線',
    stations: [
        'yodoyabashi', 'kitahama', 'temmabashi', 'keihan_kyobashi', 'no_e',
        'sekime', 'morishoji', 'sembayashi', 'takii', 'doi', 'moriguchishi',
        'nishisanso', 'kadomashi', 'furukawabashi', 'owada', 'kayashima',
        'neyagawashi', 'korien', 'kozenji', 'hirakatakoen', 'hirakatashi',
        'gotenyama', 'makino', 'kuzuha', 'hashimoto', 'yawatashi', 'yodo',
        'chushojima', 'fushimi_momoyama', 'tambabashi', 'sumizome', 'fujinomori',
        'fukakusa', 'ryukokudai_mae_fukakusa', 'fushimi_inari', 'tobakaido', 'tofukuji',
        'shichijo', 'kiyomizu_gojo', 'gion_shijo', 'sanjo', 'jingu_marutamachi', 'demachiyanagi'
    ],
    description: 'Keihan Main Line',
    waypoints: {}
});

export const SCENERY_TYPES = {
    city: { bg: 'bg-slate-800', objects: ['building', 'neon'] },
    nature: { bg: 'bg-green-900', objects: ['mountain', 'tree'] },
    city_nature: { bg: 'bg-slate-700', objects: ['house', 'field'] },
};


// JR East Lines: Yamanote, Joban, Sobu

export const YAMANOTE_STATIONS = {
    // Yamanote Line
    yurakucho: { id: 'yurakucho', name: 'Yurakucho', nameJp: '有楽町', km: 0.8, lat: 35.6751, lng: 139.7633 },
    shimbashi: { id: 'shimbashi', name: 'Shimbashi', nameJp: '新橋', km: 1.9, lat: 35.6664, lng: 139.7583 },
    hamamatsucho: { id: 'hamamatsucho', name: 'Hamamatsucho', nameJp: '浜松町', km: 3.1, lat: 35.6554, lng: 139.7571 },
    tamachi: { id: 'tamachi', name: 'Tamachi', nameJp: '田町', km: 4.6, lat: 35.6457, lng: 139.7476 },
    takanawa_gw: { id: 'takanawa_gw', name: 'Takanawa Gateway', nameJp: '高輪GW', km: 5.9, lat: 35.6355, lng: 139.7407 },
    osaki: { id: 'osaki', name: 'Osaki', nameJp: '大崎', km: 8.9, lat: 35.6198, lng: 139.7282 },
    gotanda: { id: 'gotanda', name: 'Gotanda', nameJp: '五反田', km: 9.8, lat: 35.6262, lng: 139.7236 },
    meguro: { id: 'meguro', name: 'Meguro', nameJp: '目黒', km: 11.0, lat: 35.6340, lng: 139.7158 },
    ebisu: { id: 'ebisu', name: 'Ebisu', nameJp: '恵比寿', km: 12.5, lat: 35.6467, lng: 139.7101 },
    shibuya: { id: 'shibuya', name: 'Shibuya', nameJp: '渋谷', km: 14.1, lat: 35.6580, lng: 139.7016 },
    harajuku: { id: 'harajuku', name: 'Harajuku', nameJp: '原宿', km: 15.3, lat: 35.6702, lng: 139.7027, linkedStation: 'meiji_jingumae' },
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
};

export const JOBAN_STATIONS = {
    mikawashima: { id: 'mikawashima', name: 'Mikawashima', nameJp: '三河島', km: 13.8, lat: 35.7330, lng: 139.7820 },
    minami_senju: { id: 'minami_senju', name: 'Minami-Senju', nameJp: '南千住', km: 16.0, lat: 35.7340, lng: 139.7990 },
    kita_senju: { id: 'kita_senju', name: 'Kita-Senju', nameJp: '北千住', km: 17.8, lat: 35.7490, lng: 139.8050 },
    ayase: { id: 'ayase', name: 'Ayase', nameJp: '綾瀬', km: 20.3, lat: 35.7620, lng: 139.8240 },
    kameari: { id: 'kameari', name: 'Kameari', nameJp: '亀有', km: 22.5, lat: 35.7660, lng: 139.8470 },
    kanamachi: { id: 'kanamachi', name: 'Kanamachi', nameJp: '金町', km: 24.4, lat: 35.7700, lng: 139.8700 },
    matsudo: { id: 'matsudo', name: 'Matsudo', nameJp: '松戸', km: 28.3, lat: 35.7840, lng: 139.9010 },
    kita_matsudo: { id: 'kita_matsudo', name: 'Kita-Matsudo', nameJp: '北松戸', km: 30.4, lat: 35.8000, lng: 139.9110 },
    mabashi: { id: 'mabashi', name: 'Mabashi', nameJp: '馬橋', km: 31.7, lat: 35.8110, lng: 139.9170 },
    shin_matsudo: { id: 'shin_matsudo', name: 'Shin-Matsudo', nameJp: '新松戸', km: 33.3, lat: 35.8250, lng: 139.9210 },
    kita_kogane: { id: 'kita_kogane', name: 'Kita-Kogane', nameJp: '北小金', km: 35.8, lat: 35.8400, lng: 139.9310 },
    minami_kashiwa: { id: 'minami_kashiwa', name: 'Minami-Kashiwa', nameJp: '南柏', km: 38.3, lat: 35.8450, lng: 139.9530 },
    kashiwa: { id: 'kashiwa', name: 'Kashiwa', nameJp: '柏', km: 39.5, lat: 35.8620, lng: 139.9710 },
    kita_kashiwa: { id: 'kita_kashiwa', name: 'Kita-Kashiwa', nameJp: '北柏', km: 41.8, lat: 35.8760, lng: 139.9880 },
    abiko_j: { id: 'abiko_j', name: 'Abiko', nameJp: '我孫子', km: 43.9, lat: 35.8730, lng: 140.0100 },
    tennodai: { id: 'tennodai', name: 'Tennodai', nameJp: '天王台', km: 46.6, lat: 35.8730, lng: 140.0400 },
    toride: { id: 'toride', name: 'Toride', nameJp: '取手', km: 50.0, lat: 35.8960, lng: 140.0630 },
    fujishiro: { id: 'fujishiro', name: 'Fujishiro', nameJp: '藤代', km: 56.0, lat: 35.9200, lng: 140.1160 },
    ryugasakishi: { id: 'ryugasakishi', name: 'Ryugasakishi', nameJp: '龍ケ崎市', km: 58.1, lat: 35.9300, lng: 140.1370 },
    ushiku: { id: 'ushiku', name: 'Ushiku', nameJp: '牛久', km: 62.9, lat: 35.9750, lng: 140.1450 },
    hitachino_ushiku: { id: 'hitachino_ushiku', name: 'Hitachino-Ushiku', nameJp: 'ひたち野うしく', km: 66.8, lat: 36.0080, lng: 140.1580 },
    arakawaoki: { id: 'arakawaoki', name: 'Arakawaoki', nameJp: '荒川沖', km: 69.5, lat: 36.0300, lng: 140.1650 },
    tsuchiura: {
        id: 'tsuchiura', name: 'Tsuchiura', nameJp: '土浦', km: 76.4, lat: 36.0780, lng: 140.2060,
        shop: [
            { id: 'renkon_curry', name: 'レンコンカレー', price: 800 }
        ]
    },
    kandatsu: { id: 'kandatsu', name: 'Kandatsu', nameJp: '神立', km: 83.3, lat: 36.1360, lng: 140.2280 },
    takahama: { id: 'takahama', name: 'Takahama', nameJp: '高浜', km: 89.8, lat: 36.1770, lng: 140.2880 },
    ishioka: { id: 'ishioka', name: 'Ishioka', nameJp: '石岡', km: 93.3, lat: 36.1900, lng: 140.2860 },
    hatori: { id: 'hatori', name: 'Hatori', nameJp: '羽鳥', km: 98.8, lat: 36.2360, lng: 140.3060 },
    iwama: { id: 'iwama', name: 'Iwama', nameJp: '岩間', km: 104.2, lat: 36.2810, lng: 140.3000 },
    tomobe: { id: 'tomobe', name: 'Tomobe', nameJp: '友部', km: 110.8, lat: 36.3360, lng: 140.3060 },
    uchihara: { id: 'uchihara', name: 'Uchihara', nameJp: '内原', km: 115.5, lat: 36.3550, lng: 140.3550 },
    akatsuka: { id: 'akatsuka', name: 'Akatsuka', nameJp: '赤塚', km: 121.3, lat: 36.3680, lng: 140.4130 },
    mito: {
        id: 'mito', name: 'Mito', nameJp: '水戸', km: 127.9, lat: 36.3710, lng: 140.4760,
        shop: [
            { id: 'natto', name: '水戸納豆', price: 300 },
            { id: 'oshi_natto', name: 'ほしいも', price: 600 }
        ]
    },
    katsuta: { id: 'katsuta', name: 'Katsuta', nameJp: '勝田', km: 133.7, lat: 36.3950, lng: 140.5270 },
    sawa: { id: 'sawa', name: 'Sawa', nameJp: '佐和', km: 138.2, lat: 36.4250, lng: 140.5480 },
    tokai: { id: 'tokai', name: 'Tokai', nameJp: '東海', km: 142.9, lat: 36.4560, lng: 140.5670 },
    omika: { id: 'omika', name: 'Omika', nameJp: '大甕', km: 150.3, lat: 36.5130, lng: 140.6050 },
    hitachi_taga: { id: 'hitachi_taga', name: 'Hitachi-Taga', nameJp: '常陸多賀', km: 154.9, lat: 36.5450, lng: 140.6300 },
    hitachi: { id: 'hitachi', name: 'Hitachi', nameJp: '日立', km: 159.4, lat: 36.5910, lng: 140.6620 },
    ogitsu: { id: 'ogitsu', name: 'Ogitsu', nameJp: '小木津', km: 164.9, lat: 36.6340, lng: 140.6900 },
    juo: { id: 'juo', name: 'Juo', nameJp: '十王', km: 168.8, lat: 36.6630, lng: 140.7050 },
    takahagi: { id: 'takahagi', name: 'Takahagi', nameJp: '高萩', km: 174.2, lat: 36.7130, lng: 140.7180 },
    minami_nakago: { id: 'minami_nakago', name: 'Minami-Nakago', nameJp: '南中郷', km: 179.6, lat: 36.7580, lng: 140.7300 },
    iso_hara: { id: 'iso_hara', name: 'Isohara', nameJp: '磯原', km: 184.2, lat: 36.7960, lng: 140.7450 },
    otsu_ko: { id: 'otsu_ko', name: 'Otsuko', nameJp: '大津港', km: 191.3, lat: 36.8500, lng: 140.7780 },
    nakoso: { id: 'nakoso', name: 'Nakoso', nameJp: '勿来', km: 195.8, lat: 36.8830, lng: 140.7850 },
    ueda_j: { id: 'ueda_j', name: 'Ueda', nameJp: '植田', km: 200.4, lat: 36.9180, lng: 140.8030 },
    izumi_j: { id: 'izumi_j', name: 'Izumi', nameJp: '泉', km: 207.6, lat: 36.9550, lng: 140.8550 },
    yumoto: { id: 'yumoto', name: 'Yumoto', nameJp: '湯本', km: 213.8, lat: 37.0080, lng: 140.8450 },
    uchigo: { id: 'uchigo', name: 'Uchigo', nameJp: '内郷', km: 217.3, lat: 37.0350, lng: 140.8550 },
    iwaki: {
        id: 'iwaki', name: 'Iwaki', nameJp: 'いわき', km: 223.4, lat: 37.0580, lng: 140.8930,
        shop: [
            { id: 'hura_girl', name: 'フラガール人形', price: 1500, type: 'souvenir' }
        ]
    },
    kusano: { id: 'kusano', name: 'Kusano', nameJp: '草野', km: 228.8, lat: 37.0980, lng: 140.9250 },
    yotsukura: { id: 'yotsukura', name: 'Yotsukura', nameJp: '四ツ倉', km: 233.0, lat: 37.1280, lng: 140.9550 },
    hisanohama: { id: 'hisanohama', name: 'Hisanohama', nameJp: '久ノ浜', km: 237.7, lat: 37.1550, lng: 140.9950 },
    suetsugi: { id: 'suetsugi', name: 'Suetsugi', nameJp: '末続', km: 240.2, lat: 37.1850, lng: 141.0000 },
    hirono: { id: 'hirono', name: 'Hirono', nameJp: '広野', km: 241.7, lat: 37.2130, lng: 141.0000 },
    j_village: { id: 'j_village', name: 'J-Village', nameJp: 'Jヴィレッジ', km: 244.7, lat: 37.2380, lng: 141.0050 },
    kido: { id: 'kido', name: 'Kido', nameJp: '木戸', km: 248.1, lat: 37.2680, lng: 141.0000 },
    tatsuta: { id: 'tatsuta', name: 'Tatsuta', nameJp: '竜田', km: 252.7, lat: 37.3080, lng: 140.9950 },
    tomioka: { id: 'tomioka', name: 'Tomioka', nameJp: '富岡', km: 259.6, lat: 37.3500, lng: 141.0250 },
    yorunomori: { id: 'yorunomori', name: 'Yorunomori', nameJp: '夜ノ森', km: 263.3, lat: 37.3800, lng: 141.0150 },
    ono_j: { id: 'ono_j', name: 'Ono', nameJp: '大野', km: 267.3, lat: 37.4150, lng: 141.0280 },
    futaba: { id: 'futaba', name: 'Futaba', nameJp: '双葉', km: 273.1, lat: 37.4500, lng: 141.0250 },
    namie: { id: 'namie', name: 'Namie', nameJp: '浪江', km: 278.0, lat: 37.4930, lng: 141.0000 },
    momouchi: { id: 'momouchi', name: 'Momouchi', nameJp: '桃内', km: 282.9, lat: 37.5300, lng: 140.9950 },
    odaka_j: { id: 'odaka_j', name: 'Odaka', nameJp: '小高', km: 286.9, lat: 37.5650, lng: 140.9950 },
    iwaki_ota: { id: 'iwaki_ota', name: 'Iwaki-Ota', nameJp: '磐城太田', km: 291.5, lat: 37.6050, lng: 140.9950 },
    haranomachi: { id: 'haranomachi', name: 'Haranomachi', nameJp: '原ノ町', km: 296.0, lat: 37.6380, lng: 140.9700 },
    kashima: { id: 'kashima', name: 'Kashima', nameJp: '鹿島', km: 303.5, lat: 37.7000, lng: 140.9650 },
    nittaki: { id: 'nittaki', name: 'Nittaki', nameJp: '日立木', km: 310.2, lat: 37.7550, lng: 140.9500 },
    soma: {
        id: 'soma', name: 'Soma', nameJp: '相馬', km: 316.0, lat: 37.7980, lng: 140.9250,
        shop: [
            { id: 'soma_yaki', name: '大堀相馬焼', price: 1800, type: 'souvenir' }
        ]
    },
    komagamine: { id: 'komagamine', name: 'Komagamine', nameJp: '駒ヶ嶺', km: 320.4, lat: 37.8350, lng: 140.9150 },
    shinchi: { id: 'shinchi', name: 'Shinchi', nameJp: '新地', km: 324.8, lat: 37.8750, lng: 140.9200 },
    sakamoto: { id: 'sakamoto', name: 'Sakamoto', nameJp: '坂元', km: 330.3, lat: 37.9250, lng: 140.9050 },
    yamashita: { id: 'yamashita', name: 'Yamashita', nameJp: '山下', km: 335.2, lat: 37.9650, lng: 140.8900 },
    hamayoshida: { id: 'hamayoshida', name: 'Hamayoshida', nameJp: '浜吉田', km: 339.1, lat: 38.0000, lng: 140.8750 },
    watari: { id: 'watari', name: 'Watari', nameJp: '亘理', km: 344.4, lat: 38.0360, lng: 140.8540 },
    okuma: { id: 'okuma', name: 'Okuma', nameJp: '逢隈', km: 347.6, lat: 38.0650, lng: 140.8500 },
    iwanuma: { id: 'iwanuma', name: 'Iwanuma', nameJp: '岩沼', km: 352.9, lat: 38.1110, lng: 140.8650 },
    tatekoshi: { id: 'tatekoshi', name: 'Tatekoshi', nameJp: '館腰', km: 356.6, lat: 38.1450, lng: 140.8750 },
    natori: { id: 'natori', name: 'Natori', nameJp: '名取', km: 360.1, lat: 38.1730, lng: 140.8830 },
    minami_sendai: { id: 'minami_sendai', name: 'Minami-Sendai', nameJp: '南仙台', km: 362.8, lat: 38.1960, lng: 140.8850 },
    taishido: { id: 'taishido', name: 'Taishido', nameJp: '太子堂', km: 365.0, lat: 38.2160, lng: 140.8850 },
    nagamachi: { id: 'nagamachi', name: 'Nagamachi', nameJp: '長町', km: 366.0, lat: 38.2260, lng: 140.8860 },
};

export const SOBU_STATIONS = {
    shin_nihombashi: { id: 'shin_nihombashi', name: 'Shin-Nihombashi', nameJp: '新日本橋', km: 1.2, lat: 35.6870, lng: 139.7730 },
    bakurocho: { id: 'bakurocho', name: 'Bakurocho', nameJp: '馬喰町', km: 2.3, lat: 35.6930, lng: 139.7820 },
    shin_koiwa: { id: 'shin_koiwa', name: 'Shin-Koiwa', nameJp: '新小岩', km: 10.0, lat: 35.7170, lng: 139.8580 },
    ichikawa: { id: 'ichikawa', name: 'Ichikawa', nameJp: '市川', km: 15.4, lat: 35.7290, lng: 139.9080 },
    funabashi: { id: 'funabashi', name: 'Funabashi', nameJp: '船橋', km: 23.2, lat: 35.7020, lng: 139.9850 },
    tsudanuma: { id: 'tsudanuma', name: 'Tsudanuma', nameJp: '津田沼', km: 26.7, lat: 35.6910, lng: 140.0200 },
    inage: { id: 'inage', name: 'Inage', nameJp: '稲毛', km: 35.9, lat: 35.6370, lng: 140.0920 },
    chiba: {
        id: 'chiba', name: 'Chiba', nameJp: '千葉', km: 39.2, lat: 35.6130, lng: 140.1130,
        shop: [
            { id: 'chiba_peanut', name: '千葉県産ピーナッツ', price: 800, type: 'souvenir' }
        ]
    },
    tsuga: { id: 'tsuga', name: 'Tsuga', nameJp: '都賀', km: 43.4, lat: 35.6350, lng: 140.1500 },
    yotsukaido: { id: 'yotsukaido', name: 'Yotsukaido', nameJp: '四街道', km: 46.9, lat: 35.6660, lng: 140.1650 },
    monoi: { id: 'monoi', name: 'Monoi', nameJp: '物井', km: 51.1, lat: 35.6980, lng: 140.2000 },
    sakura: { id: 'sakura', name: 'Sakura', nameJp: '佐倉', km: 55.4, lat: 35.7100, lng: 140.2300 },
};

export const SOBU_MAIN_STATIONS = {
    higashi_chiba: { id: 'higashi_chiba', name: 'Higashi-Chiba', nameJp: '東千葉', km: 40.1, lat: 35.6186, lng: 140.1259 },
    minami_shisui: { id: 'minami_shisui', name: 'Minami-Shisui', nameJp: '南酒々井', km: 59.4, lat: 35.7130, lng: 140.2721 },
    enokido: { id: 'enokido', name: 'Enokido', nameJp: '榎戸', km: 62.3, lat: 35.6961, lng: 140.2974 },
    yachimata: { id: 'yachimata', name: 'Yachimata', nameJp: '八街', km: 65.9, lat: 35.6698, lng: 140.3189 },
    hyuga: { id: 'hyuga', name: 'Hyuga', nameJp: '日向', km: 71.7, lat: 35.6397, lng: 140.3541 },
    naruto: { id: 'naruto', name: 'Naruto', nameJp: '成東', km: 76.9, lat: 35.6080, lng: 140.4099 },
    matsuo: { id: 'matsuo', name: 'Matsuo', nameJp: '松尾', km: 82.5, lat: 35.6329, lng: 140.4632 },
    yokoshiba: { id: 'yokoshiba', name: 'Yokoshiba', nameJp: '横芝', km: 86.8, lat: 35.6606, lng: 140.4957 },
    iigura: { id: 'iigura', name: 'Iigura', nameJp: '飯倉', km: 90.6, lat: 35.6872, lng: 140.5198 },
    yokaichiba: { id: 'yokaichiba', name: 'Yokaichiba', nameJp: '八日市場', km: 93.7, lat: 35.7051, lng: 140.5463 },
    hiigata: { id: 'hiigata', name: 'Hiigata', nameJp: '干潟', km: 98.8, lat: 35.7226, lng: 140.5927 },
    asahi: { id: 'asahi', name: 'Asahi', nameJp: '旭', km: 103.6, lat: 35.7214, lng: 140.6457 },
    iioka: { id: 'iioka', name: 'Iioka', nameJp: '飯岡', km: 106.3, lat: 35.7275, lng: 140.6728 },
    kurahashi: { id: 'kurahashi', name: 'Kurahashi', nameJp: '倉橋', km: 109.2, lat: 35.7366, lng: 140.6997 },
    saruda: { id: 'saruda', name: 'Saruda', nameJp: '猿田', km: 111.8, lat: 35.7481, lng: 140.7208 },
    matsugishi: { id: 'matsugishi', name: 'Matsugishi', nameJp: '松岸', km: 117.3, lat: 35.7410, lng: 140.7766 },
    choshi: {
        id: 'choshi', name: 'Choshi', nameJp: '銚子', km: 120.5, lat: 35.7317, lng: 140.8273,
        shop: [
            { id: 'choshi_nure_senbei', name: '銚子電鉄ぬれ煎餅', price: 600, type: 'souvenir' },
            { id: 'choshi_melon', name: '銚子メロン', price: 1200, type: 'souvenir' }
        ]
    },
};

export const JR_EAST_ROUTES = [
    {
        id: 'yamanote_line',
        company: 'JR東日本',
        range: '環状線',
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
        id: 'joban_line',
        company: 'JR東日本',
        range: '品川 ⇄ 仙台',
        name: 'Joban Line',
        nameJp: '常磐線',
        stations: [
            'shinagawa', 'shimbashi', 'tokyo', 'ueno', 'nippori', 'mikawashima', 'minami_senju', 'kita_senju',
            'ayase', 'kameari', 'kanamachi', 'matsudo', 'kita_matsudo', 'mabashi', 'shin_matsudo', 'kita_kogane',
            'minami_kashiwa', 'kashiwa', 'kita_kashiwa', 'abiko_j', 'tennodai', 'toride', 'fujishiro',
            'ryugasakishi', 'ushiku', 'hitachino_ushiku', 'arakawaoki', 'tsuchiura', 'kandatsu', 'takahama',
            'ishioka', 'hatori', 'iwama', 'tomobe', 'uchihara', 'akatsuka', 'mito',
            'katsuta', 'sawa', 'tokai', 'omika', 'hitachi_taga', 'hitachi', 'ogitsu',
            'juo', 'takahagi', 'minami_nakago', 'iso_hara', 'otsu_ko', 'nakoso', 'ueda_j',
            'izumi_j', 'yumoto', 'uchigo', 'iwaki', 'kusano', 'yotsukura', 'hisanohama', 'suetsugi', 'hirono', 'j_village',
            'kido', 'tatsuta', 'tomioka', 'yorunomori', 'ono_j', 'futaba', 'namie', 'momouchi',
            'odaka_j', 'iwaki_ota', 'haranomachi', 'kashima', 'nittaki', 'soma', 'komagamine',
            'shinchi', 'sakamoto', 'yamashita', 'hamayoshida', 'watari', 'okuma', 'iwanuma',
            'tatekoshi', 'natori', 'minami_sendai', 'taishido', 'nagamachi', 'sendai'
        ],
        description: 'Joban Line (Shinagawa - Sendai)',
        waypoints: {}
    },
    {
        id: 'sobu_rapid_line',
        company: 'JR東日本',
        range: '東京 ⇄ 佐倉',
        name: 'Sobu Rapid Line',
        nameJp: '総武快速線',
        stations: [
            'tokyo', 'shin_nihombashi', 'bakurocho', 'kinshicho', 'shin_koiwa', 'ichikawa',
            'funabashi', 'tsudanuma', 'inage', 'chiba', 'tsuga', 'yotsukaido', 'monoi', 'sakura'
        ],
        description: 'Sobu Line (Rapid) Tokyo to Sakura',
        waypoints: {}
    },
    {
        id: 'sobu_main_line',
        company: 'JR東日本',
        range: '千葉 ⇄ 銚子',
        name: 'Sobu Main Line',
        nameJp: '総武本線',
        stations: [
            'chiba', 'higashi_chiba', 'tsuga', 'yotsukaido', 'monoi', 'sakura',
            'minami_shisui', 'enokido', 'yachimata', 'hyuga', 'naruto',
            'matsuo', 'yokoshiba', 'iigura', 'yokaichiba', 'hiigata',
            'asahi', 'iioka', 'kurahashi', 'saruda', 'matsugishi', 'choshi'
        ],
        description: 'Sobu Main Line (Chiba to Choshi)',
        waypoints: {}
    }
];

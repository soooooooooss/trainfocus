
// Joban Line Stations (Shinagawa - Sendai via Coast)
const JOBAN_STATIONS = {
    // Shinagawa (Reuse)
    // Tokyo (Reuse)
    // Ueno (Reuse)
    // Nippori (Reuse)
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
    sanuki: { id: 'sanuki', name: 'Sanuki', nameJp: '佐貫', km: 58.1, lat: 35.9300, lng: 140.1370 },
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
    odaka: { id: 'odaka', name: 'Odaka', nameJp: '小高', km: 286.9, lat: 37.5650, lng: 140.9950 },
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
    // Sendai (Reuse 369.3ish - adjust km?)
    // Using Tohoku distance for Sendai is 351.8.
    // Joban is ~360km via Nippori.
    // We will simulate Shinagawa -> Sendai.
};

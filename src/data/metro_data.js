
// Tokyo Metro Lines

export const METRO_STATIONS = {
    // Hibiya Line
    nakameguro: { id: 'nakameguro', name: 'Nakameguro', nameJp: '中目黒', km: 0.0, lat: 35.6443, lng: 139.6993 },
    ebisu: { id: 'ebisu', name: 'Ebisu', nameJp: '恵比寿', km: 1.0, lat: 35.6467, lng: 139.7101 }, // Reuse
    hiroo: { id: 'hiroo', name: 'Hiroo', nameJp: '広尾', km: 2.5, lat: 35.6523, lng: 139.7224 },
    roppongi: { id: 'roppongi', name: 'Roppongi', nameJp: '六本木', km: 4.2, lat: 35.6628, lng: 139.7314 },
    kamiyacho: { id: 'kamiyacho', name: 'Kamiyacho', nameJp: '神谷町', km: 5.5, lat: 35.6629, lng: 139.7451 },
    toranomon_hills: { id: 'toranomon_hills', name: 'Toranomon Hills', nameJp: '虎ノ門ヒルズ', km: 6.3, lat: 35.6669, lng: 139.7497 },
    kasumigaseki: { id: 'kasumigaseki', name: 'Kasumigaseki', nameJp: '霞ケ関', km: 7.1, lat: 35.6749, lng: 139.7538 },
    hibiya: { id: 'hibiya', name: 'Hibiya', nameJp: '日比谷', km: 8.3, lat: 35.6738, lng: 139.7584 },
    ginza: { id: 'ginza', name: 'Ginza', nameJp: '銀座', km: 8.7, lat: 35.6719, lng: 139.7640 },
    higashi_ginza: { id: 'higashi_ginza', name: 'Higashi-ginza', nameJp: '東銀座', km: 9.1, lat: 35.6694, lng: 139.7674 },
    tsukiji: { id: 'tsukiji', name: 'Tsukiji', nameJp: '築地', km: 9.7, lat: 35.6681, lng: 139.7731 },
    hatchobori: { id: 'hatchobori', name: 'Hatchobori', nameJp: '八丁堀', km: 10.7, lat: 35.6748, lng: 139.7797 },
    kayabacho: { id: 'kayabacho', name: 'Kayabacho', nameJp: '茅場町', km: 11.2, lat: 35.6800, lng: 139.7801 },
    ningyocho: { id: 'ningyocho', name: 'Ningyocho', nameJp: '人形町', km: 12.1, lat: 35.6864, lng: 139.7824 },
    kodemmacho: { id: 'kodemmacho', name: 'Kodemmacho', nameJp: '小伝馬町', km: 12.7, lat: 35.6905, lng: 139.7808 },
    akihabara: { id: 'akihabara', name: 'Akihabara', nameJp: '秋葉原', km: 13.6, lat: 35.6983, lng: 139.7731 }, // Reuse
    naka_okachimachi: { id: 'naka_okachimachi', name: 'Naka-okachimachi', nameJp: '仲御徒町', km: 14.6, lat: 35.7061, lng: 139.7758 },
    ueno: { id: 'ueno', name: 'Ueno', nameJp: '上野', km: 15.1, lat: 35.7141, lng: 139.7774 }, // Reuse
    iriya: { id: 'iriya', name: 'Iriya', nameJp: '入谷', km: 16.3, lat: 35.7203, lng: 139.7846 },
    minowa: { id: 'minowa', name: 'Minowa', nameJp: '三ノ輪', km: 17.5, lat: 35.7299, lng: 139.7915 },
    minami_senju: { id: 'minami_senju', name: 'Minami-senju', nameJp: '南千住', km: 18.3, lat: 35.7337, lng: 139.7997 },
    kita_senju: { id: 'kita_senju', name: 'Kita-senju', nameJp: '北千住', km: 20.3, lat: 35.7493, lng: 139.8045 },

    // Tozai Line
    nakano: { id: 'nakano', name: 'Nakano', nameJp: '中野', km: 0.0, lat: 35.7058, lng: 139.6658 },
    ochiai: { id: 'ochiai', name: 'Ochiai', nameJp: '落合', km: 2.0, lat: 35.7114, lng: 139.6823 },
    waseda: { id: 'waseda', name: 'Waseda', nameJp: '早稲田', km: 5.6, lat: 35.7058, lng: 139.7214 },
    kagurazaka: { id: 'kagurazaka', name: 'Kagurazaka', nameJp: '神楽坂', km: 6.8, lat: 35.7032, lng: 139.7346 },
    iidabashi: { id: 'iidabashi', name: 'Iidabashi', nameJp: '飯田橋', km: 8.0, lat: 35.7020, lng: 139.7450 },
    kudanshita: { id: 'kudanshita', name: 'Kudanshita', nameJp: '九段下', km: 9.4, lat: 35.6957, lng: 139.7522 },
    takebashi: { id: 'takebashi', name: 'Takebashi', nameJp: '竹橋', km: 10.4, lat: 35.6905, lng: 139.7556 },
    otemachi: { id: 'otemachi', name: 'Otemachi', nameJp: '大手町', km: 11.4, lat: 35.6848, lng: 139.7645 },
    nihombashi: { id: 'nihombashi', name: 'Nihombashi', nameJp: '日本橋', km: 12.2, lat: 35.6811, lng: 139.7745 },
    monzen_nakacho: { id: 'monzen_nakacho', name: 'Monzen-nakacho', nameJp: '門前仲町', km: 14.5, lat: 35.6713, lng: 139.7958 },
    kiba: { id: 'kiba', name: 'Kiba', nameJp: '木場', km: 15.6, lat: 35.6698, lng: 139.8064 },
    toyocho: { id: 'toyocho', name: 'Toyocho', nameJp: '東陽町', km: 16.5, lat: 35.6698, lng: 139.8175 },
    minami_sunamachi: { id: 'minami_sunamachi', name: 'Minami-sunamachi', nameJp: '南砂町', km: 17.7, lat: 35.6698, lng: 139.8318 },
    nishi_kasai: { id: 'nishi_kasai', name: 'Nishi-kasai', nameJp: '西葛西', km: 20.4, lat: 35.6644, lng: 139.8596 },
    kasai: { id: 'kasai', name: 'Kasai', nameJp: '葛西', km: 21.6, lat: 35.6635, lng: 139.8730 },
    urayasu: { id: 'urayasu', name: 'Urayasu', nameJp: '浦安', km: 23.5, lat: 35.6661, lng: 139.8926 },
    minami_gyotoku: { id: 'minami_gyotoku', name: 'Minami-gyotoku', nameJp: '南行徳', km: 24.7, lat: 35.6723, lng: 139.9023 },
    gyotoku: { id: 'gyotoku', name: 'Gyotoku', nameJp: '行徳', km: 26.2, lat: 35.6811, lng: 139.9142 },
    myoden: { id: 'myoden', name: 'Myoden', nameJp: '妙典', km: 27.5, lat: 35.6917, lng: 139.9255 },
    baraki_nakayama: { id: 'baraki_nakayama', name: 'Baraki-nakayama', nameJp: '原木中山', km: 29.6, lat: 35.7027, lng: 139.9430 },
    nishi_funabashi: { id: 'nishi_funabashi', name: 'Nishi-funabashi', nameJp: '西船橋', km: 30.8, lat: 35.7075, lng: 139.9593 },

    // Hanzomon Line
    omotesando: { id: 'omotesando', name: 'Omotesando', nameJp: '表参道', km: 1.3, lat: 35.6652, lng: 139.7123 },
    aoyama_itchome: { id: 'aoyama_itchome', name: 'Aoyama-itchome', nameJp: '青山一丁目', km: 2.7, lat: 35.6728, lng: 139.7238 },
    nagatacho: { id: 'nagatacho', name: 'Nagatacho', nameJp: '永田町', km: 4.1, lat: 35.6795, lng: 139.7394 },
    hanzomon: { id: 'hanzomon', name: 'Hanzomon', nameJp: '半蔵門', km: 5.1, lat: 35.6856, lng: 139.7424 },
    jimbocho: { id: 'jimbocho', name: 'Jimbocho', nameJp: '神保町', km: 7.1, lat: 35.6959, lng: 139.7580 },
    mitsukoshimae: { id: 'mitsukoshimae', name: 'Mitsukoshimae', nameJp: '三越前', km: 9.5, lat: 35.6856, lng: 139.7738 },
    suitengumae: { id: 'suitengumae', name: 'Suitengumae', nameJp: '水天宮前', km: 10.8, lat: 35.6835, lng: 139.7854 },
    kiyosumi_shirakawa: { id: 'kiyosumi_shirakawa', name: 'Kiyosumi-shirakawa', nameJp: '清澄白河', km: 12.5, lat: 35.6815, lng: 139.8005 },
    sumiyoshi_h: { id: 'sumiyoshi_h', name: 'Sumiyoshi', nameJp: '住吉', km: 14.4, lat: 35.6891, lng: 139.8155 },
    kinshicho: { id: 'kinshicho', name: 'Kinshicho', nameJp: '錦糸町', km: 15.4, lat: 35.6961, lng: 139.8143 },
    oshiage: { id: 'oshiage', name: 'Oshiage', nameJp: '押上', km: 16.8, lat: 35.7107, lng: 139.8130 },

    // Chiyoda Line
    yoyogi_uehara: { id: 'yoyogi_uehara', name: 'Yoyogi-uehara', nameJp: '代々木上原', km: 0.0, lat: 35.6691, lng: 139.6796 },
    yoyogi_koen: { id: 'yoyogi_koen', name: 'Yoyogi-koen', nameJp: '代々木公園', km: 1.0, lat: 35.6690, lng: 139.6920 },
    meiji_jingumae: { id: 'meiji_jingumae', name: 'Meiji-jingumae', nameJp: '明治神宮前', km: 2.2, lat: 35.6691, lng: 139.7028, linkedStation: 'harajuku' },
    nogizaka: { id: 'nogizaka', name: 'Nogizaka', nameJp: '乃木坂', km: 4.5, lat: 35.6669, lng: 139.7265 },
    akasaka: { id: 'akasaka', name: 'Akasaka', nameJp: '赤坂', km: 5.6, lat: 35.6720, lng: 139.7358 },
    kokkai_gijidomae: { id: 'kokkai_gijidomae', name: 'Kokkai-gijidomae', nameJp: '国会議事堂前', km: 6.4, lat: 35.6748, lng: 139.7451 },
    nijubashimae: { id: 'nijubashimae', name: 'Nijubashimae', nameJp: '二重橋前', km: 8.7, lat: 35.6799, lng: 139.7601 },
    shin_ochanomizu: { id: 'shin_ochanomizu', name: 'Shin-ochanomizu', nameJp: '新御茶ノ水', km: 10.7, lat: 35.6987, lng: 139.7644 },
    yushima: { id: 'yushima', name: 'Yushima', nameJp: '湯島', km: 11.9, lat: 35.7061, lng: 139.7712 },
    nezu: { id: 'nezu', name: 'Nezu', nameJp: '根津', km: 13.1, lat: 35.7197, lng: 139.7629 },
    sendagi: { id: 'sendagi', name: 'Sendagi', nameJp: '千駄木', km: 14.1, lat: 35.7265, lng: 139.7622 },
    machiya: { id: 'machiya', name: 'Machiya', nameJp: '町屋', km: 16.7, lat: 35.7423, lng: 139.7821 },
    ayase: { id: 'ayase', name: 'Ayase', nameJp: '綾瀬', km: 21.9, lat: 35.7622, lng: 139.8249 },
    kita_ayase: { id: 'kita_ayase', name: 'Kita-ayase', nameJp: '北綾瀬', km: 24.0, lat: 35.7766, lng: 139.8315 },

    // Yurakucho Line
    wakoshi: { id: 'wakoshi', name: 'Wakoshi', nameJp: '和光市', km: 0.0, lat: 35.7881, lng: 139.6127 },
    chikatetsu_narimasu: { id: 'chikatetsu_narimasu', name: 'Chikatetsu-narimasu', nameJp: '地下鉄成増', km: 2.2, lat: 35.7766, lng: 139.6322 },
    chikatetsu_akatsuka: { id: 'chikatetsu_akatsuka', name: 'Chikatetsu-akatsuka', nameJp: '地下鉄赤塚', km: 3.6, lat: 35.7708, lng: 139.6444 },
    heiwadai: { id: 'heiwadai', name: 'Heiwadai', nameJp: '平和台', km: 5.4, lat: 35.7583, lng: 139.6567 },
    hikawadai: { id: 'hikawadai', name: 'Hikawadai', nameJp: '氷川台', km: 6.8, lat: 35.7483, lng: 139.6644 },
    kotake_mukaihara: { id: 'kotake_mukaihara', name: 'Kotake-mukaihara', nameJp: '小竹向原', km: 8.3, lat: 35.7436, lng: 139.6797 },
    senkawa: { id: 'senkawa', name: 'Senkawa', nameJp: '千川', km: 9.3, lat: 35.7383, lng: 139.6894 },
    kanamecho: { id: 'kanamecho', name: 'Kanamecho', nameJp: '要町', km: 10.3, lat: 35.7333, lng: 139.6997 },
    higashi_ikebukuro: { id: 'higashi_ikebukuro', name: 'Higashi-ikebukuro', nameJp: '東池袋', km: 12.4, lat: 35.7264, lng: 139.7183 },
    gokokuji: { id: 'gokokuji', name: 'Gokokuji', nameJp: '護国寺', km: 13.5, lat: 35.7197, lng: 139.7283 },
    edogawabashi: { id: 'edogawabashi', name: 'Edogawabashi', nameJp: '江戸川橋', km: 14.8, lat: 35.7094, lng: 139.7333 },
    ichigaya: { id: 'ichigaya', name: 'Ichigaya', nameJp: '市ヶ谷', km: 17.5, lat: 35.6917, lng: 139.7358 },
    kojimachi: { id: 'kojimachi', name: 'Kojimachi', nameJp: '麹町', km: 18.4, lat: 35.6839, lng: 139.7378 },
    sakuradamon: { id: 'sakuradamon', name: 'Sakuradamon', nameJp: '桜田門', km: 20.2, lat: 35.6775, lng: 139.7511 },
    yurakucho: { id: 'yurakucho', name: 'Yurakucho', nameJp: '有楽町', km: 21.2, lat: 35.6751, lng: 139.7633 },
    ginza_itchome: { id: 'ginza_itchome', name: 'Ginza-itchome', nameJp: '銀座一丁目', km: 21.7, lat: 35.6733, lng: 139.7667 },
    shintomicho: { id: 'shintomicho', name: 'Shintomicho', nameJp: '新富町', km: 22.4, lat: 35.6708, lng: 139.7733 },
    tsukishima: { id: 'tsukishima', name: 'Tsukishima', nameJp: '月島', km: 23.7, lat: 35.6639, lng: 139.7828 },
    toyosu: { id: 'toyosu', name: 'Toyosu', nameJp: '豊洲', km: 25.1, lat: 35.6550, lng: 139.7961 },
    tatsumi: { id: 'tatsumi', name: 'Tatsumi', nameJp: '辰巳', km: 26.8, lat: 35.6458, lng: 139.8111 },
    shin_kiba: { id: 'shin_kiba', name: 'Shin-kiba', nameJp: '新木場', km: 28.3, lat: 35.6458, lng: 139.8264 },

    // Fukutoshin Line
    zoshigaya: { id: 'zoshigaya', name: 'Zoshigaya', nameJp: '雑司が谷', km: 13.3, lat: 35.7214, lng: 139.7136 },
    nishi_waseda: { id: 'nishi_waseda', name: 'Nishi-waseda', nameJp: '西早稲田', km: 14.8, lat: 35.7075, lng: 139.7089 },
    higashi_shinjuku: { id: 'higashi_shinjuku', name: 'Higashi-shinjuku', nameJp: '東新宿', km: 15.7, lat: 35.6978, lng: 139.7078 },
    shinjuku_sanchome: { id: 'shinjuku_sanchome', name: 'Shinjuku-sanchome', nameJp: '新宿三丁目', km: 16.8, lat: 35.6909, lng: 139.7047 },
    kitasando: { id: 'kitasando', name: 'Kitasando', nameJp: '北参道', km: 18.2, lat: 35.6794, lng: 139.7056 },

    // Namboku Line
    shirokanedai: { id: 'shirokanedai', name: 'Shirokanedai', nameJp: '白金台', km: 1.3, lat: 35.6378, lng: 139.7258 },
    shirokane_takanawa: { id: 'shirokane_takanawa', name: 'Shirokane-takanawa', nameJp: '白金高輪', km: 2.3, lat: 35.6428, lng: 139.7342 },
    azabu_juban: { id: 'azabu_juban', name: 'Azabu-juban', nameJp: '麻布十番', km: 3.6, lat: 35.6547, lng: 139.7372 },
    roppongi_itchome: { id: 'roppongi_itchome', name: 'Roppongi-itchome', nameJp: '六本木一丁目', km: 4.8, lat: 35.6658, lng: 139.7397 },
    tameike_sanno: { id: 'tameike_sanno', name: 'Tameike-sanno', nameJp: '溜池山王', km: 5.7, lat: 35.6728, lng: 139.7408, linkedStation: 'kokkai_gijidomae' },
    yotsuya: { id: 'yotsuya', name: 'Yotsuya', nameJp: '四ツ谷', km: 7.9, lat: 35.6860, lng: 139.7300 }, // Reuse but override km
    korakuen: { id: 'korakuen', name: 'Korakuen', nameJp: '後楽園', km: 11.4, lat: 35.7077, lng: 139.7513 },
    todaimae: { id: 'todaimae', name: 'Todaimae', nameJp: '東大前', km: 12.7, lat: 35.7175, lng: 139.7583 },
    hon_komagome: { id: 'hon_komagome', name: 'Hon-komagome', nameJp: '本駒込', km: 13.6, lat: 35.7244, lng: 139.7539 },
    nishigahara: { id: 'nishigahara', name: 'Nishigahara', nameJp: '西ヶ原', km: 16.4, lat: 35.7417, lng: 139.7461 },
    oji: { id: 'oji', name: 'Oji', nameJp: '王子', km: 17.4, lat: 35.7525, lng: 139.7381 },
    oji_kamiya: { id: 'oji_kamiya', name: 'Oji-kamiya', nameJp: '王子神谷', km: 18.6, lat: 35.7619, lng: 139.7344 },
    shimo: { id: 'shimo', name: 'Shimo', nameJp: '志茂', km: 20.2, lat: 35.7761, lng: 139.7317 },
    akabane_iwabuchi: { id: 'akabane_iwabuchi', name: 'Akabane-iwabuchi', nameJp: '赤羽岩淵', km: 21.3, lat: 35.7833, lng: 139.7214 },

    // Osaka Metro Midosuji Line
    esaka: { id: 'esaka', name: 'Esaka', nameJp: '江坂', km: 0.0, lat: 34.7590, lng: 135.4960 },
    shin_osaka: {
        id: 'shin_osaka', name: 'Shin-Osaka', nameJp: '新大阪', km: 2.9, lat: 34.7335, lng: 135.5003,
        transfer: ['sanyo_shinkansen', 'thunderbird']
    },
    nishinakajima_minamigata: { id: 'nishinakajima_minamigata', name: 'Nishinakajima-Minamigata', nameJp: '西中島南方', km: 3.6, lat: 34.7250, lng: 135.4990 },
    nakatsu: { id: 'nakatsu', name: 'Nakatsu', nameJp: '中津', km: 5.4, lat: 34.7100, lng: 135.4950 },
    umeda_m: {
        id: 'umeda_m', name: 'Umeda', nameJp: '梅田', km: 6.4, lat: 34.7025, lng: 135.4960,
        linkedStation: 'osaka',
        transfer: ['osaka', 'osaka_loop_line', 'tokaido_main_line', 'osaka_umeda', 'hankyu_kyoto_line', 'thunderbird']
    },
    yodoyabashi: {
        id: 'yodoyabashi', name: 'Yodoyabashi', nameJp: '淀屋橋', km: 7.7, lat: 34.6930, lng: 135.5010,
        transfer: ['keihan_main_line']
    },
    honmachi: { id: 'honmachi', name: 'Honmachi', nameJp: '本町', km: 8.6, lat: 34.6820, lng: 135.4990 },
    shinsaibashi: { id: 'shinsaibashi', name: 'Shinsaibashi', nameJp: '心斎橋', km: 9.6, lat: 34.6720, lng: 135.5000 },
    namba: {
        id: 'namba', name: 'Namba', nameJp: 'なんば', km: 10.5, lat: 34.6660, lng: 135.5000,
        transfer: ['kintetsu_namba'] // Future proofing
    },
    daikokucho: { id: 'daikokucho', name: 'Daikokucho', nameJp: '大国町', km: 11.7, lat: 34.6550, lng: 135.4990 },
    dobutsuen_mae: { id: 'dobutsuen_mae', name: 'Dobutsuen-mae', nameJp: '動物園前', km: 12.9, lat: 34.6480, lng: 135.5040 },
    tennoji_m: {
        id: 'tennoji_m', name: 'Tennoji', nameJp: '天王寺', km: 13.9, lat: 34.6460, lng: 135.5140,
        linkedStation: 'tennoji',
        transfer: ['tennoji', 'osaka_loop_line', 'hanwa_line', 'kintetsu_minami_osaka_line']
    },
    showacho_m: { id: 'showacho_m', name: 'Showacho', nameJp: '昭和町', km: 15.7, lat: 34.6340, lng: 135.5170 },
    nishitanabe: { id: 'nishitanabe', name: 'Nishitanabe', nameJp: '西田辺', km: 17.0, lat: 34.6220, lng: 135.5160 },
    nagai: { id: 'nagai', name: 'Nagai', nameJp: '長居', km: 18.3, lat: 34.6110, lng: 135.5140 },
    abiko: { id: 'abiko', name: 'Abiko', nameJp: 'あびこ', km: 19.5, lat: 34.6010, lng: 135.5130 },
    kitahanada: { id: 'kitahanada', name: 'Kitahanada', nameJp: '北花田', km: 21.4, lat: 34.5820, lng: 135.5160 },
    shinkanaoka: { id: 'shinkanaoka', name: 'Shinkanaoka', nameJp: '新金岡', km: 23.0, lat: 34.5700, lng: 135.5190 },
    nakamozu: { id: 'nakamozu', name: 'Nakamozu', nameJp: 'なかもず', km: 24.5, lat: 34.5570, lng: 135.5060 },
};

export const METRO_ROUTES = [
    {
        id: 'hibiya_line',
        company: '東京メトロ',
        range: '中目黒 ⇄ 北千住',
        name: 'Hibiya Line',
        nameJp: '日比谷線',
        stations: [
            'nakameguro', 'ebisu', 'hiroo', 'roppongi', 'kamiyacho', 'toranomon_hills',
            'kasumigaseki', 'hibiya', 'ginza', 'higashi_ginza', 'tsukiji', 'hatchobori',
            'kayabacho', 'ningyocho', 'kodemmacho', 'akihabara', 'naka_okachimachi',
            'ueno', 'iriya', 'minowa', 'minami_senju', 'kita_senju'
        ],
        description: 'Tokyo Metro Hibiya Line',
        waypoints: {}
    },
    {
        id: 'metro_tozai_line',
        company: '東京メトロ',
        range: '中野 ⇄ 西船橋',
        name: 'Tozai Line',
        nameJp: '東西線 (メトロ)',
        stations: [
            'nakano', 'ochiai', 'takadanobaba', 'waseda', 'kagurazaka', 'iidabashi', 'kudanshita', 'takebashi',
            'otemachi', 'nihombashi', 'kayabacho', 'monzen_nakacho', 'kiba', 'toyocho', 'minami_sunamachi',
            'nishi_kasai', 'kasai', 'urayasu', 'minami_gyotoku', 'gyotoku', 'myoden', 'baraki_nakayama', 'nishi_funabashi'
        ],
        description: 'Tokyo Metro Tozai Line',
        waypoints: {}
    },
    {
        id: 'hanzomon_line',
        company: '東京メトロ',
        range: '渋谷 ⇄ 押上',
        name: 'Hanzomon Line',
        nameJp: '半蔵門線',
        stations: [
            'shibuya', 'omotesando', 'aoyama_itchome', 'nagatacho', 'hanzomon', 'kudanshita', 'jimbocho',
            'otemachi', 'mitsukoshimae', 'suitengumae', 'kiyosumi_shirakawa', 'sumiyoshi_h', 'kinshicho', 'oshiage'
        ],
        description: 'Tokyo Metro Hanzomon Line',
        waypoints: {}
    },
    {
        id: 'chiyoda_line',
        company: '東京メトロ',
        range: '代々木上原 ⇄ 北綾瀬',
        name: 'Chiyoda Line',
        nameJp: '千代田線',
        stations: [
            'yoyogi_uehara', 'yoyogi_koen', 'meiji_jingumae', 'omotesando', 'nogizaka', 'akasaka',
            'kokkai_gijidomae', 'kasumigaseki', 'hibiya', 'nijubashimae', 'otemachi', 'shin_ochanomizu',
            'yushima', 'nezu', 'sendagi', 'nishi_nippori', 'machiya', 'kita_senju', 'ayase', 'kita_ayase'
        ],
        description: 'Tokyo Metro Chiyoda Line',
        waypoints: {}
    },
    {
        id: 'yurakucho_line',
        company: '東京メトロ',
        range: '和光市 ⇄ 新木場',
        name: 'Yurakucho Line',
        nameJp: '有楽町線',
        stations: [
            'wakoshi', 'chikatetsu_narimasu', 'chikatetsu_akatsuka', 'heiwadai', 'hikawadai',
            'kotake_mukaihara', 'senkawa', 'kanamecho', 'ikebukuro', 'higashi_ikebukuro',
            'gokokuji', 'edogawabashi', 'iidabashi', 'ichigaya', 'kojimachi', 'nagatacho',
            'sakuradamon', 'yurakucho', 'ginza_itchome', 'shintomicho', 'tsukishima',
            'toyosu', 'tatsumi', 'shin_kiba'
        ],
        description: 'Tokyo Metro Yurakucho Line',
        waypoints: {}
    },
    {
        id: 'fukutoshin_line',
        company: '東京メトロ',
        range: '和光市 ⇄ 渋谷',
        name: 'Fukutoshin Line',
        nameJp: '副都心線',
        stations: [
            'wakoshi', 'chikatetsu_narimasu', 'chikatetsu_akatsuka', 'heiwadai', 'hikawadai',
            'kotake_mukaihara', 'senkawa', 'kanamecho', 'ikebukuro', 'zoshigaya', 'nishi_waseda',
            'higashi_shinjuku', 'shinjuku_sanchome', 'kitasando', 'meiji_jingumae', 'shibuya'
        ],
        description: 'Tokyo Metro Fukutoshin Line',
        waypoints: {}
    },
    {
        id: 'namboku_line',
        company: '東京メトロ',
        range: '目黒 ⇄ 赤羽岩淵',
        name: 'Namboku Line',
        nameJp: '南北線',
        stations: [
            'meguro', 'shirokanedai', 'shirokane_takanawa', 'azabu_juban', 'roppongi_itchome',
            'tameike_sanno', 'nagatacho', 'yotsuya', 'ichigaya', 'iidabashi', 'korakuen',
            'todaimae', 'hon_komagome', 'komagome', 'nishigahara', 'oji',
            'oji_kamiya', 'shimo', 'akabane_iwabuchi'
        ],
        description: 'Tokyo Metro Namboku Line',
        waypoints: {}
    },
    {
        id: 'midosuji_line',
        company: 'Osaka Metro',
        range: '江坂 ⇄ なかもず',
        name: 'Midosuji Line',
        nameJp: '御堂筋線',
        stations: [
            'esaka', 'shin_osaka', 'nishinakajima_minamigata', 'nakatsu', 'umeda_m',
            'yodoyabashi', 'honmachi', 'shinsaibashi', 'namba', 'daikokucho',
            'dobutsuen_mae', 'tennoji_m', 'showacho_m', 'nishitanabe', 'nagai',
            'abiko', 'kitahanada', 'shinkanaoka', 'nakamozu'
        ],
        description: 'Osaka Metro Midosuji Line',
        waypoints: {}
    }
];

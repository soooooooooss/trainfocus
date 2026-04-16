
export const NAGOYA_STATIONS = {
    // Higashiyama Line
    takabata: { id: 'takabata', name: 'Takabata', nameJp: '高畑', km: 0.0, lat: 35.1390, lng: 136.8550 },
    hatta: { id: 'hatta', name: 'Hatta', nameJp: '八田', km: 0.9, lat: 35.1480, lng: 136.8520, transfer: ['kansai_main_line'] },
    iwatsuka: { id: 'iwatsuka', name: 'Iwatsuka', nameJp: '岩塚', km: 2.0, lat: 35.1570, lng: 136.8550 },
    nakamura_koen: { id: 'nakamura_koen', name: 'Nakamura Koen', nameJp: '中村公園', km: 3.1, lat: 35.1680, lng: 136.8540 },
    nakamura_nikkekki: { id: 'nakamura_nikkekki', name: 'Nakamura Nisseki', nameJp: '中村日赤', km: 3.9, lat: 35.1700, lng: 136.8620 },
    honjin: { id: 'honjin', name: 'Honjin', nameJp: '本陣', km: 4.6, lat: 35.1740, lng: 136.8690 },
    kamejima: { id: 'kamejima', name: 'Kamejima', nameJp: '亀島', km: 5.5, lat: 35.1770, lng: 136.8780 },
    // Nagoya is shared
    fushimi: { id: 'fushimi', name: 'Fushimi', nameJp: '伏見', km: 8.0, lat: 35.1690, lng: 136.8960, transfer: ['tsurumai_line'] },
    sakae: { id: 'sakae', name: 'Sakae', nameJp: '栄', km: 9.0, lat: 35.1690, lng: 136.9080, transfer: ['meijo_line', 'meitetsu_seto_line'] },
    shinsakae_machi: { id: 'shinsakae_machi', name: 'Shinsakae-machi', nameJp: '新栄町', km: 10.1, lat: 35.1690, lng: 136.9190 },
    chikusa: { id: 'chikusa', name: 'Chikusa', nameJp: '千種', km: 11.0, lat: 35.1700, lng: 136.9300, transfer: ['chuo_main_line'] },
    imaike: { id: 'imaike', name: 'Imaike', nameJp: '今池', km: 11.7, lat: 35.1690, lng: 136.9380, transfer: ['sakura_dori_line'] },
    ikeshita: { id: 'ikeshita', name: 'Ikeshita', nameJp: '池下', km: 12.6, lat: 35.1680, lng: 136.9460 },
    kakuozan: { id: 'kakuozan', name: 'Kakuozan', nameJp: '覚王山', km: 13.2, lat: 35.1660, lng: 136.9530 },
    motoyama: { id: 'motoyama', name: 'Motoyama', nameJp: '本山', km: 14.1, lat: 35.1630, lng: 136.9630, transfer: ['meijo_line'] },
    higashiyama_koen: { id: 'higashiyama_koen', name: 'Higashiyama Koen', nameJp: '東山公園', km: 15.1, lat: 35.1600, lng: 136.9730 },
    hoshigaoka: { id: 'hoshigaoka', name: 'Hoshigaoka', nameJp: '星ヶ丘', km: 16.2, lat: 35.1620, lng: 136.9850 },
    issha: { id: 'issha', name: 'Issha', nameJp: '一社', km: 17.5, lat: 35.1680, lng: 136.9960 },
    kamiyashiro: { id: 'kamiyashiro', name: 'Kamiyashiro', nameJp: '上社', km: 18.6, lat: 35.1740, lng: 137.0050 },
    hongo: { id: 'hongo', name: 'Hongo', nameJp: '本郷', km: 19.3, lat: 35.1750, lng: 137.0130 },
    fujigaoka: { id: 'fujigaoka', name: 'Fujigaoka', nameJp: '藤が丘', km: 20.6, lat: 35.1820, lng: 137.0220, transfer: ['linimo'] },

    // Meijo Line (Loop)
    kanayama: { id: 'kanayama', name: 'Kanayama', nameJp: '金山', km: 0.0, lat: 35.1430, lng: 136.9010, transfer: ['meiko_line', 'chuo_main_line', 'meitetsu_nagoya_main_line'] },
    higashi_betsuin: { id: 'higashi_betsuin', name: 'Higashi Betsuin', nameJp: '東別院', km: 0.7, lat: 35.1500, lng: 136.9060 },
    kamimaezu: { id: 'kamimaezu', name: 'Kamimaezu', nameJp: '上前津', km: 1.6, lat: 35.1560, lng: 136.9060, transfer: ['tsurumai_line'] },
    yabacho: { id: 'yabacho', name: 'Yabacho', nameJp: '矢場町', km: 2.3, lat: 35.1630, lng: 136.9080 },
    // Sakae defined in Higashiyama
    hisaya_odori: { id: 'hisaya_odori', name: 'Hisaya-odori', nameJp: '久屋大通', km: 3.4, lat: 35.1740, lng: 136.9080, transfer: ['sakura_dori_line'] },
    nagoyajo: { id: 'nagoyajo', name: 'Nagoyajo', nameJp: '名古屋城', km: 4.3, lat: 35.1840, lng: 136.9080 }, // Renamed from Shiyakusho
    meijo_koen: { id: 'meijo_koen', name: 'Meijo Koen', nameJp: '名城公園', km: 5.4, lat: 35.1910, lng: 136.9060 },
    kurokawa: { id: 'kurokawa', name: 'Kurokawa', nameJp: '黒川', km: 6.4, lat: 35.1960, lng: 136.9110 },
    shiga_hondori: { id: 'shiga_hondori', name: 'Shiga-hondori', nameJp: '志賀本通', km: 7.4, lat: 35.1960, lng: 136.9200 },
    heian_dori: { id: 'heian_dori', name: 'Heian-dori', nameJp: '平安通', km: 8.2, lat: 35.1960, lng: 136.9290, transfer: ['kamiiida_line'] },
    ozone: { id: 'ozone', name: 'Ozone', nameJp: '大曽根', km: 8.9, lat: 35.1910, lng: 136.9360, transfer: ['chuo_main_line', 'meitetsu_seto_line'] },
    nagoya_dome_mae_yada: { id: 'nagoya_dome_mae_yada', name: 'Nagoya Dome-mae Yada', nameJp: 'ナゴヤドーム前矢田', km: 9.7, lat: 35.1880, lng: 136.9430 },
    sunadabashi: { id: 'sunadabashi', name: 'Sunadabashi', nameJp: '砂田橋', km: 10.6, lat: 35.1870, lng: 136.9530 },
    chayagasaka: { id: 'chayagasaka', name: 'Chayagasaka', nameJp: '茶屋ヶ坂', km: 11.5, lat: 35.1850, lng: 136.9630 },
    jiyugaoka: { id: 'jiyugaoka', name: 'Jiyugaoka', nameJp: '自由ヶ丘', km: 12.7, lat: 35.1760, lng: 136.9640 },
    // Motoyama defined in Higashiyama
    nagoya_daigaku: { id: 'nagoya_daigaku', name: 'Nagoya Daigaku', nameJp: '名古屋大学', km: 14.1, lat: 35.1540, lng: 136.9660 },
    yagoto_nisseki: { id: 'yagoto_nisseki', name: 'Yagoto Nisseki', nameJp: '八事日赤', km: 15.2, lat: 35.1460, lng: 136.9660 },
    yagoto: { id: 'yagoto', name: 'Yagoto', nameJp: '八事', km: 16.2, lat: 35.1380, lng: 136.9660, transfer: ['tsurumai_line'] },
    sogo_riha_center: { id: 'sogo_riha_center', name: 'Sogo Rihabiri Center', nameJp: '総合リハビリセンター', km: 17.6, lat: 35.1270, lng: 136.9610 },
    mizuho_undojo_higashi: { id: 'mizuho_undojo_higashi', name: 'Mizuho Undojo Higashi', nameJp: '瑞穂運動場東', km: 18.6, lat: 35.1220, lng: 136.9530 },
    aratama_bashi: { id: 'aratama_bashi', name: 'Aratama-bashi', nameJp: '新瑞橋', km: 19.8, lat: 35.1180, lng: 136.9370, transfer: ['sakura_dori_line'] },
    myohoin: { id: 'myohoin', name: 'Myohoin', nameJp: '妙音通', km: 20.5, lat: 35.1180, lng: 136.9270 },
    horita: { id: 'horita', name: 'Horita', nameJp: '堀田', km: 21.3, lat: 35.1170, lng: 136.9180 },
    atsuta_jingu_temma_cho: { id: 'atsuta_jingu_temma_cho', name: 'Atsuta Jingu Temma-cho', nameJp: '熱田神宮伝馬町', km: 22.1, lat: 35.1220, lng: 136.9100 }, // Renamed from Temma-cho
    atsuta_jingu_nishi: { id: 'atsuta_jingu_nishi', name: 'Atsuta Jingu Nishi', nameJp: '熱田神宮西', km: 23.0, lat: 35.1280, lng: 136.9040 }, // Renamed from Jingu-Nishi
    nishi_takakura: { id: 'nishi_takakura', name: 'Nishi Takakura', nameJp: '西高蔵', km: 24.1, lat: 35.1360, lng: 136.9010 },

    // Meiko Line
    // Kanayama (Shared)
    hibino: { id: 'hibino', name: 'Hibino', nameJp: '日比野', km: 1.5, lat: 35.1320, lng: 136.8920 },
    rokuban_cho: { id: 'rokuban_cho', name: 'Rokuban-cho', nameJp: '六番町', km: 2.6, lat: 35.1240, lng: 136.8870 },
    tokai_dori: { id: 'tokai_dori', name: 'Tokai-dori', nameJp: '東海通', km: 3.8, lat: 35.1140, lng: 136.8830 },
    minato_kuyakusho: { id: 'minato_kuyakusho', name: 'Minato Kuyakusho', nameJp: '港区役所', km: 5.1, lat: 35.1030, lng: 136.8840 },
    nagoyako: { id: 'nagoyako', name: 'Nagoyako', nameJp: '名古屋港', km: 6.0, lat: 35.0930, lng: 136.8840 },

    // Tsurumai Line
    kami_otai: { id: 'kami_otai', name: 'Kami-Otai', nameJp: '上小田井', km: 0.0, lat: 35.2230, lng: 136.8770, transfer: ['meitetsu_inuyama_line'] },
    shonai_ryokuchi_koen: { id: 'shonai_ryokuchi_koen', name: 'Shonai Ryokuchi Koen', nameJp: '庄内緑地公園', km: 1.4, lat: 35.2150, lng: 136.8880 },
    shonai_dori: { id: 'shonai_dori', name: 'Shonai-dori', nameJp: '庄内通', km: 2.7, lat: 35.2050, lng: 136.8920 },
    josin: { id: 'josin', name: 'Joshin', nameJp: '浄心', km: 4.1, lat: 35.1930, lng: 136.8930 },
    sengen_cho: { id: 'sengen_cho', name: 'Sengen-cho', nameJp: '浅間町', km: 5.2, lat: 35.1840, lng: 136.8930 },
    marunouchi: { id: 'marunouchi', name: 'Marunouchi', nameJp: '丸の内', km: 6.3, lat: 35.1750, lng: 136.8980, transfer: ['sakura_dori_line'] },
    // Fushimi (Shared)
    osu_kannon: { id: 'osu_kannon', name: 'Osu Kannon', nameJp: '大須観音', km: 7.8, lat: 35.1600, lng: 136.8980 },
    // Kamimaezu (Shared)
    tsurumai: { id: 'tsurumai', name: 'Tsurumai', nameJp: '鶴舞', km: 9.7, lat: 35.1560, lng: 136.9180, transfer: ['chuo_main_line'] },
    arahata: { id: 'arahata', name: 'Arahata', nameJp: '荒畑', km: 11.0, lat: 35.1520, lng: 136.9280 },
    gokiso: { id: 'gokiso', name: 'Gokiso', nameJp: '御器所', km: 11.9, lat: 35.1490, lng: 136.9360, transfer: ['sakura_dori_line'] },
    kawana: { id: 'kawana', name: 'Kawana', nameJp: '川名', km: 13.1, lat: 35.1520, lng: 136.9480 },
    irirnaka: { id: 'irirnaka', name: 'Irinaka', nameJp: 'いりなか', km: 14.1, lat: 35.1440, lng: 136.9550 },
    // Yagoto (Shared)
    shiogamaguchi: { id: 'shiogamaguchi', name: 'Shiogamaguchi', nameJp: '塩釜口', km: 16.4, lat: 35.1360, lng: 136.9780 },
    ueda_subway: { id: 'ueda_subway', name: 'Ueda', nameJp: '植田', km: 17.6, lat: 35.1320, lng: 136.9890 }, // Conflict with Ueda (Shinano), Ueda (Joban)
    hara: { id: 'hara', name: 'Hara', nameJp: '原', km: 18.4, lat: 35.1270, lng: 136.9970 },
    hirabari: { id: 'hirabari', name: 'Hirabari', nameJp: '平針', km: 19.3, lat: 35.1220, lng: 137.0060 },
    akaike: { id: 'akaike', name: 'Akaike', nameJp: '赤池', km: 20.4, lat: 35.1200, lng: 137.0180, transfer: ['meitetsu_toyota_line'] },

    // Sakura-dori Line
    taiko_dori: { id: 'taiko_dori', name: 'Taiko-dori', nameJp: '太閤通', km: 0.0, lat: 35.1700, lng: 136.8740 }, // Renamed from Nakamura Kuyakusho
    // Nagoya (Shared)
    kokusai_center: { id: 'kokusai_center', name: 'Kokusai Center', nameJp: '国際センター', km: 1.6, lat: 35.1720, lng: 136.8900 },
    // Marunouchi (Shared)
    // Hisaya-odori (Shared)
    takaoka: { id: 'takaoka', name: 'Takaoka', nameJp: '高岳', km: 4.1, lat: 35.1740, lng: 136.9160 },
    kurumamichi: { id: 'kurumamichi', name: 'Kurumamichi', nameJp: '車道', km: 5.3, lat: 35.1720, lng: 136.9290 },
    // Imaike (Shared)
    fukiage: { id: 'fukiage', name: 'Fukiage', nameJp: '吹上', km: 7.7, lat: 35.1620, lng: 136.9360 },
    // Gokiso (Shared)
    sakurayama: { id: 'sakurayama', name: 'Sakurayama', nameJp: '桜山', km: 9.5, lat: 35.1430, lng: 136.9360 },
    mizuho_kuyakusho: { id: 'mizuho_kuyakusho', name: 'Mizuho Kuyakusho', nameJp: '瑞穂区役所', km: 10.4, lat: 35.1340, lng: 136.9360 },
    mizuho_undojo_nishi: { id: 'mizuho_undojo_nishi', name: 'Mizuho Undojo Nishi', nameJp: '瑞穂運動場西', km: 11.1, lat: 35.1260, lng: 136.9360 },
    // Aratama-bashi (Shared)
    sakura_hommachi: { id: 'sakura_hommachi', name: 'Sakura-hommachi', nameJp: '桜本町', km: 12.9, lat: 35.1110, lng: 136.9370 },
    tsuru_sato: { id: 'tsuru_sato', name: 'Tsurusato', nameJp: '鶴里', km: 13.8, lat: 35.1090, lng: 136.9450 },
    nonami: { id: 'nonami', name: 'Nonami', nameJp: '野並', km: 14.9, lat: 35.1030, lng: 136.9550 },
    naruko_kita: { id: 'naruko_kita', name: 'Naruko Kita', nameJp: '鳴子北', km: 16.0, lat: 35.1030, lng: 136.9670 },
    aioiyama: { id: 'aioiyama', name: 'Aioiyama', nameJp: '相生山', km: 16.9, lat: 35.1030, lng: 136.9770 },
    kamisawa: { id: 'kamisawa', name: 'Kamisawa', nameJp: '神沢', km: 18.3, lat: 35.0970, lng: 136.9880 },
    tokushige: { id: 'tokushige', name: 'Tokushige', nameJp: '徳重', km: 19.1, lat: 35.0930, lng: 136.9960 },

    // Kamiiida Line (Short segment)
    kamiiida: { id: 'kamiiida', name: 'Kamiiida', nameJp: '上飯田', km: 0.0, lat: 35.2040, lng: 136.9290, transfer: ['meitetsu_komaki_line'] },
    // Heian-dori (Shared)
};

export const NAGOYA_ROUTES = [
    {
        id: 'higashiyama_line',
        company: '名古屋市営地下鉄',
        range: '高畑 ⇄ 藤が丘',
        name: 'Higashiyama Line',
        nameJp: '東山線',
        stations: [
            'takabata', 'hatta', 'iwatsuka', 'nakamura_koen', 'nakamura_nikkekki',
            'honjin', 'kamejima', 'nagoya', 'fushimi', 'sakae', 'shinsakae_machi',
            'chikusa', 'imaike', 'ikeshita', 'kakuozan', 'motoyama',
            'higashiyama_koen', 'hoshigaoka', 'issha', 'kamiyashiro', 'hongo', 'fujigaoka'
        ],
        description: 'Nagoya Subway Higashiyama Line',
        waypoints: {}
    },
    {
        id: 'meijo_line',
        company: '名古屋市営地下鉄',
        range: '環状線',
        name: 'Meijo Line',
        nameJp: '名城線',
        stations: [
            'kanayama', 'higashi_betsuin', 'kamimaezu', 'yabacho', 'sakae',
            'hisaya_odori', 'nagoyajo', 'meijo_koen', 'kurokawa', 'shiga_hondori', 'heian_dori',
            'ozone', 'nagoya_dome_mae_yada', 'sunadabashi', 'chayagasaka', 'jiyugaoka', 'motoyama',
            'nagoya_daigaku', 'yagoto_nisseki', 'yagoto', 'sogo_riha_center', 'mizuho_undojo_higashi',
            'aratama_bashi', 'myohoin', 'horita', 'atsuta_jingu_temma_cho', 'atsuta_jingu_nishi',
            'nishi_takakura'
        ],
        description: 'Nagoya Subway Meijo Line Loop',
        waypoints: {}
    },
    {
        id: 'meiko_line',
        company: '名古屋市営地下鉄',
        range: '金山 ⇄ 名古屋港',
        name: 'Meiko Line',
        nameJp: '名港線',
        stations: [
            'kanayama', 'hibino', 'rokuban_cho', 'tokai_dori', 'minato_kuyakusho', 'nagoyako'
        ],
        description: 'Nagoya Subway Meiko Line',
        waypoints: {}
    },
    {
        id: 'tsurumai_line',
        company: '名古屋市営地下鉄',
        range: '上小田井 ⇄ 赤池',
        name: 'Tsurumai Line',
        nameJp: '鶴舞線',
        stations: [
            'kami_otai', 'shonai_ryokuchi_koen', 'shonai_dori', 'josin', 'sengen_cho',
            'marunouchi', 'fushimi', 'osu_kannon', 'kamimaezu', 'tsurumai',
            'arahata', 'gokiso', 'kawana', 'irirnaka', 'yagoto',
            'shiogamaguchi', 'ueda_subway', 'hara', 'hirabari', 'akaike'
        ],
        description: 'Nagoya Subway Tsurumai Line',
        waypoints: {}
    },
    {
        id: 'sakura_dori_line',
        company: '名古屋市営地下鉄',
        range: '太閤通 ⇄ 徳重',
        name: 'Sakura-dori Line',
        nameJp: '桜通線',
        stations: [
            'taiko_dori', 'nagoya', 'kokusai_center', 'marunouchi', 'hisaya_odori',
            'takaoka', 'kurumamichi', 'imaike', 'fukiage', 'gokiso', 'sakurayama',
            'mizuho_kuyakusho', 'mizuho_undojo_nishi', 'aratama_bashi',
            'sakura_hommachi', 'tsuru_sato', 'nonami', 'naruko_kita', 'aioiyama',
            'kamisawa', 'tokushige'
        ],
        description: 'Nagoya Subway Sakura-dori Line',
        waypoints: {}
    },
    {
        id: 'kamiiida_line',
        company: '名古屋市営地下鉄',
        range: '上飯田 ⇄ 平安通',
        name: 'Kamiiida Line',
        nameJp: '上飯田線',
        stations: ['kamiiida', 'heian_dori'],
        description: 'Nagoya Subway Kamiiida Line',
        waypoints: {}
    }
];

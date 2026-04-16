
export const KYOTO_METRO_STATIONS = {
    // Karasuma Line (Kokusaikaikan - Takeda)
    kokusaikaikan: { id: 'kokusaikaikan', name: 'Kokusaikaikan', nameJp: '国際会館', km: 0.0, lat: 35.0630, lng: 135.7860 },
    matsugasaki: { id: 'matsugasaki', name: 'Matsugasaki', nameJp: '松ヶ崎', km: 1.6, lat: 35.0510, lng: 135.7760 },
    kitayama: { id: 'kitayama', name: 'Kitayama', nameJp: '北山', km: 2.6, lat: 35.0510, lng: 135.7660 },
    kitaoji: { id: 'kitaoji', name: 'Kitaoji', nameJp: '北大路', km: 3.8, lat: 35.0440, lng: 135.7580 },
    kuramaguchi: { id: 'kuramaguchi', name: 'Kuramaguchi', nameJp: '鞍馬口', km: 4.6, lat: 35.0370, lng: 135.7580 },
    imadegawa: { id: 'imadegawa', name: 'Imadegawa', nameJp: '今出川', km: 5.4, lat: 35.0300, lng: 135.7590 },
    marutamachi: { id: 'marutamachi', name: 'Marutamachi', nameJp: '丸太町', km: 6.9, lat: 35.0160, lng: 135.7590 },
    karasuma_oike: { id: 'karasuma_oike', name: 'Karasuma Oike', nameJp: '烏丸御池', km: 7.6, lat: 35.0105, lng: 135.7600, transfer: ['tozai_line_kyoto'] },
    shijo: { id: 'shijo', name: 'Shijo', nameJp: '四条', km: 8.5, lat: 35.0035, lng: 135.7600, transfer: ['hankyu_kyoto_line'] }, // Linked to Karasuma (Hankyu)
    gojo_subway: { id: 'gojo_subway', name: 'Gojo', nameJp: '五条', km: 9.3, lat: 34.9960, lng: 135.7600 },
    kyoto: { id: 'kyoto', name: 'Kyoto', nameJp: '京都', km: 10.3, lat: 34.9858, lng: 135.7588, transfer: ['tokaido_shinkansen', 'tokaido_main_line', 'kintetsu_kyoto_line'] }, // Reuse main ID
    kujo_subway: { id: 'kujo_subway', name: 'Kujo', nameJp: '九条', km: 11.1, lat: 34.9790, lng: 135.7600 },
    jujo_subway: { id: 'jujo_subway', name: 'Jujo', nameJp: '十条', km: 11.8, lat: 34.9720, lng: 135.7600 }, // Distinct from Kintetsu Jujo
    kuinabashi: { id: 'kuinabashi', name: 'Kuinabashi', nameJp: 'くいな橋', km: 13.0, lat: 34.9620, lng: 135.7600 },
    takeda: { id: 'takeda', name: 'Takeda', nameJp: '竹田', km: 13.7, lat: 34.9560, lng: 135.7560, transfer: ['kintetsu_kyoto_line'] },

    // Tozai Line (Uzumasa Tenjingawa - Rokujizo)
    uzumasa_tenjingawa: { id: 'uzumasa_tenjingawa', name: 'Uzumasa Tenjingawa', nameJp: '太秦天神川', km: 0.0, lat: 35.0100, lng: 135.7170 },
    nishi_oji_oike: { id: 'nishi_oji_oike', name: 'Nishi Oji Oike', nameJp: '西大路御池', km: 0.8, lat: 35.0090, lng: 135.7250 },
    nijo: { id: 'nijo', name: 'Nijo', nameJp: '二条', km: 1.9, lat: 35.0110, lng: 135.7410, transfer: ['sanin_main_line'] }, // San-in Main Line (Sagano Line)
    nijo_jo_mae: { id: 'nijo_jo_mae', name: 'Nijo-jo-mae', nameJp: '二条城前', km: 2.5, lat: 35.0120, lng: 135.7480 },
    // Karasuma Oike (Shared)
    kyoto_shiyakusho_mae: { id: 'kyoto_shiyakusho_mae', name: 'Kyoto Shiyakusho-mae', nameJp: '京都市役所前', km: 3.9, lat: 35.0110, lng: 135.7690 },
    sanjo_keihan: { id: 'sanjo_keihan', name: 'Sanjo Keihan', nameJp: '三条京阪', km: 4.5, lat: 35.0090, lng: 135.7730, transfer: ['keihan_main_line'] }, // Linked to Sanjo (Keihan)
    higashiyama: { id: 'higashiyama', name: 'Higashiyama', nameJp: '東山', km: 5.5, lat: 35.0090, lng: 135.7820 },
    keage: { id: 'keage', name: 'Keage', nameJp: '蹴上', km: 6.5, lat: 35.0090, lng: 135.7900 },
    misasagi: { id: 'misasagi', name: 'Misasagi', nameJp: '御陵', km: 8.6, lat: 34.9980, lng: 135.8080 }, // Junction for Keihan Keishin but focusing on Subway
    yamashina: { id: 'yamashina', name: 'Yamashina', nameJp: '山科', km: 10.1, lat: 34.9920, lng: 135.8170, transfer: ['tokaido_main_line', 'kosei_line'] },
    higashino: { id: 'higashino', name: 'Higashino', nameJp: '東野', km: 11.3, lat: 34.9820, lng: 135.8190 },
    nagitsuji: { id: 'nagitsuji', name: 'Nagitsuji', nameJp: '椥辻', km: 12.4, lat: 34.9720, lng: 135.8190 },
    ono_kyoto: { id: 'ono_kyoto', name: 'Ono', nameJp: '小野', km: 13.9, lat: 34.9580, lng: 135.8170 }, // Avoid Ono (Joban)
    daigo: { id: 'daigo', name: 'Daigo', nameJp: '醍醐', km: 15.1, lat: 34.9480, lng: 135.8140 },
    ishida: { id: 'ishida', name: 'Ishida', nameJp: '石田', km: 16.3, lat: 34.9380, lng: 135.8080 },
    rokujizo: { id: 'rokujizo', name: 'Rokujizo', nameJp: '六地蔵', km: 17.5, lat: 34.9320, lng: 135.7950, transfer: ['nara_line'] }
};

export const KYOTO_METRO_ROUTES = [
    {
        id: 'karasuma_line',
        company: '京都市営地下鉄',
        range: '国際会館 ⇄ 竹田',
        name: 'Karasuma Line',
        nameJp: '烏丸線',
        stations: [
            'kokusaikaikan', 'matsugasaki', 'kitayama', 'kitaoji', 'kuramaguchi',
            'imadegawa', 'marutamachi', 'karasuma_oike', 'shijo', 'gojo_subway',
            'kyoto', 'kujo_subway', 'jujo_subway', 'kuinabashi', 'takeda'
        ],
        description: 'Kyoto Municipal Subway Karasuma Line',
        waypoints: {}
    },
    {
        id: 'tozai_line_kyoto',
        company: '京都市営地下鉄',
        range: '太秦天神川 ⇄ 六地蔵',
        name: 'Tozai Line',
        nameJp: '東西線',
        stations: [
            'uzumasa_tenjingawa', 'nishi_oji_oike', 'nijo', 'nijo_jo_mae', 'karasuma_oike',
            'kyoto_shiyakusho_mae', 'sanjo_keihan', 'higashiyama', 'keage', 'misasagi',
            'yamashina', 'higashino', 'nagitsuji', 'ono_kyoto', 'daigo', 'ishida', 'rokujizo'
        ],
        description: 'Kyoto Municipal Subway Tozai Line',
        waypoints: {}
    }
];

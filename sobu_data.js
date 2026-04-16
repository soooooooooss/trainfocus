
// Sobu Line (Rapid) Stations (Tokyo - Chiba)
const SOBU_STATIONS = {
    // Tokyo (Reuse)
    shin_nihombashi: { id: 'shin_nihombashi', name: 'Shin-Nihombashi', nameJp: '新日本橋', km: 1.2, lat: 35.6870, lng: 139.7730 },
    bakurocho: { id: 'bakurocho', name: 'Bakurocho', nameJp: '馬喰町', km: 2.3, lat: 35.6930, lng: 139.7820 },
    // Kinshicho (Reuse)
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
};

// Merge Sobu Stations
Object.assign(STATIONS, SOBU_STATIONS);

ROUTES.push({
    id: 'sobu_rapid_line',
    company: 'JR東日本',
    range: '東京 ⇄ 千葉',
    name: 'Sobu Line (Rapid)',
    nameJp: '総武線 (快速)',
    stations: [
        'tokyo', 'shin_nihombashi', 'bakurocho', 'kinshicho', 'shin_koiwa', 'ichikawa',
        'funabashi', 'tsudanuma', 'inage', 'chiba'
    ],
    description: 'Sobu Line (Rapid) Tokyo to Chiba',
    waypoints: {}
});

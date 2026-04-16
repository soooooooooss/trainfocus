
export const KYUSHU_STATIONS = {
    // Relay Kamome (Hakata - Takeo-Onsen)
    // Hakata (Shared - Shinkansen)
    futsuchikaichi: { id: 'futsuchikaichi', name: 'Futsukaichi', nameJp: '二日市', km: 15.2, lat: 33.5010, lng: 130.5210 },
    tosu: { id: 'tosu', name: 'Tosu', nameJp: '鳥栖', km: 28.6, lat: 33.3730, lng: 130.5180, transfer: ['kyushu_shinkansen'] }, // Shin-Tosu is shinkansen. Tosu is main line.
    saga: { id: 'saga', name: 'Saga', nameJp: '佐賀', km: 53.6, lat: 33.2640, lng: 130.2970 },
    kohoku: { id: 'kohoku', name: 'Kohoku', nameJp: '江北', km: 68.6, lat: 33.2180, lng: 130.1600 },
    takeo_onsen: { id: 'takeo_onsen', name: 'Takeo-Onsen', nameJp: '武雄温泉', km: 82.3, lat: 33.1960, lng: 130.0210, transfer: ['nishi_kyushu_shinkansen'] } // Connection to Nishi-Kyushu Shinkansen
};

export const KYUSHU_ROUTES = [
    {
        id: 'relay_kamome',
        company: 'JR九州',
        range: '博多 ⇄ 武雄温泉',
        name: 'Relay Kamome',
        nameJp: 'リレーかもめ',
        stations: [
            'hakata', 'futsuchikaichi', 'tosu', 'saga', 'kohoku', 'takeo_onsen'
        ],
        description: 'Relay Kamome (Connects to Nishi-Kyushu Shinkansen)',
        waypoints: {}
    }
];

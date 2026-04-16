
// Kintetsu Kyoto Line (Kyoto - Yamato-Saidaiji) & Nara Line (Yamato-Saidaiji - Kintetsu-Nara)
// Connected directly for this route implementation.
// Colors: Maroon

export const KINTETSU_STATIONS = {
    // Kyoto (Shared with JR, but separate platforms usually. We reuse 'kyoto' ID if possible or map it)
    // Note: trainData.js 'kyoto' is JR. Kintetsu is close but let's see if we can reuse or need 'kintetsu_kyoto'.
    // For simplicity in this game, we often reuse the main station ID if it's a major terminal.
    // However, Kintetsu Kyoto is specific. Let's use 'kintetsu_kyoto' to differentiate or just reuse 'kyoto' and add logic.
    // Given the game structure where 'kyoto' is the hub, we should probably link it to 'kyoto'.
    // BUT the standard is to have unique IDs per station object usually unless merged.
    // Let's reuse 'kyoto' for the starting point to allow transfers.
    // Transfer Links (Merged into main station data)
    kyoto: { id: 'kyoto', transfer: ['kintetsu_kyoto'] }, // Link JR Kyoto -> Kintetsu Kyoto
    takeda: { id: 'takeda', transfer: ['takeda_kintetsu'] }, // Link Subway Takeda -> Kintetsu Takeda

    kintetsu_kyoto: { id: 'kintetsu_kyoto', name: 'Kyoto', nameJp: '京都', km: 0.0, lat: 34.9850, lng: 135.7588, transfer: ['tokaido_shinkansen', 'tokaido_main_line', 'karasuma_line'], linkedStation: 'kyoto' },
    toji: { id: 'toji', name: 'Toji', nameJp: '東寺', km: 0.9, lat: 34.9810, lng: 135.7520 },
    jujo_kintetsu: { id: 'jujo_kintetsu', name: 'Jujo', nameJp: '十条', km: 1.5, lat: 34.9750, lng: 135.7510 },
    kamitobaguchi: { id: 'kamitobaguchi', name: 'Kamitobaguchi', nameJp: '上鳥羽口', km: 2.5, lat: 34.9650, lng: 135.7510 },
    takeda_kintetsu: { id: 'takeda_kintetsu', name: 'Takeda', nameJp: '竹田', km: 3.6, lat: 34.9560, lng: 135.7560, transfer: ['karasuma_line'], linkedStation: 'takeda' }, // Linked to Subway
    kintetsu_fushimi: { id: 'kintetsu_fushimi', name: 'Fushimi', nameJp: '伏見', km: 4.9, lat: 34.9450, lng: 135.7600 },
    kintetsu_tambabashi: { id: 'kintetsu_tambabashi', name: 'Kintetsu-Tambabashi', nameJp: '近鉄丹波橋', km: 6.0, lat: 34.9380, lng: 135.7660, transfer: ['keihan_main_line', 'tambabashi'], linkedStation: 'tambabashi' },
    momoyamagoryomae: { id: 'momoyamagoryomae', name: 'Momoyamagoryomae', nameJp: '桃山御陵前', km: 6.5, lat: 34.9330, lng: 135.7640, transfer: ['fushimi_momoyama'] },
    mukaijima: { id: 'mukaijima', name: 'Mukaijima', nameJp: '向島', km: 8.6, lat: 34.9180, lng: 135.7660 },
    ogura: { id: 'ogura', name: 'Ogura', nameJp: '小倉', km: 11.4, lat: 34.8940, lng: 135.7760 },
    iseda: { id: 'iseda', name: 'Iseda', nameJp: '伊勢田', km: 12.7, lat: 34.8830, lng: 135.7740 },
    okubo_kyoto: { id: 'okubo_kyoto', name: 'Okubo', nameJp: '大久保', km: 13.6, lat: 34.8750, lng: 135.7730 },
    kutsukawa: { id: 'kutsukawa', name: 'Kutsukawa', nameJp: '久津川', km: 14.6, lat: 34.8660, lng: 135.7720 },
    terada: { id: 'terada', name: 'Terada', nameJp: '寺田', km: 15.9, lat: 34.8540, lng: 135.7710 },
    tonosho: { id: 'tonosho', name: 'Tonosho', nameJp: '富野荘', km: 17.4, lat: 34.8410, lng: 135.7740 },
    shintanabe: { id: 'shintanabe', name: 'Shin-Tanabe', nameJp: '新田辺', km: 19.6, lat: 34.8210, lng: 135.7740 },
    kodo: { id: 'kodo', name: 'Kodo', nameJp: '興戸', km: 21.1, lat: 34.8080, lng: 135.7750 },
    miyamaki: { id: 'miyamaki', name: 'Miyamaki', nameJp: '三山木', km: 22.4, lat: 34.7970, lng: 135.7800 },
    kintetsu_miyazu: { id: 'kintetsu_miyazu', name: 'Kintetsu-Miyazu', nameJp: '近鉄宮津', km: 23.1, lat: 34.7910, lng: 135.7830 },
    komada: { id: 'komada', name: 'Komada', nameJp: '狛田', km: 24.4, lat: 34.7800, lng: 135.7880 },
    shin_hosono: { id: 'shin_hosono', name: 'Shin-Hosono', nameJp: '新祝園', km: 26.7, lat: 34.7600, lng: 135.7940 },
    kizugawadai: { id: 'kizugawadai', name: 'Kizugawadai', nameJp: '木津川台', km: 28.2, lat: 34.7470, lng: 135.7950 },
    yamadagawa: { id: 'yamadagawa', name: 'Yamadagawa', nameJp: '山田川', km: 29.2, lat: 34.7380, lng: 135.7880 },
    takanohara: { id: 'takanohara', name: 'Takanohara', nameJp: '高の原', km: 30.8, lat: 34.7240, lng: 135.7900 },
    heijo: { id: 'heijo', name: 'Heijo', nameJp: '平城', km: 33.5, lat: 34.7000, lng: 135.7860 },
    yamato_saidaiji: { id: 'yamato_saidaiji', name: 'Yamato-Saidaiji', nameJp: '大和西大寺', km: 34.6, lat: 34.6940, lng: 135.7830, transfer: ['kintetsu_nara_line'] },

    // Kintetsu Nara Line Section (Saidaiji - Nara)
    shin_omiya: { id: 'shin_omiya', name: 'Shin-Omiya', nameJp: '新大宮', km: 37.3, lat: 34.6850, lng: 135.8110 },
    kintetsu_nara: {
        id: 'kintetsu_nara', name: 'Kintetsu-Nara', nameJp: '近鉄奈良', km: 39.0, lat: 34.6840, lng: 135.8270,
        shop: [
            { id: 'kakinoha_sushi', name: '柿の葉寿司', price: 1100, type: 'food' },
            { id: 'narazuke', name: '奈良漬', price: 800, type: 'souvenir' },
            { id: 'daibutsu_pudding', name: '大仏プリン', price: 400, type: 'food' }
        ]
    },
    // Kintetsu Namba/Nara Line (Osaka-Namba - Yamato-Saidaiji)
    kintetsu_namba: { id: 'kintetsu_namba', name: 'Osaka-Namba', nameJp: '大阪難波', km: 0.0, lat: 34.6660, lng: 135.4960, transfer: ['namba', 'nankai_namba', 'jr_namba', 'hanshin_namba_line'], linkedStation: 'namba' },
    kintetsu_nippombashi: { id: 'kintetsu_nippombashi', name: 'Kintetsu-Nippombashi', nameJp: '近鉄日本橋', km: 0.8, lat: 34.6670, lng: 135.5060, transfer: ['nippombashi'] },
    osaka_uehommachi: { id: 'osaka_uehommachi', name: 'Osaka-Uehommachi', nameJp: '大阪上本町', km: 2.0, lat: 34.6650, lng: 135.5190, transfer: ['tanimachi_kyuchome'] },
    tsuruhashi: { id: 'tsuruhashi', name: 'Tsuruhashi', nameJp: '鶴橋', km: 3.1, lat: 34.6650, lng: 135.5300, transfer: ['osaka_loop_line'] },
    imazato_kintetsu: { id: 'imazato_kintetsu', name: 'Imazato', nameJp: '今里', km: 4.8, lat: 34.6630, lng: 135.5480 },
    fuse: { id: 'fuse', name: 'Fuse', nameJp: '布施', km: 6.1, lat: 34.6630, lng: 135.5630, transfer: ['kintetsu_osaka_line'] },
    kawachi_eiwa: { id: 'kawachi_eiwa', name: 'Kawachi-Eiwa', nameJp: '河内永和', km: 6.9, lat: 34.6630, lng: 135.5720, transfer: ['jr_kawachi_eiwa'] },
    kawachi_kosaka: { id: 'kawachi_kosaka', name: 'Kawachi-Kosaka', nameJp: '河内小阪', km: 7.7, lat: 34.6630, lng: 135.5800 },
    yaunosato: { id: 'yaunosato', name: 'Yaunosato', nameJp: '八戸ノ里', km: 8.9, lat: 34.6630, lng: 135.5920 },
    wakaeiwata: { id: 'wakaeiwata', name: 'Wakaeiwata', nameJp: '若江岩田', km: 10.6, lat: 34.6630, lng: 135.6100 },
    kawachi_hanazono: { id: 'kawachi_hanazono', name: 'Kawachi-Hanazono', nameJp: '河内花園', km: 11.5, lat: 34.6640, lng: 135.6200 },
    higashi_hanazono: { id: 'higashi_hanazono', name: 'Higashi-Hanazono', nameJp: '東花園', km: 12.3, lat: 34.6650, lng: 135.6290 },
    hyotan_yama: { id: 'hyotan_yama', name: 'Hyotan-yama', nameJp: '瓢箪山', km: 13.7, lat: 34.6680, lng: 135.6440 },
    hiraoka: { id: 'hiraoka', name: 'Hiraoka', nameJp: '枚岡', km: 15.1, lat: 34.6730, lng: 135.6560 },
    nukata: { id: 'nukata', name: 'Nukata', nameJp: '額田', km: 15.8, lat: 34.6770, lng: 135.6630 },
    ishikiri: { id: 'ishikiri', name: 'Ishikiri', nameJp: '石切', km: 16.9, lat: 34.6830, lng: 135.6720 },
    ikoma: { id: 'ikoma', name: 'Ikoma', nameJp: '生駒', km: 20.3, lat: 34.6930, lng: 135.7000 },
    higashi_ikoma: { id: 'higashi_ikoma', name: 'Higashi-Ikoma', nameJp: '東生駒', km: 21.5, lat: 34.6920, lng: 135.7130 },
    tomio: { id: 'tomio', name: 'Tomio', nameJp: '富雄', km: 23.8, lat: 34.6930, lng: 135.7380 },
    gakuen_mae: { id: 'gakuen_mae', name: 'Gakuen-mae', nameJp: '学園前', km: 25.7, lat: 34.6970, lng: 135.7580 },
    菖蒲池: { id: 'ayameike', name: 'Ayameike', nameJp: '菖蒲池', km: 26.8, lat: 34.6970, lng: 135.7700 }
};

export const KINTETSU_ROUTES = [
    {
        id: 'kintetsu_kyoto_line',
        company: '近畿日本鉄道',
        range: '京都 ⇄ 近鉄奈良',
        name: 'Kintetsu Kyoto Line',
        nameJp: '近鉄京都線',
        stations: [
            'kyoto', 'toji', 'jujo_kintetsu', 'kamitobaguchi', 'takeda_kintetsu', 'kintetsu_fushimi', 'kintetsu_tambabashi',
            'momoyamagoryomae', 'mukaijima', 'ogura', 'iseda', 'okubo_kyoto', 'kutsukawa', 'terada',
            'tonosho', 'shintanabe', 'kodo', 'miyamaki', 'kintetsu_miyazu', 'komada', 'shin_hosono',
            'kizugawadai', 'yamadagawa', 'takanohara', 'heijo', 'yamato_saidaiji', 'shin_omiya',
            'kintetsu_nara'
        ],
        description: 'Kintetsu Kyoto/Nara Line',
        waypoints: {}
    },
    {
        id: 'kintetsu_nara_line',
        company: '近畿日本鉄道',
        range: '大阪難波 ⇄ 近鉄奈良',
        name: 'Kintetsu Nara Line',
        nameJp: '近鉄奈良線',
        stations: [
            'kintetsu_namba', 'kintetsu_nippombashi', 'osaka_uehommachi', 'tsuruhashi', 'imazato_kintetsu', 'fuse',
            'kawachi_eiwa', 'kawachi_kosaka', 'yaunosato', 'wakaeiwata', 'kawachi_hanazono', 'higashi_hanazono',
            'hyotan_yama', 'hiraoka', 'nukata', 'ishikiri', 'ikoma', 'higashi_ikoma', 'tomio', 'gakuen_mae', 'ayameike',
            'yamato_saidaiji', 'shin_omiya', 'kintetsu_nara'
        ],
        description: 'Kintetsu Nara Line (Osaka-Namba - Nara)',
        waypoints: {}
    }
];

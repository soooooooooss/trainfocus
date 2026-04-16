
export const NANKAI_STATIONS = {
    nankai_namba: { id: 'nankai_namba', name: 'Namba', nameJp: '難波', km: 0.0, lat: 34.6640, lng: 135.5030, transfer: ['namba', 'kintetsu_namba', 'jr_namba'] },
    imamiyaebisu: { id: 'imamiyaebisu', name: 'Imamiyaebisu', nameJp: '今宮戎', km: 0.9, lat: 34.6560, lng: 135.5030 },
    shin_imamiya_nankai: { id: 'shin_imamiya', transfer: ['nankai_main_line'] }, // Merge with JR
    tengachaya: { id: 'tengachaya', name: 'Tengachaya', nameJp: '天下茶屋', km: 3.0, lat: 34.6370, lng: 135.5010, transfer: ['sakaisuji_line'] },
    kishinosato_tamade: { id: 'kishinosato_tamade', name: 'Kishinosato-Tamade', nameJp: '岸里玉出', km: 3.9, lat: 34.6290, lng: 135.4940 },
    kohama: { id: 'kohama', name: 'Kohama', nameJp: '粉浜', km: 5.1, lat: 34.6190, lng: 135.4920 },
    sumiyoshi_taisha: { id: 'sumiyoshi_taisha', name: 'Sumiyoshi-Taisha', nameJp: '住吉大社', km: 5.7, lat: 34.6130, lng: 135.4920 },
    suminoe: { id: 'suminoe', name: 'Suminoe', nameJp: '住ノ江', km: 6.7, lat: 34.6040, lng: 135.4910 },
    shichido: { id: 'shichido', name: 'Shichido', nameJp: '七道', km: 8.2, lat: 34.5910, lng: 135.4850 },
    sakai: { id: 'sakai', name: 'Sakai', nameJp: '堺', km: 9.8, lat: 34.5770, lng: 135.4830 },
    minato: { id: 'minato', name: 'Minato', nameJp: '湊', km: 11.2, lat: 34.5650, lng: 135.4740 },
    ishizugawa: { id: 'ishizugawa', name: 'Ishizugawa', nameJp: '石津川', km: 12.7, lat: 34.5530, lng: 135.4650 },
    suwanomori: { id: 'suwanomori', name: 'Suwanomori', nameJp: '諏訪ノ森', km: 13.8, lat: 34.5440, lng: 135.4600 },
    hamaderakoen: { id: 'hamaderakoen', name: 'Hamaderakoen', nameJp: '浜寺公園', km: 14.8, lat: 34.5360, lng: 135.4570 },
    hagoromo: { id: 'hagoromo', name: 'Hagoromo', nameJp: '羽衣', km: 15.5, lat: 34.5300, lng: 135.4510 },
    takaishi: { id: 'takaishi', name: 'Takaishi', nameJp: '高石', km: 17.4, lat: 34.5160, lng: 135.4480 },
    kita_sukematsu: { id: 'kita_sukematsu', name: 'Kita-Sukematsu', nameJp: '北助松', km: 18.5, lat: 34.5070, lng: 135.4440 },
    matsunohama: { id: 'matsunohama', name: 'Matsunohama', nameJp: '松ノ浜', km: 19.5, lat: 34.5000, lng: 135.4380 },
    izumi_otsu: { id: 'izumi_otsu', name: 'Izumi-Otsu', nameJp: '泉大津', km: 20.4, lat: 34.4920, lng: 135.4320 },
    tadaoka: { id: 'tadaoka', name: 'Tadaoka', nameJp: '忠岡', km: 22.3, lat: 34.4780, lng: 135.4200 },
    haruki: { id: 'haruki', name: 'Haruki', nameJp: '春木', km: 23.7, lat: 34.4670, lng: 135.4090 },
    izumi_omiya: { id: 'izumi_omiya', name: 'Izumi-Omiya', nameJp: '和泉大宮', km: 25.0, lat: 34.4570, lng: 135.3980 },
    kishiwada: { id: 'kishiwada', name: 'Kishiwada', nameJp: '岸和田', km: 26.0, lat: 34.4490, lng: 135.3930 },
    takojizo: { id: 'takojizo', name: 'Takojizo', nameJp: '蛸地蔵', km: 26.9, lat: 34.4420, lng: 135.3880 },
    kaizuka: { id: 'kaizuka', name: 'Kaizuka', nameJp: '貝塚', km: 28.6, lat: 34.4280, lng: 135.3780 },
    nishikinohama: { id: 'nishikinohama', name: 'Nishikinohama', nameJp: '二色浜', km: 30.4, lat: 34.4170, lng: 135.3620 },
    tsuruhara: { id: 'tsuruhara', name: 'Tsuruhara', nameJp: '鶴原', km: 31.3, lat: 34.4100, lng: 135.3560 },
    iharanosato: { id: 'iharanosato', name: 'Iharanosato', nameJp: '井原里', km: 32.4, lat: 34.4020, lng: 135.3480 },
    izumisano: { id: 'izumisano', name: 'Izumisano', nameJp: '泉佐野', km: 34.0, lat: 34.3910, lng: 135.3370 },
    hagurazaki: { id: 'hagurazaki', name: 'Hagurazaki', nameJp: '羽倉崎', km: 36.1, lat: 34.3780, lng: 135.3210 },
    yoshiminosato: { id: 'yoshiminosato', name: 'Yoshiminosato', nameJp: '吉見ノ里', km: 37.4, lat: 34.3680, lng: 135.3120 },
    okadaura: { id: 'okadaura', name: 'Okadaura', nameJp: '岡田浦', km: 38.8, lat: 34.3580, lng: 135.3040 },
    tarui_nankai: { id: 'tarui_nankai', name: 'Tarui', nameJp: '樽井', km: 40.6, lat: 34.3440, lng: 135.2910 },
    ozaki: { id: 'ozaki', name: 'Ozaki', nameJp: '尾崎', km: 43.1, lat: 34.3260, lng: 135.2750 },
    tottorinoshō: { id: 'tottorinoshō', name: 'Tottorinoshō', nameJp: '鳥取ノ荘', km: 44.6, lat: 34.3160, lng: 135.2630 },
    hakotsukuri: { id: 'hakotsukuri', name: 'Hakotsukuri', nameJp: '箱作', km: 46.6, lat: 34.3010, lng: 135.2490 },
    tannowa: { id: 'tannowa', name: 'Tannowa', nameJp: '淡輪', km: 50.2, lat: 34.2810, lng: 135.2050 },
    misaki_koen: { id: 'misaki_koen', name: 'Misaki-koen', nameJp: 'みさき公園', km: 51.9, lat: 34.3180, lng: 135.1610 },
    kyoshi: { id: 'kyoshi', name: 'Kyoshi', nameJp: '孝子', km: 56.3, lat: 34.3040, lng: 135.1610 },
    wakayamadaigakumae: { id: 'wakayamadaigakumae', name: 'Wakayamadaigakumae', nameJp: '和歌山大学前', km: 58.0, lat: 34.2890, lng: 135.1600 },
    kinokawa: { id: 'kinokawa', name: 'Kinokawa', nameJp: '紀ノ川', km: 61.6, lat: 34.2610, lng: 135.1660 },
    wakayamashi: { id: 'wakayamashi', name: 'Wakayamashi', nameJp: '和歌山市', km: 64.2, lat: 34.2380, lng: 135.1690, transfer: ['wakayama_jr'] },

    // Transfer Stubs
    namba: { id: 'namba', transfer: ['nankai_namba'] },
    mb_kintetsu_namba: { id: 'kintetsu_namba', transfer: ['nankai_namba'] },
    mb_jr_namba: { id: 'jr_namba', transfer: ['nankai_namba'] },
};

export const NANKAI_ROUTES = [
    {
        id: 'nankai_main_line',
        company: '南海電気鉄道',
        range: '難波 ⇄ 和歌山市',
        name: 'Nankai Main Line',
        nameJp: '南海本線',
        stations: [
            'nankai_namba', 'imamiyaebisu', 'shin_imamiya', 'tengachaya', 'kishinosato_tamade', 'kohama',
            'sumiyoshi_taisha', 'suminoe', 'shichido', 'sakai', 'minato', 'ishizugawa',
            'suwanomori', 'hamaderakoen', 'hagoromo', 'takaishi', 'kita_sukematsu', 'matsunohama',
            'izumi_otsu', 'tadaoka', 'haruki', 'izumi_omiya', 'kishiwada', 'takojizo',
            'kaizuka', 'nishikinohama', 'tsuruhara', 'iharanosato', 'izumisano', 'hagurazaki',
            'yoshiminosato', 'okadaura', 'tarui_nankai', 'ozaki', 'tottorinoshō', 'hakotsukuri',
            'tannowa', 'misaki_koen', 'kyoshi', 'wakayamadaigakumae', 'kinokawa', 'wakayamashi'
        ],
        description: 'Nankai Main Line (Namba - Wakayamashi)',
        waypoints: {}
    }
];

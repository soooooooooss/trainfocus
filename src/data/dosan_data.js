
// Dosan Line Full Station List
// Range: Tadotsu (Yosan 32.7) - Kubokawa (K26)
// Distances shifted by +32.7 from original 0.0 basis to match Yosan scale.

export const DOSAN_STATIONS = {
    // Tadotsu is defined in Yosan Data (32.7km)
    // tadotsu: { ... } // Do NOT redefine here to avoid overwriting Yosan data with 0.0 if not synchronized.

    zentsuji: { id: 'zentsuji', name: 'Zentsuji', nameJp: '善通寺', km: 38.7, lat: 34.2280, lng: 133.7750, region: 'shikoku' },
    kotohira: { id: 'kotohira', name: 'Kotohira', nameJp: '琴平', km: 44.0, lat: 34.1905, lng: 133.8200, region: 'shikoku' },
    shioiri: { id: 'shioiri', name: 'Shioiri', nameJp: '塩入', km: 50.4, lat: 34.1550, lng: 133.8500, region: 'shikoku' },
    kurokawa_dosan: { id: 'kurokawa_dosan', name: 'Kurokawa', nameJp: '黒川', km: 54.3, lat: 34.1300, lng: 133.8400, region: 'shikoku' },
    sanuki_saida: { id: 'sanuki_saida', name: 'Sanuki-Saida', nameJp: '讃岐財田', km: 56.6, lat: 34.1100, lng: 133.8300, region: 'shikoku' },
    tsubojiri: { id: 'tsubojiri', name: 'Tsubojiri', nameJp: '坪尻', km: 59.9, lat: 34.0850, lng: 133.8250, region: 'shikoku' },
    hashikura: { id: 'hashikura', name: 'Hashikura', nameJp: '箸蔵', km: 65.1, lat: 34.0500, lng: 133.8400, region: 'shikoku' },
    tsukuda: { id: 'tsukuda', name: 'Tsukuda', nameJp: '佃', km: 68.5, lat: 34.0350, lng: 133.8600, region: 'shikoku' },
    awa_ikeda: { id: 'awa_ikeda', name: 'Awa-Ikeda', nameJp: '阿波池田', km: 73.6, lat: 34.0250, lng: 133.8100, region: 'shikoku' },
    minawa: { id: 'minawa', name: 'Minawa', nameJp: '三縄', km: 77.5, lat: 34.0100, lng: 133.8000, region: 'shikoku' },
    iyaguchi: { id: 'iyaguchi', name: 'Iyaguchi', nameJp: '祖谷口', km: 82.3, lat: 33.9900, lng: 133.7800, region: 'shikoku' },
    awa_kawaguchi: { id: 'awa_kawaguchi', name: 'Awa-Kawaguchi', nameJp: '阿波川口', km: 85.1, lat: 33.9800, lng: 133.7650, region: 'shikoku' },
    koboke: { id: 'koboke', name: 'Koboke', nameJp: '小歩危', km: 90.7, lat: 33.9500, lng: 133.7600, region: 'shikoku' },
    oboke: { id: 'oboke', name: 'Oboke', nameJp: '大歩危', km: 96.5, lat: 33.8900, lng: 133.7650, region: 'shikoku' },
    tosa_iwahara: { id: 'tosa_iwahara', name: 'Tosa-Iwahara', nameJp: '土佐岩原', km: 103.7, lat: 33.8400, lng: 133.7700, region: 'shikoku' },
    toyonaga: { id: 'toyonaga', name: 'Toyonaga', nameJp: '豊永', km: 106.9, lat: 33.8200, lng: 133.7650, region: 'shikoku' },
    otaguchi: { id: 'otaguchi', name: 'Otaguchi', nameJp: '大田口', km: 110.6, lat: 33.8000, lng: 133.7400, region: 'shikoku' },
    tosa_anai: { id: 'tosa_anai', name: 'Tosa-Anai', nameJp: '土佐穴内', km: 113.4, lat: 33.7800, lng: 133.7300, region: 'shikoku' },
    osugi: { id: 'osugi', name: 'Osugi', nameJp: '大杉', km: 119.5, lat: 33.7500, lng: 133.7000, region: 'shikoku' },
    tosa_kitagawa: { id: 'tosa_kitagawa', name: 'Tosa-Kitagawa', nameJp: '土佐北川', km: 123.8, lat: 33.7200, lng: 133.7100, region: 'shikoku' },
    kakumodani: { id: 'kakumodani', name: 'Kakumodani', nameJp: '角茂谷', km: 127.4, lat: 33.7000, lng: 133.7200, region: 'shikoku' },
    shigeto: { id: 'shigeto', name: 'Shigeto', nameJp: '繁藤', km: 131.3, lat: 33.6800, lng: 133.7300, region: 'shikoku' },
    shingai: { id: 'shingai', name: 'Shingai', nameJp: '新改', km: 137.6, lat: 33.6400, lng: 133.7400, region: 'shikoku' },
    tosa_yamada: { id: 'tosa_yamada', name: 'Tosa-Yamada', nameJp: '土佐山田', km: 143.5, lat: 33.6100, lng: 133.6800, region: 'shikoku' },
    yamada_nishimachi: { id: 'yamada_nishimachi', name: 'Yamada-Nishimachi', nameJp: '山田西町', km: 144.3, lat: 33.6050, lng: 133.6700, region: 'shikoku' },
    tosa_nagaoka: { id: 'tosa_nagaoka', name: 'Tosa-Nagaoka', nameJp: '土佐長岡', km: 146.3, lat: 33.5900, lng: 133.6600, region: 'shikoku' },
    gomen: { id: 'gomen', name: 'Gomen', nameJp: '後免', km: 148.9, lat: 33.5800, lng: 133.6400, region: 'shikoku' },
    tosa_otsu: { id: 'tosa_otsu', name: 'Tosa-Otsu', nameJp: '土佐大津', km: 151.6, lat: 33.5700, lng: 133.6200, region: 'shikoku' },
    nunoshida: { id: 'nunoshida', name: 'Nunoshida', nameJp: '布師田', km: 153.6, lat: 33.5650, lng: 133.6000, region: 'shikoku' },
    tosa_ikku: { id: 'tosa_ikku', name: 'Tosa-Ikku', nameJp: '土佐一宮', km: 154.8, lat: 33.5620, lng: 133.5900, region: 'shikoku' },
    azono: { id: 'azono', name: 'Azono', nameJp: '薊野', km: 156.4, lat: 33.5680, lng: 133.5600, region: 'shikoku' },
    kochi_shikoku: { id: 'kochi_shikoku', name: 'Kochi', nameJp: '高知', km: 158.3, lat: 33.5670, lng: 133.5430, region: 'shikoku' },
    iriake: { id: 'iriake', name: 'Iriake', nameJp: '入明', km: 159.6, lat: 33.5690, lng: 133.5350, region: 'shikoku' },
    engyojiguchi: { id: 'engyojiguchi', name: 'Engyojiguchi', nameJp: '円行寺口', km: 160.4, lat: 33.5720, lng: 133.5280, region: 'shikoku' },
    asahi_dosan: { id: 'asahi_dosan', name: 'Asahi', nameJp: '旭', km: 161.9, lat: 33.5650, lng: 133.5180, region: 'shikoku' },
    kochi_shogyo_mae: { id: 'kochi_shogyo_mae', name: 'Kochi-Shogyo-Mae', nameJp: '高知商業前', km: 163.0, lat: 33.5620, lng: 133.5080, region: 'shikoku' },
    asakura_dosan: { id: 'asakura_dosan', name: 'Asakura', nameJp: '朝倉', km: 164.2, lat: 33.5550, lng: 133.5000, region: 'shikoku' },
    edagawa: { id: 'edagawa', name: 'Edagawa', nameJp: '枝川', km: 167.9, lat: 33.5480, lng: 133.4650, region: 'shikoku' },
    ino: { id: 'ino', name: 'Ino', nameJp: '伊野', km: 169.7, lat: 33.5420, lng: 133.4400, region: 'shikoku' },
    hakawa: { id: 'hakawa', name: 'Hakawa', nameJp: '波川', km: 171.2, lat: 33.5400, lng: 133.4250, region: 'shikoku' },
    omura_jinja_mae: { id: 'omura_jinja_mae', name: 'Omura-Jinja-Mae', nameJp: '小村神社前', km: 173.3, lat: 33.5380, lng: 133.4050, region: 'shikoku' },
    kusaka: { id: 'kusaka', name: 'Kusaka', nameJp: '日下', km: 175.5, lat: 33.5350, lng: 133.3850, region: 'shikoku' },
    okaba: { id: 'okaba', name: 'Okana', nameJp: '岡花', km: 177.5, lat: 33.5320, lng: 133.3650, region: 'shikoku' },
    tosa_kamo: { id: 'tosa_kamo', name: 'Tosa-Kamo', nameJp: '土佐加茂', km: 180.4, lat: 33.5280, lng: 133.3350, region: 'shikoku' },
    nishi_sakawa: { id: 'nishi_sakawa', name: 'Nishi-Sakawa', nameJp: '西佐川', km: 183.3, lat: 33.5150, lng: 133.3100, region: 'shikoku' },
    sakawa: { id: 'sakawa', name: 'Sakawa', nameJp: '佐川', km: 185.1, lat: 33.5000, lng: 133.2950, region: 'shikoku' },
    erinono: { id: 'erinono', name: 'Erinono', nameJp: '襟野々', km: 186.9, lat: 33.4900, lng: 133.2850, region: 'shikoku' },
    togano: { id: 'togano', name: 'Togano', nameJp: '斗賀野', km: 188.9, lat: 33.4750, lng: 133.2800, region: 'shikoku' },
    asou: { id: 'asou', name: 'Asou', nameJp: '吾桑', km: 194.3, lat: 33.4500, lng: 133.2950, region: 'shikoku' },
    onogo: { id: 'onogo', name: 'Onogo', nameJp: '多ノ郷', km: 197.0, lat: 33.4200, lng: 133.2900, region: 'shikoku' },
    susaki: { id: 'susaki', name: 'Susaki', nameJp: '須崎', km: 198.9, lat: 33.3950, lng: 133.2850, region: 'shikoku' },
    tosa_shinjo: { id: 'tosa_shinjo', name: 'Tosa-Shinjo', nameJp: '土佐新荘', km: 200.8, lat: 33.3850, lng: 133.2800, region: 'shikoku' },
    awa: { id: 'awa', name: 'Awa', nameJp: '安和', km: 204.5, lat: 33.3600, lng: 133.2950, region: 'shikoku' },
    tosa_kure: { id: 'tosa_kure', name: 'Tosa-Kure', nameJp: '土佐久礼', km: 211.7, lat: 33.3250, lng: 133.2200, region: 'shikoku' },
    kageno: { id: 'kageno', name: 'Kageno', nameJp: '影野', km: 222.4, lat: 33.2900, lng: 133.1500, region: 'shikoku' },
    rokutanji: { id: 'rokutanji', name: 'Rokutanji', nameJp: '六反地', km: 224.8, lat: 33.2750, lng: 133.1400, region: 'shikoku' },
    niida: { id: 'niida', name: 'Niida', nameJp: '仁井田', km: 226.9, lat: 33.2600, lng: 133.1350, region: 'shikoku' },
    kubokawa: { id: 'kubokawa', name: 'Kubokawa', nameJp: '窪川', km: 231.5, lat: 33.2150, lng: 133.1300, region: 'shikoku' },
};

export const DOSAN_ROUTES = [
    {
        id: 'dosan_line',
        company: 'JR四国',
        range: '多度津 ⇄ 窪川',
        name: 'Dosan Line',
        nameJp: '土讃線',
        stations: [
            'tadotsu', 'zentsuji', 'kotohira', 'shioiri', 'kurokawa_dosan', 'sanuki_saida', 'tsubojiri',
            'hashikura', 'tsukuda', 'awa_ikeda', 'minawa', 'iyaguchi', 'awa_kawaguchi', 'koboke',
            'oboke', 'tosa_iwahara', 'toyonaga', 'otaguchi', 'tosa_anai', 'osugi', 'tosa_kitagawa',
            'kakumodani', 'shigeto', 'shingai', 'tosa_yamada', 'yamada_nishimachi', 'tosa_nagaoka',
            'gomen', 'tosa_otsu', 'nunoshida', 'tosa_ikku', 'azono', 'kochi_shikoku', 'iriake',
            'engyojiguchi', 'asahi_dosan', 'kochi_shogyo_mae', 'asakura_dosan', 'edagawa', 'ino',
            'hakawa', 'omura_jinja_mae', 'kusaka', 'okaba', 'tosa_kamo', 'nishi_sakawa',
            'sakawa', 'erinono', 'togano', 'asou', 'onogo', 'susaki', 'tosa_shinjo', 'awa',
            'tosa_kure', 'kageno', 'rokutanji', 'niida', 'kubokawa'
        ]
    }
];


// Kotoku Line Full Station List
// Range: Takamatsu (T00) - Tokushima (T28)
// Color: #00A650 (Olive Green)

export const KOTOKU_STATIONS = {
    // 1. Takamatsu - Tokushima
    // Takamatsu is shared with Yosan Line (reuse ID if possible, but defining here for completeness if needed logic checks)
    takamatsu: { id: 'takamatsu', name: 'Takamatsu', nameJp: '高松', km: 0.0, lat: 34.3510, lng: 134.0460, region: 'shikoku' },
    showacho: { id: 'showacho', name: 'Showacho', nameJp: '昭和町', km: 1.5, lat: 34.3415, lng: 134.0410, region: 'shikoku' },
    ritsurin_koen_kitaguchi: { id: 'ritsurin_koen_kitaguchi', name: 'Ritsurin-Koen Kitaguchi', nameJp: '栗林公園北口', km: 3.2, lat: 34.3323, lng: 134.0475, region: 'shikoku' },
    ritsurin: { id: 'ritsurin', name: 'Ritsurin', nameJp: '栗林', km: 4.3, lat: 34.3276, lng: 134.0560, region: 'shikoku' },
    kitacho: { id: 'kitacho', name: 'Kitacho', nameJp: '木太町', km: 6.7, lat: 34.3315, lng: 134.0750, region: 'shikoku' },
    yashima: { id: 'yashima', name: 'Yashima', nameJp: '屋島', km: 9.5, lat: 34.3395, lng: 134.1020, region: 'shikoku' },
    furutakamatsu_minami: { id: 'furutakamatsu_minami', name: 'Furutakamatsu-Minami', nameJp: '古高松南', km: 10.8, lat: 34.3385, lng: 134.1150, region: 'shikoku' },
    yakuriguchi: { id: 'yakuriguchi', name: 'Yakuriguchi', nameJp: '八栗口', km: 12.3, lat: 34.3410, lng: 134.1305, region: 'shikoku' },
    sanuki_mure: { id: 'sanuki_mure', name: 'Sanuki-Mure', nameJp: '讃岐牟礼', km: 13.4, lat: 34.3355, lng: 134.1400, region: 'shikoku' },
    shido: { id: 'shido', name: 'Shido', nameJp: '志度', km: 16.3, lat: 34.3225, lng: 134.1700, region: 'shikoku' },
    orange_town: { id: 'orange_town', name: 'Orange Town', nameJp: 'オレンジタウン', km: 18.9, lat: 34.3050, lng: 134.1800, region: 'shikoku' },
    zoda: { id: 'zoda', name: 'Zoda', nameJp: '造田', km: 21.3, lat: 34.2880, lng: 134.1950, region: 'shikoku' },
    kanzaki_shikoku: { id: 'kanzaki_shikoku', name: 'Kanzaki', nameJp: '神前', km: 23.4, lat: 34.2850, lng: 134.2150, region: 'shikoku' },
    sanuki_tsuda: { id: 'sanuki_tsuda', name: 'Sanuki-Tsuda', nameJp: '讃岐津田', km: 27.7, lat: 34.3000, lng: 134.2480, region: 'shikoku' },
    tsuruwa: { id: 'tsuruwa', name: 'Tsuruwa', nameJp: '鶴羽', km: 30.4, lat: 34.2900, lng: 134.2700, region: 'shikoku' },
    nibu: { id: 'nibu', name: 'Nibu', nameJp: '丹生', km: 34.4, lat: 34.2650, lng: 134.2950, region: 'shikoku' },
    sanbonmatsu: { id: 'sanbonmatsu', name: 'Sanbonmatsu', nameJp: '三本松', km: 37.6, lat: 34.2500, lng: 134.3200, region: 'shikoku' },
    sanuki_shirotori: { id: 'sanuki_shirotori', name: 'Sanuki-Shirotori', nameJp: '讃岐白鳥', km: 40.7, lat: 34.2380, lng: 134.3450, region: 'shikoku' },
    hiketa: { id: 'hiketa', name: 'Hiketa', nameJp: '引田', km: 45.1, lat: 34.2250, lng: 134.3900, region: 'shikoku' },
    aioi_shikoku: { id: 'aioi_shikoku', name: 'Aioi', nameJp: '相生', km: 47.6, lat: 34.2100, lng: 134.4100, region: 'shikoku' },
    awa_omiya: { id: 'awa_omiya', name: 'Awa-Omiya', nameJp: '阿波大宮', km: 53.2, lat: 34.1800, lng: 134.4400, region: 'shikoku' },
    itano: { id: 'itano', name: 'Itano', nameJp: '板野', km: 58.0, lat: 34.1500, lng: 134.4600, region: 'shikoku' },
    awa_kawabata: { id: 'awa_kawabata', name: 'Awa-Kawabata', nameJp: '阿波川端', km: 59.8, lat: 34.1400, lng: 134.4750, region: 'shikoku' },
    bando: { id: 'bando', name: 'Bando', nameJp: '板東', km: 62.1, lat: 34.1350, lng: 134.4950, region: 'shikoku' },
    ikenotani: { id: 'ikenotani', name: 'Ikenotani', nameJp: '池谷', km: 64.2, lat: 34.1300, lng: 134.5200, region: 'shikoku' },
    shozui: { id: 'shozui', name: 'Shozui', nameJp: '勝瑞', km: 66.9, lat: 34.1100, lng: 134.5300, region: 'shikoku' },
    yoshinari: { id: 'yoshinari', name: 'Yoshinari', nameJp: '吉成', km: 68.2, lat: 34.0950, lng: 134.5350, region: 'shikoku' },
    sako: { id: 'sako', name: 'Sako', nameJp: '佐古', km: 73.1, lat: 34.0750, lng: 134.5400, region: 'shikoku' },
    tokushima: { id: 'tokushima', name: 'Tokushima', nameJp: '徳島', km: 74.5, lat: 34.0715, lng: 134.5550, region: 'shikoku' }
};

export const KOTOKU_ROUTES = [
    {
        id: 'kotoku_line',
        company: 'JR四国',
        range: '高松 ⇄ 徳島',
        name: 'Kotoku Line',
        nameJp: '高徳線',
        stations: [
            'takamatsu', 'showacho', 'ritsurin_koen_kitaguchi', 'ritsurin', 'kitacho', 'yashima',
            'furutakamatsu_minami', 'yakuriguchi', 'sanuki_mure', 'shido', 'orange_town', 'zoda',
            'kanzaki_shikoku', 'sanuki_tsuda', 'tsuruwa', 'nibu', 'sanbonmatsu', 'sanuki_shirotori',
            'hiketa', 'aioi_shikoku', 'awa_omiya', 'itano', 'awa_kawabata', 'bando', 'ikenotani',
            'shozui', 'yoshinari', 'sako', 'tokushima'
        ]
    }
];

export const MAJOR_STATION_IDS = [
    'tokyo', 'shinagawa', 'shin_yokohama', 'yokohama', 'odawara',
    'atami', 'mishima', 'shin_fuji', 'shizuoka', 'kakegawa',
    'hamamatsu', 'toyohashi', 'mikawa_anjo', 'nagoya', 'gifu_hashima',
    'maibara', 'kyoto', 'shin_osaka'
];

export const getRegionalItems = (s) => {
    if (!s) return [];

    // If not a major station, return empty (unless handled by hardcoded data elsewhere)
    if (!MAJOR_STATION_IDS.includes(s.id)) return [];

    const items = [];

    // Helper to add
    const add = (id, name, price, type) => items.push({ id, name, price, type });

    // Tokyo Area (0 - 30km from Tokyo)
    if (s.km < 30) {
        add('tokyo_banana', '東京銘菓', 1000, 'food');
        add('kaminari_okoshi', '雷おこし', 500, 'food');
    }
    // Kanagawa (30 - 80km) - Yokohama etc
    else if (s.km < 80) {
        add('shumai', '特製シウマイ', 900, 'food');
        add('sable', '鳩サブレ', 800, 'food');
    }
    // Odawara/Hakone/Atami (80 - 120km)
    else if (s.km < 120) {
        add('kamaboko', '小田原かまぼこ', 1200, 'food');
        add('onsen_manju', '温泉まんじゅう', 600, 'food');
        add('himono', 'アジの干物', 1500, 'food');
    }
    // Shizuoka (Tea) (120 - 200km)
    else if (s.km < 200) {
        add('green_tea_leaf', '高級茶葉', 1500, 'drink');
        add('wasabi_zuke', 'わさび漬け', 800, 'food');
        add('sakura_ebi', '桜えび', 1000, 'food');
    }
    // Hamamatsu (Unagi) (200 - 280km)
    else if (s.km < 280) {
        add('unagi_pie', 'うなぎパイ', 1000, 'food');
        add('unaju_bento', 'うな重弁当', 2500, 'food');
        add('mikan', '三ヶ日みかん', 600, 'food');
    }
    // Aichi/Mikawa (280 - 340km)
    else if (s.km < 340) {
        add('hatcho_miso', '八丁味噌', 800, 'food');
        add('an_maki', '大あんまき', 400, 'food');
    }
    // Nagoya (340 - 400km)
    else if (s.km < 400) {
        add('tebasaki', '手羽先', 1000, 'food');
        add('misokatsu_sandwich', '味噌カツサンド', 900, 'food');
        add('uiro', 'ういろう', 600, 'food');
    }
    // Gifu/Shiga (400 - 480km)
    else if (s.km < 480) {
        add('omi_beef', '近江牛コロッケ', 300, 'food');
        add('funa_zushi', '鮒寿司', 3000, 'food');
        add('red_konjac', '赤こんにゃく', 500, 'food');
    }
    // Kyoto (480 - 530km)
    else if (s.km < 530) {
        add('yatsuhashi', '生八ツ橋', 600, 'food');
        add('tsukemono', '京漬物盛合わせ', 1200, 'food');
        add('matcha_soft', '濃い抹茶ソフト', 500, 'food');
    }
    // Osaka/Hyogo (530km +)
    else {
        add('takoyaki', '大玉たこ焼き', 700, 'food');
        add('pork_bun', '豚まん', 400, 'food');
        add('battera', 'バッテラ', 900, 'food');
    }

    return items;
};

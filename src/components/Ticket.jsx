import React from 'react';

const getHorizontalTicketFontSize = (name) => {
    if (!name) return 'text-4xl';
    const len = name.length;
    // Compress width (horizontal scale) using standard Tailwind classes (50, 75)
    if (len >= 7) return 'text-3xl transform scale-x-50';
    if (len >= 5) return 'text-4xl transform scale-x-50'; // Aggressive compression for 5+ chars
    if (len >= 4) return 'text-4xl transform scale-x-75';
    return 'text-4xl';
};

const getVerticalTicketFontSize = (name) => {
    if (!name) return 'text-4xl';
    const len = name.length;
    // Use smaller font sizes to prevent overlap without relying on negative tracking
    if (len >= 7) return 'text-lg';
    if (len >= 6) return 'text-xl';
    if (len >= 5) return 'text-2xl';
    if (len >= 4) return 'text-3xl';
    return 'text-4xl';
};

const Ticket = ({ route, fromStation, toStation, duration, startTime = new Date() }) => {
    // Determine style based on route
    const isNagoyaLine = route?.id === 'meijo_line' || route?.id === 'sakura_dori_line';
    const isHankyuLine = route?.id === 'hankyu_kyoto_line';
    const isKeihanLine = route?.id === 'keihan_main_line';
    const isNankaiLine = route?.id === 'nankai_main_line';

    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const date = today.getDate();
    const hours = today.getHours();
    const minutes = today.getMinutes();

    if (isHankyuLine || isKeihanLine) {
        const companyName = isKeihanLine ? '京阪電車' : '阪急電鉄';
        const defaultStart = isKeihanLine ? 'YODOYABASHI' : 'UMEDA';
        const defaultStartJp = isKeihanLine ? '淀屋橋' : '梅田';
        const defaultEnd = isKeihanLine ? 'DEMACHIYANAGI' : 'KAWARAMACHI';
        const defaultEndJp = isKeihanLine ? '出町柳' : '河原町';

        // Hankyu/Keihan Style (Pink Pattern)
        return (
            <div className="relative w-[380px] h-[190px] rounded overflow-hidden text-black select-none transform transition-transform hover:scale-105 duration-300 font-sans tracking-tight bg-[#fff0f5]">
                {/* Pattern: Simple repeated dots/squares to mimic the texture */}
                <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
                    backgroundImage: 'radial-gradient(#ff99aa 2px, transparent 2px), radial-gradient(#ff99aa 2px, transparent 2px)',
                    backgroundSize: '20px 20px',
                    backgroundPosition: '0 0, 10px 10px'
                }}></div>

                {/* Left Vertical Date/Time */}
                <div className="absolute left-6 top-0 bottom-0 flex flex-col justify-center gap-2 text-lg font-bold tracking-widest leading-none text-black/80 font-mono" style={{ writingMode: 'vertical-rl' }}>
                    <span className="rotate-180">{String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}</span>
                    <span className="rotate-180 mt-2">{year}.-{month}.-{date}</span>
                </div>

                {/* Top Left Title */}
                <div className="absolute top-5 left-20 text-xl font-bold tracking-widest text-[#333]">
                    {companyName}
                </div>

                {/* Main Content: Station -> Destination */}
                <div className="absolute inset-0 flex items-center justify-center pl-16 mt-6">
                    {/* Departure */}
                    <div className="flex flex-col items-center w-36 overflow-visible">
                        <div className="text-sm font-bold mb-1 tracking-wider uppercase font-serif transform scale-x-90 whitespace-nowrap">{fromStation?.name || defaultStart}</div>
                        <div className={`font-black tracking-widest text-[#222] whitespace-nowrap origin-center ${getHorizontalTicketFontSize(fromStation?.nameJp)}`}>{fromStation?.nameJp || defaultStartJp}</div>
                    </div>

                    {/* Arrow */}
                    <div className="mx-1 text-4xl pb-2">➡</div>

                    {/* Destination (replacing Price) */}
                    <div className="flex flex-col items-center w-36 overflow-visible">
                        <div className="text-sm font-bold mb-1 tracking-wider uppercase font-serif transform scale-x-90 whitespace-nowrap">{toStation?.name || defaultEnd}</div>
                        <div className={`font-black tracking-widest text-[#222] whitespace-nowrap origin-center ${getHorizontalTicketFontSize(toStation?.nameJp)}`}>{toStation?.nameJp || defaultEndJp}</div>
                    </div>
                </div>

                {/* Bottom Text */}
                <div className="absolute bottom-4 left-0 right-0 text-center text-sm font-bold tracking-widest text-[#444]">
                    発売当日限り有効　下車前途無効
                </div>
            </div>
        );
    }
    if (isNagoyaLine || route?.id === 'higashiyama_line' || route?.id === 'tsurumai_line' || route?.id === 'meiko_line' || route?.id === 'kamiiida_line' || route?.id === 'karasuma_line' || route?.id === 'tozai_line_kyoto') {
        return (
            <div className="relative w-[380px] h-[190px] rounded overflow-hidden text-black select-none transform transition-transform hover:scale-105 duration-300 font-sans tracking-tight bg-[#b6f3b6]">
                {/* 1. Header with Logo */}
                <div className="absolute top-4 w-full flex justify-center items-center gap-2 opacity-80">
                    <div className="text-lg font-bold tracking-widest">
                        {(route?.id === 'karasuma_line' || route?.id === 'tozai_line_kyoto') ? '京都市交通局' : '名古屋市交通局'}
                    </div>
                </div>

                {/* 2. Vertical Date (Left) */}
                <div className="absolute left-5 top-0 bottom-0 flex flex-col justify-center text-xl font-bold tracking-widest leading-none text-black/80" style={{ writingMode: 'vertical-rl' }}>
                    <span className="rotate-180">{year}.-{month}.-{date}</span>
                </div>

                {/* 3. Main Content Station -> Zone */}
                <div className="absolute inset-0 flex flex-col items-center justify-center mt-4 pl-8">
                    <div className="flex items-center gap-2">
                        {/* Fixed width container for From Station */}
                        <div className="w-24 flex justify-center">
                            <div className={`font-bold tracking-tighter whitespace-nowrap origin-center ${getHorizontalTicketFontSize(fromStation?.nameJp)}`}>
                                {fromStation?.nameJp || '金　山'}
                            </div>
                        </div>
                        <div className="text-5xl font-bold">➡</div>
                        <div className="flex flex-col items-start leading-none">
                            {/* Fixed width container for To Station */}
                            <div className="w-24 flex justify-center">
                                <div className={`font-bold tracking-tighter whitespace-nowrap origin-center ${getHorizontalTicketFontSize(toStation?.nameJp)}`}>
                                    {toStation?.nameJp || '栄'}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* 4. Footer Validity */}
                <div className="absolute bottom-6 left-16 text-sm font-bold tracking-widest pl-8">
                    通用発売当日限り
                </div>

                {/* 5. Footer Right (Adult) */}
                <div className="absolute bottom-6 right-16">
                    <div className="text-xl font-bold flex items-center gap-1">
                        大人
                    </div>
                </div>
            </div>
        );
    }

    // Midosuji Line (Osaka Metro Style)
    if (route?.id === 'midosuji_line') {
        return (
            <div className="relative w-[380px] h-[190px] rounded overflow-hidden text-black select-none transform transition-transform hover:scale-105 duration-300 font-sans bg-[#d8eecd]">
                {/* 1. Background Pattern (Metro Watermark) */}
                <div className="absolute inset-0 opacity-20 pointer-events-none p-1 text-[10px] font-bold leading-none text-green-700 whitespace-pre-wrap break-all tracking-widest" style={{ lineHeight: '12px' }}>
                    {Array(400).fill("OT ").join("")}
                </div>

                {/* 2. Left Edge: Date (Vertical) */}
                <div className="absolute left-4 top-4 bottom-4 flex flex-col justify-center text-2xl font-bold tracking-widest leading-none text-black z-10" style={{ writingMode: 'vertical-rl' }}>
                    <span className="rotate-180">
                        {year.toString().slice(-2)}.-{month}.-{date}
                    </span>
                </div>

                {/* 3. Header: Logo + Name + Time */}
                <div className="absolute top-4 left-16 right-4 flex items-center gap-2 z-10">
                    <div className="w-6 h-6 rounded-full border-4 border-red-600 flex items-center justify-center">
                        <div className="text-red-600 font-bold text-xs">M</div>
                    </div>
                    <div className="font-bold text-lg">Osaka Metro</div>
                    <div className="ml-auto font-mono text-xl">{String(new Date().getHours()).padStart(2, '0')}:{String(new Date().getMinutes()).padStart(2, '0')}</div>
                </div>

                {/* 4. Center: From -> To (Horizontal) */}
                <div className="absolute inset-x-0 top-1/2 transform -translate-y-1/2 flex items-center justify-center gap-1 z-10 pl-12 pr-4 w-full px-8">
                    {/* From Station */}
                    <div className={`font-bold text-center whitespace-nowrap origin-center ${fromStation?.nameJp?.length > 6 ? 'text-2xl scale-x-75' :
                        fromStation?.nameJp?.length > 4 ? 'text-3xl scale-x-90' :
                            fromStation?.nameJp?.length > 3 ? 'text-4xl' : 'text-5xl'
                        }`}>
                        {fromStation?.nameJp}
                    </div>

                    {/* Arrow */}
                    <div className="text-3xl font-bold px-1">➜</div>

                    {/* To Station */}
                    <div className={`font-bold text-center whitespace-nowrap origin-center ${toStation?.nameJp?.length > 6 ? 'text-2xl scale-x-75' :
                        toStation?.nameJp?.length > 4 ? 'text-3xl scale-x-90' :
                            toStation?.nameJp?.length > 3 ? 'text-4xl' : 'text-5xl'
                        }`}>
                        {toStation?.nameJp}
                    </div>
                </div>

                {/* 5. Footer: Validity Text (Bottom Left) */}
                <div className="absolute bottom-4 left-16 text-sm font-bold z-10 opacity-80 leading-tight">
                    <div>通用当日限り</div>
                    <div>下車前途無効</div>
                </div>

                {/* Removed: Child Mark, Right Numbers, Price (as requested/implied by sample) */}
            </div>
        );
    }

    // JR West Lines (Hanwa, Sanyo, Yamatoji) - Orange Style
    if (route?.id === 'hanwa_line' || route?.id === 'sanyo_main_line' || route?.id === 'yamatoji_line') {
        const defaultFrom = route?.id === 'hanwa_line' ? '天王寺' : (route?.id === 'yamatoji_line' ? '加茂' : '神戸');
        const defaultTo = route?.id === 'hanwa_line' ? '和歌山' : (route?.id === 'yamatoji_line' ? 'JR難波' : '門司');

        return (
            <div className="relative w-[380px] h-[190px] rounded overflow-hidden text-black select-none transform transition-transform hover:scale-105 duration-300 font-sans bg-[#f4b76a]">
                {/* 1. Background Pattern (JR Watermark) */}
                <div className="absolute inset-0 opacity-20 pointer-events-none p-1 text-[8px] font-sans leading-none text-white whitespace-pre-wrap break-all tracking-widest" style={{ lineHeight: '10px' }}>
                    {Array(400).fill("J R  W ").join("")}
                </div>

                {/* 2. Left Edge: Date (Vertical) */}
                <div className="absolute left-5 top-4 bottom-4 flex flex-col justify-center text-2xl font-black tracking-widest leading-none text-black z-10" style={{ writingMode: 'vertical-rl' }}>
                    <span className="rotate-180 drop-shadow-md">
                        {year.toString().slice(-2)}.-{month}.-{date}
                    </span>
                </div>

                {/* 3. Top Left: [West] Mark */}
                <div className="absolute top-5 left-16 border-2 border-black px-1 py-0.5 text-sm font-bold leading-none z-10">
                    西
                </div>

                {/* 4. Center: From -> To (Horizontal) */}
                <div className="absolute inset-x-0 top-1/2 transform -translate-y-1/2 flex items-center justify-center gap-1 z-10 px-12 w-full">
                    {/* From Station */}
                    <div className={`font-bold text-center whitespace-nowrap origin-center ${fromStation?.nameJp?.length > 6 ? 'text-2xl scale-x-75' :
                        fromStation?.nameJp?.length > 4 ? 'text-3xl scale-x-90' :
                            'text-4xl'
                        }`}>
                        {fromStation?.nameJp || defaultFrom}
                    </div>

                    {/* Arrow */}
                    <div className="text-3xl font-bold px-1">▶</div>

                    {/* To Station */}
                    <div className={`font-bold text-center whitespace-nowrap origin-center ${toStation?.nameJp?.length > 6 ? 'text-2xl scale-x-75' :
                        toStation?.nameJp?.length > 4 ? 'text-3xl scale-x-90' :
                            'text-4xl'
                        }`}>
                        {toStation?.nameJp || defaultTo}
                    </div>
                </div>

                {/* 5. Footer: Validity Text (Bottom Left/Center) */}
                <div className="absolute bottom-4 left-16 text-sm font-bold z-10 opacity-90">
                    <div>下車前途無効</div>
                    <div>発売日共2日間有効</div>
                </div>
            </div>
        );
    }

    if (route?.id === 'karasuma_line' || route?.id === 'tozai_line') {
        const isTozai = route?.id === 'tozai_line';
        const defaultStartEn = isTozai ? 'UZUMASA' : 'KYOTO';
        const defaultStartJp = isTozai ? '太秦天神川' : '京都';
        const defaultEndJp = isTozai ? '六地蔵' : '五条';
        // User requested exact same style as Karasuma (JR West style)
        const companyName = '西日本会社線';

        // Karasuma/Tozai (West Japan Short Distance Style - Orange)
        return (
            <div className="relative w-[380px] h-[190px] rounded overflow-hidden text-black select-none transform transition-transform hover:scale-105 duration-300 font-sans bg-[#f4b76a]">
                {/* 1. Background Pattern (JR Watermark) */}
                <div className="absolute inset-0 opacity-20 pointer-events-none p-1 text-[8px] font-sans leading-none text-white whitespace-pre-wrap break-all tracking-widest" style={{ lineHeight: '10px' }}>
                    {Array(400).fill("J R  W ").join("")}
                </div>

                {/* 2. Left Edge: Date (Vertical) */}
                <div className="absolute left-5 top-4 bottom-4 flex flex-col justify-start text-xl font-black tracking-widest leading-none text-black" style={{ writingMode: 'vertical-rl' }}>
                    <span className="rotate-180 drop-shadow-md">
                        {year.toString().slice(-2)}.-{month}.-{date}
                    </span>
                </div>

                {/* 3. Top Left: [West] Station Name (English) */}
                <div className="absolute top-4 left-16 right-4 flex items-center gap-2 overflow-hidden">
                    <div className="border border-black px-1 text-xs font-bold flex-shrink-0">[西]</div>
                    <div className={`font-bold tracking-widest font-mono uppercase whitespace-nowrap ${fromStation?.name?.length > 10 ? 'text-[10px]' : 'text-xs'}`}>
                        {fromStation?.name || defaultStartEn}
                    </div>
                </div>

                {/* 4. Center: Station Name Box */}
                <div className="absolute top-1/2 left-28 transform -translate-y-1/2 -translate-x-1/2 border-2 border-black px-3 py-4 bg-transparent h-[120px] flex justify-center items-center">
                    <div className={`${getVerticalTicketFontSize(fromStation?.nameJp)} font-bold leading-none origin-center`} style={{ writingMode: 'vertical-rl', textOrientation: 'upright' }}>
                        {fromStation?.nameJp || defaultStartJp}
                    </div>
                </div>

                {/* 5. Right Side Content */}
                <div className="absolute top-1/2 left-52 transform -translate-y-1/2 flex flex-col items-start gap-1">
                    <div className="text-xs font-bold tracking-wide">{companyName}</div>
                    <div className="flex items-center gap-4">
                        {/* Black Triangle */}
                        <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-black border-b-[8px] border-b-transparent flex-shrink-0"></div>
                        {/* Destination Station Name with Fixed Width */}
                        <div className="w-32 overflow-visible">
                            <div className={`font-bold tracking-tighter leading-none whitespace-nowrap origin-left ${getHorizontalTicketFontSize(toStation?.nameJp)}`}>
                                {toStation?.nameJp || defaultEndJp}
                            </div>
                        </div>
                    </div>
                </div>

                {/* 6. Footer Validity */}
                <div className="absolute bottom-3 left-16 text-xs font-bold flex gap-4">
                    <span>発売当日限り有効</span>
                    <span>下車前途無効</span>
                </div>
            </div>
        );
    }

    if (route?.id === 'yamanote_line') {
        const isWest = route?.id === 'osaka_loop_line';
        const patternText = isWest ? "J R  W " : "J R  E ";
        const regionChar = isWest ? '西' : '区';
        const companyName = isWest ? '西日本会社線' : '東京山手線内';
        const defaultStart = isWest ? 'OSAKA' : 'SHINAGAWA';
        const defaultStartJp = isWest ? '大阪' : '品川';
        const defaultEnd = isWest ? 'TENNOJI' : 'TOKYO';
        const defaultEndJp = isWest ? '天王寺' : '東京';

        // JR Short Distance Style (Orange)
        return (
            <div className="relative w-[380px] h-[190px] rounded overflow-hidden text-black select-none transform transition-transform hover:scale-105 duration-300 font-sans bg-[#f4b76a]">
                {/* 1. Background Pattern (JR Watermark) */}
                <div className="absolute inset-0 opacity-20 pointer-events-none p-1 text-[8px] font-sans leading-none text-white whitespace-pre-wrap break-all tracking-widest" style={{ lineHeight: '10px' }}>
                    {Array(400).fill(patternText).join("")}
                </div>

                {/* 2. Left Edge: Date (Vertical) - Adjusted Position */}
                <div className="absolute left-5 top-4 bottom-4 flex flex-col justify-start text-xl font-black tracking-widest leading-none text-black" style={{ writingMode: 'vertical-rl' }}>
                    <span className="rotate-180 drop-shadow-md">
                        {year.toString().slice(-2)}.-{month}.-{date}
                    </span>
                </div>

                {/* 3. Top Left: [Region] Station Name (English) */}
                <div className="absolute top-4 left-16 flex items-center gap-2">
                    <div className="border border-black px-1 text-xs font-bold">[{regionChar}]</div>
                    <div className="text-xs font-bold tracking-widest font-mono uppercase">
                        {fromStation?.name || defaultStart}
                    </div>
                </div>

                {/* 4. Center: Station Name Box - Transparent & Positioned */}
                <div className="absolute top-1/2 left-28 transform -translate-y-1/2 -translate-x-1/2 border-2 border-black px-3 py-4 bg-transparent max-h-[140px] flex justify-center items-center">
                    <div className={`${getVerticalTicketFontSize(fromStation?.nameJp)} font-bold tracking-widest leading-none origin-center`} style={{ writingMode: 'vertical-rl', textOrientation: 'upright' }}>
                        {fromStation?.nameJp || defaultStartJp}
                    </div>
                </div>

                {/* 5. Right Side Content - Destination Station - Shifted Right */}
                <div className="absolute top-1/2 left-52 transform -translate-y-1/2 flex flex-col items-start gap-1">
                    <div className="text-xs font-bold tracking-wide">{companyName}</div>
                    <div className="flex items-center gap-4">
                        {/* Black Triangle */}
                        <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-black border-b-[8px] border-b-transparent flex-shrink-0"></div>

                        {/* Destination Station Name (No Price) with Fixed Width */}
                        <div className="w-32 overflow-visible">
                            <div className={`font-bold tracking-tighter leading-none whitespace-nowrap origin-left ${getHorizontalTicketFontSize(toStation?.nameJp)}`}>
                                {toStation?.nameJp || defaultEndJp}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Ticket Title: "乗車券" specifically requested for loop lines */}
                <div className="absolute top-4 right-4 bg-black text-white px-2 py-1 text-sm font-bold tracking-widest">
                    乗車券
                </div>

                {/* 6. Footer Validity */}
                <div className="absolute bottom-3 left-16 text-xs font-bold flex gap-4">
                    <span>発売当日限り有効</span>
                    <span>下車前途無効</span>
                </div>
            </div>
        );
    }
    // Default: Shinkansen Blue Ticket Style (Tokaido / Sanyo / Tohoku / Joetsu / Hokuriku / Yamagata / Akita / Hokkaido / Kyushu)
    const isSanyo = route?.id === 'sanyo_shinkansen';
    const isTohoku = route?.id === 'tohoku_shinkansen';
    const isJoetsu = route?.id === 'joetsu_shinkansen';
    const isHokuriku = route?.id === 'hokuriku_shinkansen';
    const isYamagata = route?.id === 'yamagata_shinkansen';
    const isAkita = route?.id === 'akita_shinkansen';
    const isHokkaido = route?.id === 'hokkaido_shinkansen';
    const isKyushu = route?.id === 'kyushu_shinkansen' || route?.id === 'nippo_main_line';
    const isSetoOhashi = route?.id === 'seto_ohashi_line';
    const isNishiKyushu = route?.id === 'nishi_kyushu_shinkansen';
    const isRelayKamome = route?.id === 'relay_kamome';
    // Tokyo Metro (Ginza & Marunouchi & Hibiya & Tozai & Hanzomon & Chiyoda & Yurakucho & Fukutoshin & Namboku) (Custom Style)
    if (route?.id === 'ginza_line' || route?.id === 'marunouchi_line' || route?.id === 'marunouchi_branch' || route?.id === 'hibiya_line' || route?.id === 'metro_tozai_line' || route?.id === 'hanzomon_line' || route?.id === 'chiyoda_line' || route?.id === 'yurakucho_line' || route?.id === 'fukutoshin_line' || route?.id === 'namboku_line') {
        return (
            <div className="relative w-[380px] h-[190px] rounded overflow-hidden text-black select-none transform transition-transform hover:scale-105 duration-300 font-sans bg-white">
                {/* 1. Background Pattern (Metro Watermark) */}
                <div className="absolute inset-0 opacity-10 pointer-events-none p-1 text-[12px] font-bold leading-none text-cyan-400 whitespace-pre-wrap break-all tracking-widest" style={{ lineHeight: '14px' }}>
                    {Array(300).fill("M ").join("")}
                </div>
                {/* 2. Top Header */}
                <div className="absolute top-3 left-0 right-0 flex justify-center items-center gap-4 z-10">
                    <div className="text-sm font-bold tracking-wider">(東京地下鉄)</div>
                    <div className="text-lg font-bold tracking-wider">東京メトロ線</div>
                </div>

                {/* 3. Left Edge: Date (Vertical) */}
                <div className="absolute left-4 top-6 flex flex-col justify-start text-xl font-bold tracking-widest leading-none text-black z-10" style={{ writingMode: 'vertical-rl' }}>
                    <span className="rotate-180 font-mono">
                        {year}.-{month}.-{date}
                    </span>
                </div>

                {/* 4. Right Edge: Time (Vertical) */}
                <div className="absolute right-4 top-16 flex flex-col justify-start text-xl font-bold tracking-widest leading-none text-black z-10" style={{ writingMode: 'vertical-rl' }}>
                    <span className="rotate-180 font-mono">
                        {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}
                    </span>
                </div>

                {/* 5. Main Content: From -> Arrow -> To */}
                {/* 5. Main Content: From -> Arrow -> To */}
                <div className="absolute inset-0 flex items-center justify-center pt-8 px-12">
                    {/* From Station (Large) */}
                    <div className={`font-bold text-center whitespace-nowrap origin-center ${fromStation?.nameJp?.length > 6 ? 'text-xl scale-x-75' : fromStation?.nameJp?.length > 4 ? 'text-2xl scale-x-90' : fromStation?.nameJp?.length > 3 ? 'text-3xl scale-x-95' : 'text-4xl'}`}>
                        {fromStation?.nameJp}
                    </div>

                    {/* Arrow */}
                    <div className="mx-2 text-2xl">▶</div>

                    {/* To Station (Large, representing destination zone/station) */}
                    <div className={`font-bold text-center whitespace-nowrap origin-center ${toStation?.nameJp?.length > 6 ? 'text-xl scale-x-75' : toStation?.nameJp?.length > 4 ? 'text-2xl scale-x-90' : toStation?.nameJp?.length > 3 ? 'text-3xl scale-x-95' : 'text-4xl'}`}>
                        {toStation?.nameJp}
                    </div>
                </div>

                {/* 6. Footer: Validity */}
                <div className="absolute bottom-3 left-16 flex flex-col items-start leading-tight opacity-90">
                    <div className="text-xs font-bold">発売当日限り有効</div>
                    <div className="text-xs font-bold">下車前途無効</div>
                </div>
            </div>
        );
    }

    const isOsakaLoop = route?.id === 'osaka_loop_line';
    const isTokaidoMain = route?.id === 'tokaido_main_line';
    const isSaninMain = route?.id === 'sanin_main_line';
    const isJoban = route?.id === 'joban_line';
    const isSobu = route?.id === 'sobu_rapid_line';
    const isChuoRapid = route?.id === 'chuo_rapid_line';
    const isChuoMain = route?.id === 'chuo_main_line';

    // Kintetsu Style (Orange-ish)
    if (route?.id === 'kintetsu_kyoto_line') {
        const defaultStart = 'KYOTO';
        const defaultStartJp = '京　都';
        const defaultEnd = 'NARA';
        const defaultEndJp = '奈　良';
        const companyName = '近畿日本鉄道';

        return (
            <div className="relative w-[380px] h-[190px] rounded overflow-hidden text-black select-none transform transition-transform hover:scale-105 duration-300 font-sans tracking-tight bg-[#ffcfa0]">
                {/* 1. Background Pattern (Kintetsu Watermark - Abstract) */}
                <div className="absolute inset-0 opacity-20 pointer-events-none p-1 text-[8px] font-sans leading-none text-white whitespace-pre-wrap break-all tracking-widest" style={{ lineHeight: '10px' }}>
                    {Array(400).fill("KINTETSU ").join("")}
                </div>

                {/* 2. Top Header */}
                <div className="absolute top-3 left-0 right-0 flex justify-center items-center gap-4 z-10 opacity-70">
                    <div className="text-sm font-bold tracking-widest">{companyName}</div>
                </div>

                {/* 3. Left Edge: Date (Vertical) */}
                <div className="absolute left-6 top-6 bottom-6 flex flex-col justify-center text-xl font-bold tracking-widest leading-none text-black/80 font-mono" style={{ writingMode: 'vertical-rl' }}>
                    <span className="rotate-180">{year}.-{month}.-{date}</span>
                </div>

                {/* 4. Center: Station -> Station */}
                <div className="absolute inset-0 flex items-center justify-center pl-10 mt-4">
                    <div className="flex flex-col items-center w-32">
                        <div className={`font-bold tracking-widest text-[#222] whitespace-nowrap ${getHorizontalTicketFontSize(fromStation?.nameJp)}`}>{fromStation?.nameJp || defaultStartJp}</div>
                    </div>
                    <div className="text-2xl px-2 font-bold opacity-60">➡</div>
                    <div className="flex flex-col items-center w-32">
                        <div className={`font-bold tracking-widest text-[#222] whitespace-nowrap ${getHorizontalTicketFontSize(toStation?.nameJp)}`}>{toStation?.nameJp || defaultEndJp}</div>
                    </div>
                </div>

                {/* 5. Footer Validity */}
                <div className="absolute bottom-4 left-0 right-0 text-center text-sm font-bold tracking-widest text-[#444]">
                    下車前途無効　発売当日限り有効
                </div>
            </div>
        );
    }





    // Simplification: JR Kyushu (K), JR Shikoku (S), JR West (W), JR East (E), JR Hokkaido (H), JR Central (C).
    // San-in Main Line is JR West (W)
    const watermarkChar = (isSanyo || isOsakaLoop || isSaninMain) ? ' W ' : ((isTohoku || isJoetsu || isHokuriku || isYamagata || isAkita || isJoban || isSobu || isChuoRapid || isChuoMain) ? ' E ' : (isHokkaido ? ' H ' : (isKyushu || isNishiKyushu || isRelayKamome ? ' K ' : (isSetoOhashi || route?.id === 'yosan_line' || route?.id === 'yosan_line_coast' || route?.id === 'kotoku_line' || route?.id === 'dosan_line' ? ' S ' : (isTokaidoMain ? ' C ' : ' C ')))));
    const watermarkAll = `J R ${watermarkChar}`;

    // JR Shikoku / Seto-Ohashi use Light Blue (JR Blue) for regular tickets too, while JR West uses Orange.
    const isShikoku = isSetoOhashi || route?.id === 'yosan_line' || route?.id === 'yosan_line_coast' || route?.id === 'kotoku_line' || route?.id === 'dosan_line' || route?.id === 'thunderbird';
    const isRegularJR = isOsakaLoop || isTokaidoMain || isSaninMain || isJoban || isSobu || isChuoRapid || isChuoMain || isShikoku || route?.id === 'nippo_main_line';

    // Logic: Title is 'Regular Ticket' for all regular lines.
    // Color: Orange for JR West/East/Central local. Light Blue for Shinkansen OR JR Shikoku.
    const title = isRegularJR ? '乗車券' : '新幹線自由席特急券／特定特急券';
    const bgClass = isShikoku ? 'bg-[#d0ece7]' : (isRegularJR ? 'bg-[#f4b76a]' : 'bg-[#d0ece7]');

    return (
        <div className={`relative w-[380px] h-[190px] rounded overflow-hidden text-black select-none transform transition-transform hover:scale-105 duration-300 font-serif ${bgClass}`}>

            {/* 1. Background Paper Texture & Color */}
            <div className="absolute inset-0">
                {/* JR Pattern Watermark */}
                <div className="absolute inset-0 opacity-20 pointer-events-none p-1 text-[8px] font-sans leading-none text-white whitespace-pre-wrap break-all tracking-widest" style={{ lineHeight: '10px' }}>
                    {Array(1000).fill(watermarkAll).join("")}
                </div>
            </div>

            {/* 2. Header Title */}
            <div className="relative z-10 flex justify-center mt-4">
                <div className="text-sm font-bold border-b-2 border-slate-800 pb-0.5 px-2 tracking-tighter">
                    {title}
                </div>
            </div>

            {/* 3. Main Route */}
            <div className="relative z-10 flex items-center justify-center gap-10 mt-3">
                <div className="text-3xl font-medium tracking-widest text-[#222]">{fromStation?.nameJp || '広　島'}</div>
                <div className="text-xl font-normal opacity-80">➡</div>
                <div className="text-3xl font-medium tracking-widest text-[#222]">{toStation?.nameJp || '京　都'}</div>
            </div>

            {/* 4. Validity Text */}
            <div className="relative z-10 px-8 mt-3 flex justify-between items-baseline text-sm font-medium">
                <div>
                    <span className="text-lg font-bold font-mono tracking-tight">{month}</span>
                    <span className="text-xs mr-1">月</span>
                    <span className="text-lg font-bold font-mono tracking-tight">{date}</span>
                    <span className="text-xs mr-1">日</span>
                    <span className="text-xs font-bold ml-2">当日限り有効</span>
                </div>
                <div className="text-xs opacity-90 scale-90 origin-right">
                </div>
            </div>

            {/* 5. Magnetic Strip Band (Darker Teal) */}
            <div className="absolute top-[65%] left-0 right-0 h-6 bg-[#95c5c0] z-0 mix-blend-multiply opacity-50"></div>

            {/* 6. Spacing for Price removed */}
            <div className="h-4"></div>

            {/* 7. Footer Info */}
            <div className="relative z-10 px-8 mt-1 flex justify-between items-end text-sm font-medium opacity-85">
                <div className="leading-snug">
                    <div className="font-bold font-mono tracking-wide">{year}.{month}.{date}</div>
                </div>
                <div className="text-right leading-snug">
                    {/* Clean footer */}
                </div>
            </div>

        </div>
    );
};

export default Ticket;

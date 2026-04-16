import React, { useState } from 'react';
import { Info, Train, Map, ShoppingBag, ArrowLeft, ExternalLink, Shield } from 'lucide-react';
import PrivacyPolicy from './PrivacyPolicy';

const AboutScreen = ({ onBack }) => {
    const [showPrivacy, setShowPrivacy] = useState(false);

    if (showPrivacy) {
        return <PrivacyPolicy onBack={() => setShowPrivacy(false)} />;
    }

    return (
        <div className="min-h-screen bg-gray-100 font-sans text-gray-800 relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/subtle-dots.png')] opacity-30 pointer-events-none"></div>

            <div className="max-w-4xl mx-auto p-4 md:p-8 relative z-10 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))]">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <button
                        onClick={onBack}
                        className="bg-white p-3 rounded-full shadow-md hover:bg-gray-50 transition-all flex items-center gap-2 font-bold text-gray-600"
                    >
                        <ArrowLeft size={20} /> <span className="hidden md:inline">戻る</span>
                    </button>
                    <h1 className="text-3xl md:text-4xl font-black text-gray-800 tracking-tight flex items-center gap-3">
                        <img src="/icon.svg" alt="Logo" className="w-8 h-8" />
                        TRAINFOCUS<span className="text-sm font-normal text-gray-500 self-end mb-1 ml-1">ver 1.0.0</span>
                    </h1>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="md:col-span-2 space-y-6">

                        {/* Concept */}
                        <section className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
                            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-gray-800">
                                <Info size={20} className="text-blue-500" />
                                このアプリについて
                            </h2>
                            <p className="leading-relaxed text-gray-600">
                                「TRAINFOCUS」は、鉄道移動の時間を「作業に集中する時間」に変える、作業集中＆鉄道シミュレーターです。<br />
                                実際の所要時間と同じ時間をかけて移動することで、その時間をそのまま作業や読書、学習に没頭する時間として活用できます。
                            </p>
                        </section>

                        {/* Features */}
                        <section className="bg-white p-6 rounded-xl shadow-sm">
                            <h2 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">遊び方・特徴</h2>
                            <ul className="space-y-4">
                                <li className="flex gap-4">
                                    <div className="bg-green-100 p-3 rounded-lg h-fit text-green-600"><Map size={24} /></div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-800">全国の路線を完全網羅（予定）</h3>
                                        <p className="text-sm text-gray-600 mt-1">
                                            新幹線、JR在来線、私鉄各線など、多数の路線データを収録。実際の乗り換えルートを再現できます。現在、主要都市圏や新幹線網を中心にエリア拡大中です。
                                        </p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <div className="bg-orange-100 p-3 rounded-lg h-fit text-orange-600"><ShoppingBag size={24} /></div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-800">旅の思い出「ご当地アイテム」</h3>
                                        <p className="text-sm text-gray-600 mt-1">
                                            移動距離に応じてマイルを獲得。貯めたマイルで、全国各地の駅にある「お土産ショップ」で名産品を購入できます。コンプリートを目指しましょう！
                                        </p>
                                    </div>
                                </li>
                            </ul>
                        </section>

                        {/* Contact & Links */}
                        <section className="bg-white p-6 rounded-xl shadow-sm">
                            <h2 className="text-xl font-bold mb-4 text-gray-800">運営情報</h2>

                            <div className="flex flex-col md:flex-row gap-4">
                                <button
                                    onClick={() => setShowPrivacy(true)}
                                    className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-200 p-4 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all font-bold text-gray-600"
                                >
                                    <Shield size={20} />
                                    プライバシーポリシー
                                </button>
                                <a
                                    href="https://twitter.com/TrainFocusjp"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 bg-black text-white p-4 rounded-lg hover:bg-gray-800 transition-all font-bold"
                                >
                                    <ExternalLink size={20} />
                                    開発者 (@TrainFocusjp)
                                </a>
                            </div>
                        </section>

                    </div>

                    {/* Sidebar / Stats */}
                    <div className="space-y-6">
                        <div className="bg-gradient-to-br from-indigo-900 to-purple-900 text-white p-6 rounded-xl shadow-lg">
                            <h3 className="text-lg font-bold opacity-80 mb-4">Current Status</h3>
                            <div className="space-y-4">
                                <div>
                                    <div className="text-xs opacity-60 uppercase tracking-wider">Total Stations</div>
                                    <div className="text-3xl font-mono font-bold">1,240+</div>
                                </div>
                                <div>
                                    <div className="text-xs opacity-60 uppercase tracking-wider">Routes</div>
                                    <div className="text-3xl font-mono font-bold">85+</div>
                                </div>
                                <div className="pt-4 border-t border-white/10 text-xs opacity-60">
                                    Last Updated: 2026.02
                                </div>
                            </div>
                        </div>

                        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-sm text-yellow-800">
                            <strong>Note:</strong> このアプリは開発中のベータ版です。データの一部に誤りがある可能性があります。
                        </div>
                    </div>
                </div>

                <footer className="mt-12 text-center text-gray-500 text-sm pb-8">
                    &copy; 2026 TRAINFOCUS Development Team. All rights reserved.
                </footer>
            </div>
        </div>
    );
};

export default AboutScreen;

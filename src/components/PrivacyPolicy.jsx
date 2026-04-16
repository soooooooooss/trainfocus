import React from 'react';
import { ShieldCheck, ArrowLeft, Mail, ExternalLink } from 'lucide-react';

const PrivacyPolicy = ({ onBack }) => {
    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans text-gray-800">
            <div className="max-w-3xl mx-auto bg-white p-6 md:p-10 rounded-xl shadow-lg">
                <div className="flex items-center gap-4 mb-8 border-b pb-4">
                    <button
                        onClick={onBack}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
                        <ShieldCheck className="text-green-600" />
                        プライバシーポリシー
                    </h1>
                </div>

                <div className="space-y-6 text-sm md:text-base leading-relaxed">
                    <section>
                        <h2 className="text-xl font-bold mb-2 text-gray-900">1. 個人情報の利用目的</h2>
                        <p>
                            当アプリ（TRAINFOCUS）では、お問い合わせや記事へのコメントの際、名前やメールアドレス等の個人情報を入力いただく場合がございます。<br />
                            取得した個人情報は、お問い合わせに対する回答や必要な情報を電子メールなどをでご連絡する場合に利用させていただくものであり、これらの目的以外では利用いたしません。
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-2 text-gray-900">2. 広告について</h2>
                        <p className="mb-2">
                            当アプリでは、第三者配信の広告サービス（Google AdSense）を利用しており、ユーザーの興味に応じた商品やサービスの広告を表示するため、クッキー（Cookie）を使用しております。<br />
                            クッキーを使用することで当サイトはお客様のコンピュータを識別できるようになりますが、お客様個人を特定できるものではありません。
                        </p>
                        <p>
                            Cookieを無効にする方法やGoogleアドセンスに関する詳細は<a href="https://policies.google.com/technologies/ads?hl=ja" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline inline-flex items-center gap-1">Googleポリシーと規約<ExternalLink size={14} /></a>をご確認ください。
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-2 text-gray-900">3. アクセス解析ツールについて</h2>
                        <p>
                            当アプリでは、Googleによるアクセス解析ツール「Googleアナリティクス」を利用しています。<br />
                            このGoogleアナリティクスはトラフィックデータの収集のためにクッキー（Cookie）を使用しております。トラフィックデータは匿名で収集されており、個人を特定するものではありません。
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-2 text-gray-900">4. 免責事項</h2>
                        <p>
                            当アプリからのリンクやバナーなどで移動したサイトで提供される情報、サービス等について一切の責任を負いません。<br />
                            また当アプリのコンテンツ・情報について、できる限り正確な情報を提供するように努めておりますが、正確性や安全性を保証するものではありません。情報が古くなっていることもございます。<br />
                            当サイトに掲載された内容によって生じた損害等の一切の責任を負いかねますのでご了承ください。
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-2 text-gray-900">5. お問い合わせ</h2>
                        <p>
                            本ポリシーに関するお問い合わせは、以下の窓口までお願いいたします。
                        </p>
                        <div className="mt-4 p-4 bg-gray-50 rounded border border-gray-200">
                            <div className="font-bold">TRAINFOCUS 運営事務局</div>
                            <div className="text-gray-600 mt-1 text-sm">※お問い合わせはX(Twitter)のDMまでお願いします</div>
                            <a href="https://twitter.com/TrainFocusjp" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-blue-600 hover:text-blue-800">
                                <Mail size={16} /> Contact (Twitter/X)
                            </a>
                        </div>
                    </section>

                    <div className="mt-12 pt-6 border-t text-right text-gray-500 text-sm">
                        <p>制定日：2026年2月18日</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;

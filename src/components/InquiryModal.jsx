import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const InquiryModal = ({ isOpen, onClose }) => {
    const form = useRef();
    const [status, setStatus] = useState('idle'); // idle, sending, success, error
    const [errorMessage, setErrorMessage] = useState('');

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus('sending');

        const formData = new FormData(form.current);

        // Use Formsubmit.co (AJAX)
        // Easy setup: Just send POST request. 
        // First time submission requires clicking a link in the confirmation email.
        fetch("https://formsubmit.co/ajax/fd53b5eb6976ab084132942c55e5c6b5", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                message: formData.get('message'),
                _subject: "TrainFocus App Inquiry (Anonymous)",
                _template: "table" // Optional: makes the email look nicer
            })
        })
            .then(response => {
                if (response.ok) {
                    setStatus('success');
                    setTimeout(() => {
                        onClose();
                        setStatus('idle');
                    }, 3000);
                } else {
                    throw new Error('Network response was not ok.');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                setStatus('error');
                setErrorMessage('送信に失敗しました。もう一度お試しください。');
            });
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="bg-gray-900 border border-white/20 rounded-2xl p-6 w-full max-w-md shadow-2xl relative"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>

                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                        <span className="text-cyan-400">✉️</span> お問い合わせ
                    </h2>

                    {status === 'success' ? (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <CheckCircle size={48} className="text-green-400 mb-4" />
                            <p className="text-lg font-bold text-white">送信しました</p>
                            <p className="text-gray-400 text-sm mt-2">お問い合わせありがとうございます。</p>
                        </div>
                    ) : (
                        <form ref={form} onSubmit={sendEmail} className="space-y-4">
                            {/* Hidden fields for template compatibility if needed, but we send JSON body manually above */}

                            <div>
                                <label className="block text-gray-400 text-sm mb-1">お問い合わせ内容</label>
                                <textarea
                                    name="message"
                                    required
                                    rows="6"
                                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                                    placeholder="ご意見・不具合報告などをお書きください..."
                                ></textarea>
                            </div>

                            {status === 'error' && (
                                <div className="text-red-400 text-sm flex items-center gap-2 bg-red-900/20 p-3 rounded-lg">
                                    <AlertCircle size={16} />
                                    <span>{errorMessage}</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold py-3 rounded-lg hover:from-cyan-500 hover:to-blue-500 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {status === 'sending' ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        送信中...
                                    </>
                                ) : (
                                    <>
                                        <Send size={20} />
                                        送信する
                                    </>
                                )}
                            </button>


                        </form>
                    )}
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default InquiryModal;

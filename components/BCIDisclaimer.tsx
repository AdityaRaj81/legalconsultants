'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale } from 'lucide-react';

export default function BCIDisclaimer() {
    const [showDisclaimer, setShowDisclaimer] = useState(false);

    useEffect(() => {
        // Check if user has already agreed
        const hasAgreed = localStorage.getItem('bci_disclaimer_agreed');
        if (!hasAgreed) {
            setShowDisclaimer(true);
            // Prevent scrolling when disclaimer is shown
            document.body.style.overflow = 'hidden';
        }
    }, []);

    const handleAgree = () => {
        localStorage.setItem('bci_disclaimer_agreed', 'true');
        document.body.style.overflow = 'unset';
        setShowDisclaimer(false);
    };

    return (
        <AnimatePresence>
            {showDisclaimer && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
                >
                    {/* Backdrop Blur */}
                    <div className="absolute inset-0 bg-ink/90 backdrop-blur-md" />

                    {/* Disclaimer Card */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="relative max-w-3xl w-full bg-paper border-4 border-double border-navy shadow-2xl max-h-[90vh] overflow-y-auto"
                    >
                        {/* Header */}
                        <div className="bg-navy text-paper p-6 text-center">
                            <Scale className="w-12 h-12 mx-auto mb-4 text-stamp" />
                            <h2 className="text-2xl md:text-3xl font-typewriter font-bold mb-2">
                                IMPORTANT LEGAL NOTICE
                            </h2>
                            <p className="text-sm font-mono uppercase tracking-wider text-paper/80">
                                महत्वपूर्ण कानूनी सूचना
                            </p>
                        </div>

                        {/* Content */}
                        <div className="p-6 md:p-8 space-y-6">
                            {/* English Disclaimer */}
                            <div className="space-y-4">
                                <h3 className="font-typewriter font-bold text-xl text-ink border-b-2 border-stamp pb-2">
                                    Disclaimer as per Bar Council of India Rules
                                </h3>
                                <div className="font-mono text-sm text-ink/80 leading-relaxed space-y-3">
                                    <p>
                                        This website has been created only for the purposes of dissemination of basic
                                        information on <strong>A & A Legal Consultancy</strong>; information which is
                                        otherwise available on the internet, various public platforms and social media.
                                        Careful attention has been given to ensure that the information provided herein
                                        is accurate and up-to-date. However, <strong>A & A Legal Consultancy</strong> is
                                        not responsible for any reliance that a reader places on such information and shall
                                        not be liable for any loss or damage caused due to any inaccuracy or error in any
                                        of the information so provided.
                                    </p>
                                    <p>
                                        <strong>A & A Legal Consultancy</strong> is not liable for any consequence of any
                                        action taken by the user relying on material/information provided under this website.
                                        In cases where the user has any legal issues, he/she in all cases must seek independent
                                        legal advice.
                                    </p>
                                    <p className="text-stamp font-bold">
                                        As per the rules of the Bar Council of India, we are not permitted to solicit work
                                        or advertise. By clicking on "I Agree" below, the user acknowledges that:
                                    </p>
                                    <ul className="list-disc list-inside space-y-1 pl-4">
                                        <li>
                                            The user wishes to gain more information about <strong>A & A Legal Consultancy</strong> and
                                            its services for his/her own information and use.
                                        </li>
                                        <li>
                                            The information is made available to the user only on his/her specific request and any
                                            information obtained or material downloaded from this website is completely at the user's
                                            volition.
                                        </li>
                                        <li>
                                            The information provided under this website is solely available at your request for
                                            informational purposes only and should not be interpreted as soliciting or advertisement.
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            {/* Hindi Disclaimer */}
                            <div className="space-y-4 pt-4 border-t-2 border-navy/20">
                                <h3 className="font-typewriter font-bold text-xl text-ink border-b-2 border-stamp pb-2">
                                    बार काउंसिल ऑफ इंडिया के नियमों के अनुसार अस्वीकरण
                                </h3>
                                <div className="font-mono text-sm text-ink/80 leading-relaxed space-y-3">
                                    <p>
                                        यह वेबसाइट केवल <strong>ए एंड ए लीगल कंसल्टेंसी</strong> की बुनियादी जानकारी के प्रसार के
                                        उद्देश्य से बनाई गई है। यह जानकारी इंटरनेट, विभिन्न सार्वजनिक मंचों और सोशल मीडिया पर पहले से
                                        उपलब्ध है। यहाँ दी गई जानकारी सटीक और अद्यतन सुनिश्चित करने के लिए सावधानीपूर्वक ध्यान दिया
                                        गया है।
                                    </p>
                                    <p className="text-stamp font-bold">
                                        बार काउंसिल ऑफ इंडिया के नियमों के अनुसार, हमें काम की याचना करने या विज्ञापन देने की अनुमति
                                        नहीं है। नीचे "मैं सहमत हूं" पर क्लिक करके, उपयोगकर्ता स्वीकार करता है कि:
                                    </p>
                                    <ul className="list-disc list-inside space-y-1 pl-4">
                                        <li>
                                            उपयोगकर्ता अपनी स्वयं की जानकारी और उपयोग के लिए <strong>ए एंड ए लीगल कंसल्टेंसी</strong> और
                                            इसकी सेवाओं के बारे में अधिक जानकारी प्राप्त करना चाहता है।
                                        </li>
                                        <li>
                                            जानकारी केवल उपयोगकर्ता के विशिष्ट अनुरोध पर उपलब्ध कराई जाती है और यह पूरी तरह से उपयोगकर्ता
                                            की इच्छा पर है।
                                        </li>
                                        <li>
                                            यह जानकारी केवल सूचनात्मक उद्देश्यों के लिए है और इसे याचना या विज्ापन के रूप में नहीं समझा
                                            जाना चाहिए।
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            {/* Agreement Button */}
                            <div className="pt-6">
                                <button
                                    onClick={handleAgree}
                                    className="w-full btn-primary text-lg py-4 hover:scale-[1.02] transition-transform"
                                >
                                    I AGREE / मैं सहमत हूं
                                </button>
                                <p className="text-center font-mono text-xs text-ink/60 mt-4">
                                    By clicking "I Agree", you acknowledge that you have read and understood the above disclaimer.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

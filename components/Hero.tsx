import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
    return (
        <section className="relative bg-white pt-24 pb-32 md:pt-32 md:pb-40 overflow-hidden">
             <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight"
                >
                    From China to Your Door — <br className="hidden md:block" /> <span className="gradient-text">Fast, Safe & Smart!</span>
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-6 text-lg md:text-xl text-slate-600 max-w-3xl mx-auto"
                >
                    সোর্সিং থেকে ডেলিভারি, সবকিছু এক প্ল্যাটফর্মে। Sofast আপনার সাপ্লাই চেইন পার্টনার।
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-12"
                >
                    <motion.a 
                        href="#" 
                        whileHover={{ scale: 1.05, boxShadow: '0px 10px 30px -5px rgba(14, 165, 233, 0.4)' }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-sky-500 text-white font-bold py-4 px-10 rounded-full shadow-lg shadow-sky-500/30 hover:bg-sky-600 transition-all duration-300 text-lg"
                    >
                        এখনই অর্ডার করুন
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
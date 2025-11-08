import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon } from './Icons';

const cardVariants = {
    offscreen: {
        y: 50,
        opacity: 0
    },
    onscreen: {
        y: 0,
        opacity: 1,
        transition: {
            type: "spring",
            bounce: 0.4,
            duration: 0.8
        }
    }
};

const About: React.FC = () => {
    return (
        <section id="about" className="py-20 md:py-28 bg-slate-50">
            <div className="container mx-auto px-6">
                <motion.div 
                    initial="offscreen"
                    whileInView="onscreen"
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ staggerChildren: 0.2 }}
                    className="text-center mb-16"
                >
                    <motion.h2 variants={cardVariants} className="text-3xl md:text-4xl font-bold text-slate-900">আমাদের সম্পর্কে</motion.h2>
                    <motion.p variants={cardVariants} className="mt-4 text-lg text-slate-600">কেন Sofast সেরা?</motion.p>
                    <motion.div variants={cardVariants} className="mt-4 w-24 h-1.5 bg-sky-500 mx-auto rounded-full"></motion.div>
                </motion.div>
                <motion.div 
                    initial="offscreen"
                    whileInView="onscreen"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ staggerChildren: 0.2 }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                    <motion.div variants={cardVariants} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h3 className="text-2xl font-semibold text-slate-800 mb-4">Who We Are</h3>
                        <p className="text-slate-600 leading-relaxed">
                            Sofast একটি নির্ভরযোগ্য চায়না সোসিং ও শিপিং সার্ভিস। আমরা ফ্যাক্টরি থেকে সংগ্রহ করে, কাস্টমস-ভ্যাট ক্লিয়ার করে,পণ্য পৌঁছে দিই আপনার বাসায়।
                        </p>
                    </motion.div>
                    <motion.div variants={cardVariants} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h3 className="text-2xl font-semibold text-slate-800 mb-4">Our Mission</h3>
                        <p className="text-slate-600 leading-relaxed">
                            বাংলাদেশের উদ্যোক্তাদের জন্য চায়না থেকে পণ্য আমদানি সহজ, দ্রুত ও ঝামেলামুক্ত করা — এটাই আমাদের লক্ষ্য।
                        </p>
                    </motion.div>
                    <motion.div variants={cardVariants} className="bg-gradient-to-br from-sky-500 to-blue-600 text-white p-8 rounded-2xl shadow-lg shadow-sky-500/30">
                        <h3 className="text-2xl font-semibold mb-4">Our Promise</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <CheckCircleIcon className="w-6 h-6 text-green-300 mr-3 flex-shrink-0 mt-1" />
                                <span>সরাসরি ফ্যাক্টরি থেকে কেয়ালিটিফুল পণ্য</span>
                            </li>
                            <li className="flex items-start">
                                <CheckCircleIcon className="w-6 h-6 text-green-300 mr-3 flex-shrink-0 mt-1" />
                                <span>নিরাপদ পেমেন্ট ও ট্র্যাকিং সিস্টেম</span>
                            </li>
                            <li className="flex items-start">
                                <CheckCircleIcon className="w-6 h-6 text-green-300 mr-3 flex-shrink-0 mt-1" />
                                <span>সম্পূর্ণ কাস্টমস ও ভ্যাট হ্যান্ডলিং</span>
                            </li>
                            <li className="flex items-start">
                                <CheckCircleIcon className="w-6 h-6 text-green-300 mr-3 flex-shrink-0 mt-1" />
                                <span>সময়মতো ডেলিভারি (১৪ দিনের মধ্যে)</span>
                            </li>
                        </ul>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
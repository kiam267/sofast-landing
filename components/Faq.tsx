import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDownIcon } from './Icons';

interface FaqItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({ question, answer, isOpen, onClick }) => {
    return (
        <div className="border-b border-slate-200 py-1">
            <motion.header
                initial={false}
                onClick={onClick}
                className="w-full flex justify-between items-center text-left text-lg font-medium text-slate-800 cursor-pointer py-5"
            >
                <span>{question}</span>
                <motion.div
                    initial={false}
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <ChevronDownIcon
                        className={`w-5 h-5 text-sky-500`}
                    />
                </motion.div>
            </motion.header>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.section
                        key="content"
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={{
                            open: { opacity: 1, height: 'auto' },
                            collapsed: { opacity: 0, height: 0 }
                        }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                    >
                        <p className="pb-5 text-slate-600 leading-relaxed pr-8">{answer}</p>
                    </motion.section>
                )}
            </AnimatePresence>
        </div>
    );
};

const Faq: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqData = [
        {
            question: 'আমি কিভাবে অর্ডার করবো?',
            answer: 'আপনার পছন্দের প্রোডাক্টের স্ক্রিনশট বা ছবি ইনবক্সে পাঠান। আমাদের টিম পণ্যের দাম এবং পেমেন্ট প্রসেস জানিয়ে দেবে।'
        },
        {
            question: 'ডেলিভারি সময় কত লাগে?',
            answer: 'প্রি-অর্ডার পণ্য: ১৩–১৫ দিন (China To Dhaka)'
        },
        {
            question: 'পেমেন্ট কিভাবে করবো?',
            answer: 'আমরা বিকাশ / নগদ / রকেট, ব্যাংক ট্রান্সফার, ক্যাশ অন ডেলিভারি (যেখানে প্রযোজ্য) গ্রহণ করি।'
        },
        {
            question: 'প্রোডাক্ট ভুল বা ড্যামেজ এলে কী হবে?',
            answer: 'চিন্তা নেই 😊 ডেলিভারির সময় কোনো সমস্যা হলে রিফান্ড বা রিপ্লেসমেন্ট দেওয়া হয় (প্রমাণসহ জানাতে হবে)।'
        },
        {
            question: 'Sample Order দেওয়া যাবে?',
            answer: 'হ্যাঁ, আপনি প্রথমে Sample Order দিতে পারেন। এতে কোয়ালিটি যাচাই করা সহজ হয়।'
        },
        {
            question: 'আমি কি হোলসেল অর্ডার দিতে পারবো?',
            answer: 'অবশ্যই, আমরা হোলসেল ও কর্পোরেট অর্ডার গ্রহণ করি। ইনবক্সে বিস্তারিত জানান।'
        },
        {
            question: 'প্রি-অর্ডার মানে কী?',
            answer: 'প্রি-অর্ডার মানে হচ্ছে পণ্যটি আমাদের স্টকে নেই — আমরা চীনের ফ্যাক্টরি থেকে অর্ডার করে আনব। এজন্য ৫০%-৭০% অগ্রিম পেমেন্ট লাগে।'
        }
    ];

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20 md:py-28 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">সাধারণ জিজ্ঞাসা</h2>
                    <p className="mt-4 text-lg text-slate-600">আপনার মনে থাকা প্রশ্নগুলোর উত্তর</p>
                    <div className="mt-4 w-24 h-1.5 bg-sky-500 mx-auto rounded-full"></div>
                </div>
                <div className="max-w-3xl mx-auto">
                    {faqData.map((item, index) => (
                        <FaqItem
                            key={index}
                            question={item.question}
                            answer={item.answer}
                            isOpen={openIndex === index}
                            onClick={() => handleToggle(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Faq;
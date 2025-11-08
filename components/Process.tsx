import React from 'react';
import { motion } from 'framer-motion';
import { DocumentTextIcon, ClipboardCheckIcon, CubeTransparentIcon, ShieldCheckIcon, HomeModernIcon } from './Icons';

interface ProcessStepProps {
    step: number;
    title: string;
    description: string;
    icon: React.ReactNode;
}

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

const ProcessStep: React.FC<ProcessStepProps> = ({ step, title, description, icon }) => (
    <motion.div 
        variants={cardVariants}
        className="relative flex flex-col items-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-slate-100"
    >
        <div className="absolute -top-6 bg-sky-500 text-white w-14 h-14 rounded-full flex items-center justify-center font-bold text-2xl border-4 border-slate-50 shadow-md">
            {step}
        </div>
        <div className="mt-10 p-4 bg-sky-100/50 rounded-full text-sky-500">
            {icon}
        </div>
        <h3 className="mt-5 text-xl font-semibold text-slate-800 text-center">{title}</h3>
        <p className="mt-2 text-slate-600 text-center leading-relaxed">
            {description}
        </p>
    </motion.div>
);

const Process: React.FC = () => {
    const steps = [
        {
            title: 'Choose Your Product',
            description: 'আপনি যেই পণ্য আনতে চান, তার লিংক বা ছবি আমাদের পাঠান। আমরা সরাসরি চায়না ফ্যাক্টরি থেকে দাম ও কোয়ালিটি যাচাই করবো।',
            icon: <DocumentTextIcon className="w-10 h-10" />
        },
        {
            title: 'Get a Quotation & Confirmation',
            description: 'আমরা আপনাকে শিপিং খরচ ও ভ্যাট সহ একটা পণ্যের মোট দাম এবং আনুমানিক ডেলিভারি সময় জানিয়ে দিবো। আমাদের পলিসি অনুযায়ী Pre Order পণ্যের দামের ৬০% অগ্রিম পেমেন্ট করে আপনি সম্মতি দিলে অর্ডার কনফার্ম হয়।',
            icon: <ClipboardCheckIcon className="w-10 h-10" />
        },
        {
            title: 'Factory Collection & Shipment',
            description: 'আমাদের টিম ফ্যাক্টরি থেকে পণ্য সংগ্রহ করে নিরাপদভাবে বাংলাদেশে পাঠায়। আপনি চাইলে ট্র্যাকিং আপডেটও পাবেন।',
            icon: <CubeTransparentIcon className="w-10 h-10" />
        },
        {
            title: 'Customs & VAT Clearance',
            description: 'আমরা আপনার হয়ে সব কাস্টমস, ট্যাক্স ও ভ্যাট প্রক্রিয়া সম্পন্ন করি। তাই আপনাকে কোনো ঝামেলা নিতে হবে না। যেহেতু পণ্যের দামের ভিতরে কাস্টমস, ট্যাক্স ও ভ্যাট অন্তর্ভুক্ত তাই আপনাকে অতিরিক্ত কোনো টাকা পরিশোধ করতে হবে না।',
            icon: <ShieldCheckIcon className="w-10 h-10" />
        },
        {
            title: 'Home Delivery',
            description: 'সবশেষে পণ্যটি নিরাপদে আপনার হাতে পৌঁছে দেওয়া হয় — এক্ষেত্রে ঢাকা হতে আপনার ঠিকানায় কুরিয়ার খরচ আপনাকে বহন করতে হবে। চায়না থেকে মাত্র ১৪-১৮ দিনে!',
            icon: <HomeModernIcon className="w-10 h-10" />
        }
    ];

    return (
        <section id="process" className="py-20 md:py-28 bg-slate-50">
            <div className="container mx-auto px-6">
                <motion.div 
                    initial="offscreen"
                    whileInView="onscreen"
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ staggerChildren: 0.2 }}
                    className="text-center mb-20"
                >
                    <motion.h2 variants={cardVariants} className="text-3xl md:text-4xl font-bold text-slate-900">আমাদের কার্য প্রক্রিয়া</motion.h2>
                    <motion.p variants={cardVariants} className="mt-4 text-lg text-slate-600">মাত্র ৫টি সহজ ধাপে আপনার পণ্য হাতে পান</motion.p>
                    <motion.div variants={cardVariants} className="mt-4 w-24 h-1.5 bg-sky-500 mx-auto rounded-full"></motion.div>
                </motion.div>
                <motion.div 
                    initial="offscreen"
                    whileInView="onscreen"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ staggerChildren: 0.15 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-8 pt-8"
                >
                    {steps.map((item, index) => (
                        <ProcessStep 
                            key={index}
                            step={index + 1}
                            title={item.title}
                            description={item.description}
                            icon={item.icon}
                        />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Process;
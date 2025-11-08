import React from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
    return (
        <header className="bg-white/70 backdrop-blur-lg shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#" className="text-3xl font-bold gradient-text">
                    Sofast
                </a>
                <motion.a 
                    href="#" 
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-sky-500 text-white font-semibold py-2 px-6 rounded-full shadow-lg shadow-sky-500/20 hover:bg-sky-600 transition-all duration-300"
                >
                    অর্ডার করুন
                </motion.a>
            </div>
        </header>
    );
};

export default Header;
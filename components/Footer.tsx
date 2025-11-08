import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900 text-slate-400">
            <div className="container mx-auto px-6 py-12 text-center">
                <a href="#" className="text-3xl font-bold gradient-text">
                    Sofast
                </a>
                <p className="mt-4 max-w-md mx-auto">
                    From China to Your Door — Fast, Safe & Smart!
                </p>
                <div className="mt-8 border-t border-slate-800 pt-8">
                    <p className="text-slate-500 text-sm">
                        &copy; {new Date().getFullYear()} Sofast. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
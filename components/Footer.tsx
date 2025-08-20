import React from 'react';

const APP_NAME = "Streamverse";

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-800/50 backdrop-blur-md text-gray-400 text-sm py-4 px-4 md:px-8">
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
                <p>&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
                <div className="flex space-x-4 mt-2 md:mt-0">
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Contact Us</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

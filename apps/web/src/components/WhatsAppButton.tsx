"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";

const WhatsAppButton = () => {
    const [isHovered, setIsHovered] = useState(false);
    const pathname = usePathname();
    
    // Hide on contact page
    if (pathname === '/contact') {
        return null;
    }

    return (
        <a
            href="https://wa.me/254721876253?text=Hi!%20I%27m%20interested%20in%20booking%20a%20trip"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Pulse animation ring */}
            <div className="absolute inset-0 animate-ping">
                <div className="w-14 h-14 bg-green-500 rounded-full opacity-25"></div>
            </div>
            
            {/* Button */}
            <div className="relative flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg transition-all duration-300">
                <MessageCircle size={28} className="text-white" />
            </div>

            {/* Expanded text on hover */}
            <div className={`absolute right-16 top-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg shadow-lg transition-all duration-300 whitespace-nowrap ${
                isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
            }`}>
                <span className="text-sm font-medium">Chat with us</span>
            </div>
        </a>
    );
};

export default WhatsAppButton;

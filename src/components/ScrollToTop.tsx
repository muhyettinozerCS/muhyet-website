import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const ScrollToTop: React.FC = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisible = () => setVisible(window.scrollY > 600);
        window.addEventListener("scroll", toggleVisible, { passive: true });
        return () => window.removeEventListener("scroll", toggleVisible);
    }, []);

    return (
        <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={`fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full border border-zinc-200 bg-white/90 text-zinc-700 shadow-lg backdrop-blur transition-all duration-300 hover:text-zinc-900 ${
                visible ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"
            }`}
            aria-label="Sayfanın en üstüne dön"
        >
            <ArrowUp size={18} />
        </button>
    );
};

export default ScrollToTop;

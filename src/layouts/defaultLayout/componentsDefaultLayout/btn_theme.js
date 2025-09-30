import { useState } from "react";
import ModelTheme from "./modelTheme";
import './theme.scss'
function Theme() {
    const [showModalTheme, setShowModalTheme] = useState(false);

    const handleOpenModalTheme = () => {
        const modalRoot = document.getElementById("modal-root");
        if (modalRoot) {
            modalRoot.classList.add("tw-z-[999]");
        }
        setShowModalTheme(true);
    };

    const handleCloseModal = () => {
        const modalRoot = document.getElementById("modal-root");
        if (modalRoot) {
            modalRoot.classList.remove("tw-z-[999]");
        }
        setShowModalTheme(false);
    };


    return (
        <>
            <button
                onClick={handleOpenModalTheme}
                type="button"
                className="tw-p-2 tw-rounded-full tw-bg-black/60 hover:tw-bg-black dark:tw-bg-white/10 hover:tw-bg-white/20 tw-transition-all"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="tw-w-5 tw-h-5"
                >
                    <defs>
                        <linearGradient id="shirtGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#ff0000" />
                            <stop offset="50%" stopColor="#ff9900" />
                            <stop offset="100%" stopColor="#00ccff" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M6 3c.5 2 2 3 3 3h6c1 0 2.5-1 3-3l4 2-3 4v10a2 2 0 0 1-2 2h-3v-5h-4v5H6a2 2 0 0 1-2-2V9L1 5l5-2z"
                        fill="url(#shirtGradient)"
                    />
                </svg>
            </button>

            {/* Hiển thị modal nếu state là true */}
            {showModalTheme && <ModelTheme onClose={handleCloseModal} />}
        </>
    );
}

export default Theme;

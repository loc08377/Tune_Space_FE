import { useEffect, useState } from "react";


function Accordion({ title, defaultOpen = false, children }) {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div className="tw-border tw-border-gray-200 tw-rounded-xl tw-bg-white">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="tw-w-full tw-flex tw-items-center tw-justify-between tw-px-4 tw-py-3 tw-font-medium tw-text-left"
            >
                <span>{title}</span>
                <svg
                    className={`tw-w-4 tw-h-4 tw-transition-transform ${open ? "tw-rotate-180" : "tw-rotate-0"}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </button>
            {open && <div className="tw-border-t tw-border-gray-100 tw-p-4 tw-pt-3 tw-text-sm tw-text-gray-700">{children}</div>}
        </div>
    );
}

export default Accordion;
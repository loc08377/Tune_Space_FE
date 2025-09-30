export const Switch = ({ checked = false, onCheckedChange }) => {
    const toggle = () => {
        if (onCheckedChange) {
            onCheckedChange(!checked); // Gọi lại hàm onCheckedChange khi toggle
        }
    };

    return (
        <div
            onClick={toggle}
            className={`tw-w-12 tw-h-6 tw-flex tw-items-center tw-rounded-full tw-p-1 tw-cursor-pointer tw-transition ${
                checked ? "tw-bg-blue-600" : "tw-bg-gray-300"
            }`}
        >
            <div
                className={`tw-bg-white tw-w-4 tw-h-4 tw-rounded-full tw-shadow-md tw-transform tw-transition ${
                    checked ? "tw-translate-x-6" : "tw-translate-x-0"
                }`}
            ></div>
        </div>
    );
};


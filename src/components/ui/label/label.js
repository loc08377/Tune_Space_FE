export const Label = ({ htmlFor, children, className = "" }) => (
    <label
        htmlFor={htmlFor}
        className={`tw-block tw-text-sm tw-font-medium tw-text-gray-700 tw-mb-1 ${className}`}
    >
        {children}
    </label>
);

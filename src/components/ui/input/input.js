export const InputAdmin = ({
    type = "text",
    placeholder = "",
    value,
    onChange,
    className = "",
    ...rest // nhận các props còn lại như name, id,...
}) => {
    return (
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={`tw-border tw-px-3 tw-py-2 tw-rounded tw-w-full focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-blue-400 ${className}`}
            {...rest}
        />
    );
};


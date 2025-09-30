export const CardAdmin = ({ children, className = "" }) => {
    return (
        <div className={`tw-shadow-md tw-rounded-xl tw-p-4 ${className}`}>
            {children}
        </div>
    );
};

export const CardContentAdmin = ({ children, className = "" }) => {
    return <div className={className}>{children}</div>;
};

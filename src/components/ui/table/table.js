export const Table = ({ children, className = "" }) => {
    return (
        <div className="overflow-x-auto">
            <table className={`min-w-full text-left text-sm ${className}`}>
                {children}
            </table>
        </div>
    );
};

export const Thead = ({ children }) => {
    return (
        <thead className="bg-gray-100 text-gray-700">
            {children}
        </thead>
    );
};

export const Tbody = ({ children }) => {
    return (
        <tbody>
            {children}
        </tbody>
    );
};

export const Tr = ({ children, className = "" }) => {
    return (
        <tr className={`border-b hover:bg-gray-50 ${className}`}>
            {children}
        </tr>
    );
};

export const Th = ({ children, className = "" }) => {
    return (
        <th className={`px-4 py-2 font-medium ${className}`}>
            {children}
        </th>
    );
};

export const Td = ({ children, className = "" }) => {
    return (
        <td className={`px-4 py-2 ${className}`}>
            {children}
        </td>
    );
};


import { Navigate } from 'react-router-dom';
import { getCookie } from '../ultis/authUntil';
import { jwtDecode } from 'jwt-decode';
import { toast } from 'react-toastify';

const CreatorRoute = ({ children }) => {
    const token = getCookie("token");
    if (!token) {
        toast.warn("Vui lòng đăng nhập để tiếp tục!");
        return <Navigate to="/login" />;
    }

    try {
        const decoded = jwtDecode(token);
        
        if (decoded.role !== 'ROLE_CREATOR') {
            toast.error("Bạn không có quyền truy cập trang nhà sáng tạo!");
            return <Navigate to="/" />;
        }
        return children;
    } catch (error) {
        toast.error("Token không hợp lệ!");
        return <Navigate to="/login" />;
    }
};

export default CreatorRoute;

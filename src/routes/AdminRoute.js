import React from 'react';
import { Navigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { getCookie } from '../ultis/authUntil';
import { jwtDecode } from 'jwt-decode';
import { toast } from 'react-toastify';

const AdminRoute = ({ children }) => {
    const token = getCookie("token");
    if (!token) {
        toast.warn("Vui lòng đăng nhập để tiếp tục!");
        return <Navigate to="/login" />;
    }

    try {
        const decoded = jwtDecode(token);
        
        if (decoded.role !== 'ROLE_ADMIN') {
            toast.error("Bạn không có quyền truy cập trang quản trị!");
            return <Navigate to="/" />;
        }
        return children;
    } catch (error) {
        toast.error("Token không hợp lệ!");
        return <Navigate to="/login" />;
    }
};

export default AdminRoute;

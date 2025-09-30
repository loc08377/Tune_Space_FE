import axios from 'axios';
import Cookies from 'js-cookie';
import { toast } from 'react-toastify';
import validator from 'validator';
import { getCookie } from '../../ultis/authUntil';

const RequestApi = async ({
    pathParams,
    methodParams = 'GET',
    dataParams,
    queryParams,
    headersParams
}) => {
    try {
        const token = getCookie("token") || null;
        const headers = headersParams || {};

        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }
        
        // Xử lý queryParams
        const query = queryParams ? `?${new URLSearchParams(queryParams).toString()}` : '';
        const url = `${pathParams}${query}`;
        const res = await axios({
            method: methodParams,
            baseURL: process.env.REACT_APP_MUSIC_TUNE_SPACE,
            url: url,
            data: dataParams,
            headers: headers,
            // withCredentials: true,
        });

        // console.log('Response data:', res.data);
        return res.data;
    } catch (e) {
        if (e.response && e.response.data) {
            const backendMessage = e.response.data.message || "Có lỗi xảy ra từ phía máy chủ!";
            toast.error(backendMessage);
        } else {
            toast.error(e.message || "Lỗi không xác định!");
        }
        return null;
    }

};

export default RequestApi;
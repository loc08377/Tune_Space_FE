// này của nguyên
import actionTypes from "../actions/actionTypes";


const initialState = {
    message: "",
    isRegistered: false,
    isLoggedIn: false,
    otpSent: false,
    otpEmail: null
};

const authReducer = (state = initialState, action) => {
    switch (action.type) {
        case actionTypes.REGISTER_SUCCESS:
            return {
                ...state,
                isRegistered: true,
                message: action.payload,
            };
        case actionTypes.REGISTER_FAIL:
            return {
                ...state,
                isRegistered: false,
                message: action.payload,
            };
        case actionTypes.RESET_REGISTRATION_STATUS:
            return {
                ...state,
                isRegistered: false,
                message: "",
            };
        case actionTypes.SEND_OTP_SUCCESS:
            return {
                ...state,
                otpSent: true,
                otpEmail: action.payload.email,
                message: action.payload.message
            };
        case actionTypes.SEND_OTP_FAIL:
            return {
                ...state,
                otpSent: false,
                otpEmail: null,
                message: action.payload
            };
        case actionTypes.LOGIN_SUCCESS:
            return {
                ...state,
                isLoggedIn: true,
                role: action.payload.role,   
                userInfo: { vip: action.payload.vip }, 
                message: "Đăng nhập thành công!"
            };

        case actionTypes.LOGIN_FAIL:
            return {
                ...state,
                isLoggedIn: false,
                role: null,
                userInfo: null,
                message: "Email hoặc mật khẩu không đúng"
            };

        case actionTypes.GET_USER_INFO_SUCCESS:
            return {
                ...state,
                userInfo: action.payload,
            };
        case actionTypes.GET_USER_INFO_FAIL:
            return {
                ...state,
                userInfo: null,
            };

        case actionTypes.SET_USER_ROLE:
            return {
                ...state,
                role: action.payload
            };

        case actionTypes.LOGOUT:
            return {
                ...state,
                token: null,
                isLoggedIn: false,
                role: null,
                userInfo: null,
                message: "Đăng xuất thành công!"
            };
        default:
            return state;
    }
};

export default authReducer;

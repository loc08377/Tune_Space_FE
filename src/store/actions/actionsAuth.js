// Này của nguyên
import RequestApi from "../../service/requestAPI/requestAPI";
import actionTypes from "./actionTypes";
import qs from 'qs'; 
import Cookies from "js-cookie";


export const sendOtpForRegister = (email) => async (dispatch) => {
  try {
    const res = await RequestApi({
      methodParams: "POST",
      pathParams: "auth/send-otp-register",
      dataParams: { email }
    });

    if (res.status === 0) {
      // Lấy otpToken (chuỗi hoặc trong object)
      const otpToken =
        typeof res.data === "string" ? res.data : res.data?.otp;

      if (otpToken) {
        Cookies.set("otp_register", otpToken, {
          expires: 1 / 288,              // 5 phút
          sameSite: "Strict",
          secure: window.location.protocol === "https:",
          path: "/"
        });
      }

      dispatch({
        type: actionTypes.SEND_OTP_SUCCESS,
        payload: { message: res.message, email }
      });
      return true;
    }

    dispatch({
      type: actionTypes.SEND_OTP_FAIL,
      payload: res.message || "Gửi OTP thất bại"
    });
    return false;
  } catch (err) {
    const msg =
      err?.response?.data?.message || "Lỗi khi gửi OTP";
    dispatch({ type: actionTypes.SEND_OTP_FAIL, payload: msg });
    return false;
  }
};

// ─────────────────────────────────────────────────────────────
// 2️⃣ Đăng ký
// ─────────────────────────────────────────────────────────────
export const registerUser = (form) => async (dispatch) => {
  try {
    const otpToken = Cookies.get("otp_register"); // đã lưu ở step 1
    const payload  = { ...form, otpToken };    // gửi kèm lên server

    const res = await RequestApi({
      methodParams: "POST",
      pathParams: "auth/register",
      dataParams: payload
    });

    if (res.status === 0) {
      dispatch({
        type: actionTypes.REGISTER_SUCCESS,
        payload: res.message
      });
      Cookies.remove("otp_register", { path: "/" }); // xoá ngay sau khi dùng
      return true;
    }

    dispatch({
      type: actionTypes.REGISTER_FAIL,
      payload: res.message || "Đăng ký thất bại"
    });
    return false;
  } catch (err) {
    const msg =
      err?.response?.data?.message || "Lỗi trong quá trình đăng ký";
    dispatch({ type: actionTypes.REGISTER_FAIL, payload: msg });
    return false;
  }
};


export const loginUser = async (email, password) => {
    try {
        const response = await RequestApi({
            pathParams: `auth/login`,
            methodParams: 'POST',
            dataParams: qs.stringify({ email, password }),
            headersParams: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });

        if (response && response.status === 0) {
            const token = response.data;

            // Lưu token vào cookie
            const expirationDate = new Date();
            expirationDate.setTime(expirationDate.getTime() + (24 * 60 * 60 * 1000)); // 1 ngày

            document.cookie = `token=${token}; expires=${expirationDate.toUTCString()}; path=/`;

            // Lấy thông tin người dùng
            const userInfoResponse = await RequestApi({
                methodParams: "GET",
                pathParams: "auth/info",
                headersParams: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (userInfoResponse.status === 0) {
                const user = userInfoResponse.data;
                
                // Lưu userInfo vào cookie
                document.cookie = `userInfo=${encodeURIComponent(JSON.stringify(user))}; expires=${expirationDate.toUTCString()}; path=/`;

                return user.role;
            }
        } else {
            throw new Error(response?.message || "Đăng nhập thất bại");
        }
    } catch (error) {
        throw new Error("Email hoặc mật khẩu không đúng");
    }
};


export const resetRegistrationStatus = () => ({
    type: "RESET_REGISTRATION_STATUS"
});

export const logoutUser = (navigate) => {
    return (dispatch) => {
        // Lấy tất cả cookie
        const cookies = document.cookie.split(";");

        // Xóa tất cả cookie
        cookies.forEach(cookie => {
            const cookieName = cookie.split("=")[0].trim();
            document.cookie = `${cookieName}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;`;
        });

        localStorage.setItem("checkVip", "false");
        // Đăng xuất người dùng
        dispatch({ type: "LOGOUT" });

        // Chuyển hướng về trang đăng nhập
        navigate("/login");
    };
};


export const getUserInfo = () => async (dispatch) => {
    try {
        // Lấy token từ cookie
        const token = document.cookie
            .split("; ")
            .find(row => row.startsWith("token="))
            ?.split("=")[1];

        if (!token) {
            dispatch({
                type: actionTypes.GET_USER_INFO_FAIL,
                payload: "Không tìm thấy token!",
            });
            return;
        }

        const response = await RequestApi({
            methodParams: "GET",
            pathParams: "auth/info",
            headersParams: {
                Authorization: `Bearer ${token}`
            }
        });

        if (response.status === 0) {
            const { role } = response.data;
            // Cập nhật thông tin người dùng vào store
            dispatch({
                type: actionTypes.GET_USER_INFO_SUCCESS,
                payload: response.data
            });

            dispatch({
                type: actionTypes.SET_USER_ROLE,
                payload: role
            });

        } else {
            dispatch({
                type: actionTypes.GET_USER_INFO_FAIL,
                payload: response.message
            });
        }
    } catch (error) {
        dispatch({
            type: actionTypes.GET_USER_INFO_FAIL,
            payload: "Lỗi khi lấy thông tin người dùng!"
        });
    }
};





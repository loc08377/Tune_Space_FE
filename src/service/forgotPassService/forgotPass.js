// src/services/authService.js
import axios   from "axios";
import Cookies from "js-cookie";
import Swal    from "sweetalert2";

const API =  "http://localhost:8080";
const cookieOpts = { sameSite: "Strict", secure: window.location.protocol === "https:" };

/* Gửi OTP */
export async function sendForgotOtp(email) {
  if (!email.trim()) throw new Error("Vui lòng nhập email!");

  const { data } = await axios.post(`${API}/auth/send-otp`, { email });

  if (data.status !== 0) throw new Error(data.message || "Gửi OTP thất bại!");

  const { otpToken, emailToken } = data.data || {};
  Cookies.set("otp_token",   otpToken,  { ...cookieOpts, expires: 1 / 288 });
  Cookies.set("email_token", emailToken, { ...cookieOpts, expires: 1 / 144 });

  return data.message;                 // trả về cho component
}

/* Xác minh OTP */
export async function verifyForgotOtp(otp) {
  if (!otp || otp.length !== 6) throw new Error("Vui lòng nhập mã OTP hợp lệ!");

  const otpToken = Cookies.get("otp_token");
  if (!otpToken) throw new Error("OTP đã hết hạn hoặc không tồn tại!");

  const { data } = await axios.post(`${API}/auth/verify-otp`, { otp, otpToken });

  if (data.status !== 0) throw new Error(data.message || "Xác minh thất bại!");

  return data.message;
}

/* Đặt lại mật khẩu */
export async function resetPassword(newPwd, confirmPwd) {
  if (newPwd.length < 6) throw new Error("Mật khẩu phải có ít nhất 6 ký tự!");
  if (newPwd !== confirmPwd) throw new Error("Mật khẩu xác nhận không khớp!");

  const emailToken = Cookies.get("email_token");
  if (!emailToken) throw new Error("Thông tin xác thực đã hết hạn. Vui lòng thử lại.");

  const { data } = await axios.post(`${API}/auth/reset-password`, { newPassword: newPwd, emailToken });

  if (data.status !== 0) throw new Error(data.message || "Đặt lại mật khẩu thất bại!");

  // Dọn cookie sau thành công
  Cookies.remove("email_token");
  Cookies.remove("otp_token");
  return data.message;
}

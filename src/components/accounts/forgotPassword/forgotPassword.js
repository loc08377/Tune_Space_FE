import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

const API = "http://localhost:8080"; // đổi khi deploy

function ForgotPassword({ isPresent }) {
  const [email, setEmail] = useState("");
  const [isLoading, setLoad] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      // return Swal.fire("Lỗi!", "Vui lòng nhập email!", "error");
      return toast.error("Vui lòng nhập email!");
    }

    setLoad(true);
    try {
      const { data } = await axios.post(`${API}/auth/send-otp`, { email });

      if (data.status === 0) {
        const { otpToken, emailToken } = data.data || {};

        Cookies.set("otp_token", otpToken, { expires: 1 / 288, sameSite: "Strict" });
        Cookies.set("email_token", emailToken, { expires: 1 / 144, sameSite: "Strict" });

        // await Swal.fire("Thành công!", data.message, "success");
        await toast.success(data.message || "Gửi OTP thành công!");
        navigate("/otpVerify");
      } else {
        // Swal.fire("Lỗi!", data.message || "Gửi OTP thất bại!", "error");
        toast.error(data.message || "Gửi OTP thất bại!");
      }
    } catch (err) {
      // Swal.fire(
      //   "Lỗi!",
      //   err.response?.data?.message || "Không thể gửi OTP!",
      //   "error"
      // );
      toast.error(err.response?.data?.message || "Không thể gửi OTP!");
    } finally {
      setLoad(false);
    }
  };

  return (
    <div className="tw-flex tw-items-center tw-justify-center tw-min-h-screen tw-bg-black">
      <div className="tw-bg-neutral-900 tw-p-8 tw-rounded-2xl tw-shadow-lg tw-w-full tw-max-w-md">
        {/* Tiêu đề */}
        <h2 className="tw-text-white tw-text-2xl tw-font-bold tw-text-center tw-mb-6">
          Quên mật khẩu
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="tw-space-y-4">
          {/* Email */}
          <div>
            <input
              required
              type="email"
              placeholder="Nhập email của bạn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="tw-w-full tw-bg-neutral-800 tw-px-4 tw-py-2 tw-rounded-lg tw-text-white placeholder:tw-text-neutral-500 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-blue-500"
            />
          </div>

          {/* Nút gửi */}
          <button
            type="submit"
            disabled={isLoading}
            className="tw-w-full tw-bg-white tw-text-black tw-py-2 tw-rounded-lg tw-font-medium hover:tw-bg-neutral-200 disabled:tw-opacity-50"
          >
            {isLoading ? "Đang gửi OTP..." : "Gửi mã OTP"}
          </button>
        </form>

        {/* Link */}
        <div className="tw-text-center tw-mt-4 tw-text-sm">
          <p className={isPresent ? "tw-hidden" : "tw-text-neutral-400"}>
            Bạn đã có tài khoản?{" "}
            <Link to="/login" className="tw-text-white tw-font-medium hover:tw-underline">
              Đăng nhập
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;

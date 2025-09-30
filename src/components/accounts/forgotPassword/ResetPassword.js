import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import validator from "validator";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

function ResetPassword() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPasswordError("");

    if (!validator.isLength(newPassword, { min: 6 })) {
      setPasswordError("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    if (newPassword !== confirmPassword) {
      // Swal.fire("Lỗi!", "Mật khẩu xác nhận không khớp!", "error");
      toast.error("Mật khẩu xác nhận không khớp!");
      return;
    }

    const emailToken = Cookies.get("email_token");
    if (!emailToken) {
      // Swal.fire(
      //   "Hết hạn!",
      //   "Thông tin xác thực đã hết hạn. Vui lòng thử lại.",
      //   "error"
      // ).then(() => navigate("/forgotPassword"));
      toast.error("Thông tin xác thực đã hết hạn. Vui lòng thử lại.").then(() => navigate("/forgotPassword"));
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/auth/reset-password", {
        newPassword,
        emailToken,
      });

      if (res.data.status === 0) {
        Swal.fire("Thành công!", res.data.message, "success").then(() => {
          Cookies.remove("email_token");
          Cookies.remove("otp_token");
          navigate("/login");
        });
      } else {
        Swal.fire("Lỗi!", res.data.message || "Đặt lại mật khẩu thất bại!", "error");
      }
    } catch (err) {
      Swal.fire(
        "Lỗi!",
        err.response?.data?.message || "Đặt lại mật khẩu thất bại!",
        "error"
      );
    }
  };

  return (
    <div className="tw-flex tw-items-center tw-justify-center tw-min-h-screen tw-bg-black">
      <div className="tw-bg-neutral-900 tw-p-8 tw-rounded-2xl tw-shadow-lg tw-w-full tw-max-w-md">
        {/* Tiêu đề */}
        <h2 className="tw-text-white tw-text-2xl tw-font-bold tw-text-center tw-mb-6">
          Đặt lại mật khẩu
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="tw-space-y-4">
          {/* Mật khẩu mới */}
          <div>
            <input
              required
              type="password"
              placeholder="Nhập mật khẩu mới"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="tw-w-full tw-bg-neutral-800 tw-px-4 tw-py-2 tw-rounded-lg tw-text-white placeholder:tw-text-neutral-500 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-blue-500"
            />
            {passwordError && (
              <p className="tw-text-red-500 tw-text-sm tw-mt-1">{passwordError}</p>
            )}
          </div>

          {/* Xác nhận mật khẩu */}
          <div>
            <input
              required
              type="password"
              placeholder="Xác nhận mật khẩu"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="tw-w-full tw-bg-neutral-800 tw-px-4 tw-py-2 tw-rounded-lg tw-text-white placeholder:tw-text-neutral-500 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-blue-500"
            />
          </div>

          {/* Nút đặt lại */}
          <button
            type="submit"
            className="tw-w-full tw-bg-white tw-text-black tw-py-2 tw-rounded-lg tw-font-medium hover:tw-bg-neutral-200"
          >
            Đặt lại mật khẩu
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;

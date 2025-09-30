import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import Swal from "sweetalert2";
import { toast } from "react-toastify";


function OtpVerify() {
  const [otpValues, setOtpValues] = useState(Array(6).fill(""));
  const inputsRef = useRef([]);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [isRedirecting, setIsRedirecting] = useState(false);


  const handleChange = (value, index) => {
    if (/^\d?$/.test(value)) { // chỉ cho nhập 1 số
      const newOtp = [...otpValues];
      newOtp[index] = value;
      setOtpValues(newOtp);

      if (value && index < 5) {
        inputsRef.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otp = otpValues.join("");

    if (otp.length !== 6) {
      // return Swal.fire("Lỗi!", "Vui lòng nhập mã OTP hợp lệ!", "error");
      return toast.error("Vui lòng nhập mã OTP hợp lệ!");
    }

    const otpToken = Cookies.get("otp_token");
    if (!otpToken) {
      // return Swal.fire("Hết hạn!", "OTP đã hết hạn hoặc không tồn tại!", "error");
      return toast.error("OTP đã hết hạn hoặc không tồn tại!");
    }

    setIsLoading(true);
    try {
      const res = await axios.post("http://localhost:8080/auth/verify-otp", { otp, otpToken });

      if (res.data.status === 0) {
        setIsRedirecting(true);
        toast.success(res.data.message || "Xác minh thành công!", {
          onClose: () => {
            navigate("/resetPassword");
          }
        });
      }
      else {
        // Swal.fire("Sai mã OTP!", res.data.message || "Xác minh thất bại!", "error");
        toast.error(res.data.message || "Xác minh thất bại!");
      }
    } catch (err) {
      // Swal.fire("Lỗi!", err.response?.data?.message || "Xác minh thất bại!", "error");
      toast.error(err.response?.data?.message || "Xác minh thất bại!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="tw-flex tw-items-center tw-justify-center tw-min-h-screen tw-bg-black">
      <div className="tw-bg-neutral-900 tw-p-8 tw-rounded-2xl tw-shadow-lg tw-w-full tw-max-w-md">
        <h2 className="tw-text-white tw-text-2xl tw-font-bold tw-text-center tw-mb-6">
          Xác nhận OTP
        </h2>

        <form onSubmit={handleSubmit} className="tw-space-y-6">
          {/* Các ô nhập OTP */}
          <div className="tw-flex tw-justify-between">
            {otpValues.map((val, index) => (
              <input
                key={index}
                ref={(el) => (inputsRef.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={val}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="tw-w-12 tw-h-12 tw-text-center tw-text-xl tw-font-bold tw-text-black tw-rounded-lg tw-border tw-border-gray-400 focus:tw-outline-none focus:tw-border-blue-500"
              />
            ))}
          </div>

          {/* Nút xác nhận */}
          <button
            type="submit"
            disabled={isLoading || isRedirecting}
            className="tw-w-full tw-bg-white tw-text-black tw-py-2 tw-rounded-lg tw-font-medium hover:tw-bg-neutral-200 disabled:tw-opacity-50"
          >
            {isRedirecting
              ? "Đang chuyển trang..."
              : isLoading
                ? "Đang xác nhận..."
                : "Xác nhận"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default OtpVerify;

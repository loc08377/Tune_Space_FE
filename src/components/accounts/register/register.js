import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { registerUser, sendOtpForRegister, resetRegistrationStatus } from "../../../store/actions/actionsAuth";
import validator from "validator";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { AiOutlineEye, AiOutlineEyeInvisible, AiOutlineMail, AiOutlineLock } from "react-icons/ai";
import { FiUser, FiPhone } from "react-icons/fi";
import { BiKey } from "react-icons/bi";
import { HiOutlineUser } from "react-icons/hi";



function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { message, isRegistered } = useSelector((state) => state.auth);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [otpSent, setOtpSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    otp: ""
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = {};
    if (!form.fullName.trim()) {
      newErrors.fullName = "Họ và tên không được để trống";
      isValid = false;
    }
    if (!form.phone) {
      newErrors.phone = "Số điện thoại không được để trống";
      isValid = false;
    } else if (!validator.isMobilePhone(form.phone, "vi-VN")) {
      newErrors.phone = "Số điện thoại không hợp lệ";
      isValid = false;
    }
    if (!form.email) {
      newErrors.email = "Email không được để trống";
      isValid = false;
    } else if (!validator.isEmail(form.email)) {
      newErrors.email = "Email không hợp lệ";
      isValid = false;
    }
    if (!form.password) {
      newErrors.password = "Mật khẩu không được để trống";
      isValid = false;
    } else if (!validator.isLength(form.password, { min: 6 })) {
      newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự";
      isValid = false;
    }
    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Vui lòng xác nhận mật khẩu";
      isValid = false;
    } else if (form.confirmPassword !== form.password) {
      newErrors.confirmPassword = "Mật khẩu xác nhận không khớp";
      isValid = false;
    }
    if (otpSent && !form.otp) {
      newErrors.otp = "Vui lòng nhập OTP";
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;
  };

  const handleSendOtp = async () => {
    if (!form.email || !validator.isEmail(form.email)) {
      setErrors({ ...errors, email: "Vui lòng nhập email hợp lệ" });
      return;
    }
    setIsSendingOtp(true);
    const success = await dispatch(sendOtpForRegister(form.email));
    setIsSendingOtp(false);
    if (success) {
      setOtpSent(true);
      setCountdown(60);
      // Swal.fire({ icon: "success", title: "OTP đã gửi", text: "Vui lòng kiểm tra email." });
      toast.success("OTP đã gửi. Vui lòng kiểm tra email.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      if (!otpSent) {
        // Swal.fire({ icon: "warning", title: "Chưa gửi OTP", text: "Vui lòng gửi OTP trước." });
        toast.warning("Vui lòng gửi OTP trước.");
        return;
      }
      const success = await dispatch(registerUser(form));
      if (success) {
        setForm({ fullName: "", phone: "", email: "", password: "", confirmPassword: "", otp: "" });
        setOtpSent(false);
      }
    }
  };

  useEffect(() => {
    if (isRegistered) {
      // Swal.fire({ icon: "success", title: "Đăng ký thành công!", text: "Vui lòng đăng nhập." });
      toast.success("Đăng ký thành công! Vui lòng đăng nhập.");
      navigate("/login");
    }
    return () => dispatch(resetRegistrationStatus());
  }, [isRegistered, navigate, dispatch]);

  useEffect(() => {
    if (message && !isRegistered) {
      // Swal.fire({ icon: "error", title: "Đăng ký thất bại!", text: message });
      // toast.error("Đăng ký thất bại! ");
      console.log("message ne: " + message);
      dispatch(resetRegistrationStatus());
    }
  }, [message, isRegistered, dispatch]);

  useEffect(() => {
    let timer;
    if (countdown > 0) timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  return (
    <div className="tw-min-h-screen tw-flex tw-items-center tw-justify-center tw-bg-black">

      <div className="tw-bg-neutral-900 tw-px-8 tw-py-10 tw-rounded-2xl tw-shadow-lg tw-w-full tw-max-w-md tw-text-white">

        <div className="tw-flex tw-justify-center tw-mb-4">
          <div className="tw-bg-neutral-800 tw-p-3 tw-rounded-full">
            <HiOutlineUser className="tw-text-3xl" />
          </div>
        </div>

        <h2 className="tw-text-2xl tw-font-bold tw-text-center">Đăng ký</h2>
        <form className="tw-mt-6 tw-space-y-4" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div>
            <label className="tw-block tw-text-sm tw-font-medium tw-mb-1">Họ và tên</label>
            <div className="tw-relative">
              <FiUser className="tw-absolute tw-left-3 tw-top-1/2 -tw-translate-y-1/2 tw-text-neutral-400" />
              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Nhập họ và tên"
                className="tw-w-full tw-bg-neutral-700 tw-pl-10 tw-pr-4 tw-py-2 tw-rounded-lg focus:tw-ring-2 focus:tw-ring-blue-500"
              />
            </div>
            {errors.fullName && <p className="tw-text-red-500 tw-text-sm">{errors.fullName}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="tw-block tw-text-sm tw-font-medium tw-mb-1">Số điện thoại</label>
            <div className="tw-relative">
              <FiPhone className="tw-absolute tw-left-3 tw-top-1/2 -tw-translate-y-1/2 tw-text-neutral-400" />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Nhập số điện thoại"
                className="tw-w-full tw-bg-neutral-700 tw-pl-10 tw-pr-4 tw-py-2 tw-rounded-lg focus:tw-ring-2 focus:tw-ring-blue-500"
              />
            </div>
            {errors.phone && <p className="tw-text-red-500 tw-text-sm">{errors.phone}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="tw-block tw-text-sm tw-font-medium tw-mb-1">Email</label>
            <div className="tw-relative">
              <AiOutlineMail className="tw-absolute tw-left-3 tw-top-1/2 -tw-translate-y-1/2 tw-text-neutral-400" />
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Nhập email"
                className="tw-w-full tw-bg-neutral-700 tw-pl-10 tw-pr-4 tw-py-2 tw-rounded-lg focus:tw-ring-2 focus:tw-ring-blue-500"
              />
            </div>
            {errors.email && <p className="tw-text-red-500 tw-text-sm">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="tw-block tw-text-sm tw-font-medium tw-mb-1">Mật khẩu</label>
            <div className="tw-relative">
              <AiOutlineLock className="tw-absolute tw-left-3 tw-top-1/2 -tw-translate-y-1/2 tw-text-neutral-400" />
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                placeholder="Nhập mật khẩu"
                className="tw-w-full tw-bg-neutral-700 tw-pl-10 tw-pr-10 tw-py-2 tw-rounded-lg focus:tw-ring-2 focus:tw-ring-blue-500"
              />
              <div
                onClick={() => setShowPassword(!showPassword)}
                className="tw-absolute tw-inset-y-0 tw-right-3 tw-flex tw-items-center tw-cursor-pointer"
              >
                {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </div>
            </div>
            {errors.password && <p className="tw-text-red-500 tw-text-sm">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="tw-block tw-text-sm tw-font-medium tw-mb-1">Xác nhận mật khẩu</label>
            <div className="tw-relative">
              <AiOutlineLock className="tw-absolute tw-left-3 tw-top-1/2 -tw-translate-y-1/2 tw-text-neutral-400" />
              <input
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Nhập lại mật khẩu"
                className="tw-w-full tw-bg-neutral-700 tw-pl-10 tw-pr-10 tw-py-2 tw-rounded-lg focus:tw-ring-2 focus:tw-ring-blue-500"
              />
              <div
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="tw-absolute tw-inset-y-0 tw-right-3 tw-flex tw-items-center tw-cursor-pointer"
              >
                {showConfirmPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </div>
            </div>
            {errors.confirmPassword && <p className="tw-text-red-500 tw-text-sm">{errors.confirmPassword}</p>}
          </div>

          {/* OTP */}
          {otpSent && (
            <div>
              <label className="tw-block tw-text-sm tw-font-medium tw-mb-1">Mã OTP</label>
              <div className="tw-relative">
                <BiKey className="tw-absolute tw-left-3 tw-top-1/2 -tw-translate-y-1/2 tw-text-neutral-400" />
                <input
                  name="otp"
                  value={form.otp}
                  onChange={handleChange}
                  placeholder="Nhập mã OTP"
                  className="tw-w-full tw-bg-neutral-700 tw-pl-10 tw-pr-4 tw-py-2 tw-rounded-lg focus:tw-ring-2 focus:tw-ring-blue-500"
                />
              </div>
              {errors.otp && <p className="tw-text-red-500 tw-text-sm">{errors.otp}</p>}
            </div>
          )}

          {/* Actions */}
          {!otpSent ? (
            <button
              type="button"
              onClick={handleSendOtp}
              disabled={isSendingOtp || countdown > 0}
              className="tw-w-full tw-py-2 tw-text-black tw-bg-white hover:tw-bg-neutral-200 tw-rounded-lg disabled:tw-opacity-50"
            >
              {isSendingOtp
                ? "Đang gửi..."
                : countdown > 0
                  ? `Gửi lại OTP (${countdown}s)`
                  : "Gửi OTP"}
            </button>
          ) : (
            <>
              <button
                type="submit"
                className="tw-w-full tw-py-2 tw-text-black tw-bg-white hover:tw-bg-neutral-200 tw-rounded-lg"
              >
                Đăng ký
              </button>
              <p
                onClick={countdown === 0 && !isSendingOtp ? handleSendOtp : undefined}
                className={`tw-text-sm tw-text-blue-400 tw-text-center tw-mt-2 tw-underline hover:tw-text-blue-500 ${countdown > 0 || isSendingOtp ? "tw-opacity-50 tw-pointer-events-none" : ""
                  }`}
              >
                {isSendingOtp
                  ? "Đang gửi lại mã..."
                  : countdown > 0
                    ? `Gửi lại mã OTP (${countdown}s)`
                    : "Gửi lại mã OTP"}
              </p>
            </>
          )}
        </form>
        <p className="tw-text-center tw-text-sm tw-mt-4">
          Bạn đã có tài khoản?{" "}
          <Link to="/login" className="tw-text-blue-400 hover:tw-text-blue-500">
            Đăng nhập
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;

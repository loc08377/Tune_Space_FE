import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, resetRegistrationStatus } from "../../../store/actions/actionsAuth";
import { useDispatch } from "react-redux";
import { FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaXTwitter } from "react-icons/fa6";
import { HiOutlineUser } from "react-icons/hi";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    dispatch(resetRegistrationStatus());
  }, [dispatch]);

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      newErrors.email = "Email không được để trống";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Email không đúng định dạng";
    }

    if (!password) {
      newErrors.password = "Mật khẩu không được để trống";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!validateForm()) return;

    try {
      const role = await loginUser(email, password);
      if (role === 0) {
        window.location.href = "/admin";
      } else if (role === 2) {
        window.location.href = "/creator";
      } else {
        window.location.href = "/";
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="tw-min-h-screen tw-flex tw-items-center tw-justify-center tw-bg-black">
      <div className="tw-bg-neutral-900 tw-px-8 tw-py-10 tw-rounded-2xl tw-shadow-lg tw-w-full tw-max-w-sm tw-text-white">

        {/* Icon user */}
        <div className="tw-flex tw-justify-center tw-mb-4">
          <div className="tw-bg-neutral-800 tw-p-3 tw-rounded-full">
            <HiOutlineUser className="tw-text-3xl" />
          </div>
        </div>

        {/* Title */}
        <h2 className="tw-text-2xl tw-font-bold tw-text-center">Chào bạn</h2>
        <p className="tw-text-neutral-400 tw-text-center tw-mb-6">Nhập thông tin của bạn để đăng nhập</p>

        {/* Social buttons */}
        {/* <div className="tw-flex tw-gap-3 tw-mb-4">
          <button className="tw-flex-1 tw-bg-neutral-800 tw-rounded-lg tw-flex tw-justify-center tw-items-center tw-py-2 hover:tw-bg-neutral-700">
            <FaApple className="tw-text-2xl" />
          </button>
          <button className="tw-flex-1 tw-bg-neutral-800 tw-rounded-lg tw-flex tw-justify-center tw-items-center tw-py-2 hover:tw-bg-neutral-700">
            <FcGoogle className="tw-text-2xl" />
          </button>
          <button className="tw-flex-1 tw-bg-neutral-800 tw-rounded-lg tw-flex tw-justify-center tw-items-center tw-py-2 hover:tw-bg-neutral-700">
            <FaXTwitter className="tw-text-xl" />
          </button>
        </div> */}

        {/* Divider */}
        {/* <div className="tw-flex tw-items-center tw-my-4">
          <hr className="tw-flex-1 tw-border-neutral-700" />
          <span className="tw-text-xs tw-text-neutral-500 tw-px-2">OR CONTINUE WITH</span>
          <hr className="tw-flex-1 tw-border-neutral-700" />
        </div> */}

        {/* Form */}
        <form onSubmit={handleSubmit} className="tw-space-y-4">
          {/* Email */}
          <div>
            <label className="tw-block tw-text-sm tw-font-medium tw-mb-1">Email</label>
            <input
              type="email"
              placeholder="Nhập email của bạn"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="tw-w-full tw-bg-neutral-800 tw-px-4 tw-py-2 tw-rounded-lg tw-text-white placeholder:tw-text-neutral-500 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-blue-500"
            />
            {errors.email && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div >
            <label className="tw-block tw-text-sm tw-font-medium tw-mb-1">Mật khẩu</label>
            <div className="tw-relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Nhập mật khẩu"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="tw-w-full tw-bg-neutral-800 tw-px-4 tw-py-2 tw-rounded-lg tw-text-white placeholder:tw-text-neutral-500 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-blue-500"
              />
              <div
                onClick={() => setShowPassword(!showPassword)}
                className="tw-absolute tw-top-1/2 tw-right-3 tw-flex -tw-translate-y-1/2 tw-cursor-pointer"
              >
                {showPassword ? (
                  <AiOutlineEyeInvisible className="tw-text-neutral-400 tw-text-xl" />
                ) : (
                  <AiOutlineEye className="tw-text-neutral-400 tw-text-xl" />
                )}
              </div>
              {errors.password && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.password}</p>}
            </div>
          </div>

          {message && <p className="tw-text-red-500 tw-text-center tw-text-sm">{message}</p>}

          {/* Sign in button */}
          <button
            type="submit"
            className="tw-w-full tw-bg-white tw-text-black tw-py-2 tw-rounded-lg tw-font-medium hover:tw-bg-neutral-200"
          >
            Đăng nhập
          </button>
        </form>

        {/* Links */}
        <div className="tw-text-center tw-mt-4 tw-text-sm">
          <span className="tw-text-neutral-400">Bạn chưa có tài khoản? </span>
          <Link to="/register" className="tw-text-white tw-font-medium hover:tw-underline">Đăng ký</Link>
        </div>
        <div className="tw-text-center tw-mt-2">
          <Link to="/forgotPassword" className="tw-text-neutral-400 tw-text-sm hover:tw-underline">
            Quên mật khẩu?
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;

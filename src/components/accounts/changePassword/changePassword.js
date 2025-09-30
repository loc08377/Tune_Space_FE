import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import validator from 'validator';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import { HiOutlineUser } from 'react-icons/hi';
import RequestApi from '../../../service/requestAPI/requestAPI';

const ChangePassword = () => {
  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setFormErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const validateForm = () => {
    const errors = {};

    if (validator.isEmpty(formData.oldPassword)) {
      errors.oldPassword = 'Vui lòng nhập mật khẩu hiện tại';
    }

    if (!validator.isLength(formData.newPassword, { min: 6 })) {
      errors.newPassword = 'Mật khẩu mới phải có ít nhất 6 ký tự';
    }

    if (formData.newPassword !== formData.confirmPassword) {
      errors.confirmPassword = 'Mật khẩu nhập lại không khớp';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Vui lòng kiểm tra lại các trường thông tin.");
      return;
    }

    const res = await RequestApi({
      pathParams: '/auth/change-password',
      methodParams: 'POST',
      dataParams: {
        oldPassword: formData.oldPassword,
        newPassword: formData.newPassword
      }
    });

    if (res && res.status === 0) {
      toast.success("Đổi mật khẩu thành công!");
      setFormData({ oldPassword: '', newPassword: '', confirmPassword: '' });
    }
  };

  return (
    <div className=" tw-flex tw-items-center tw-justify-center">
      <div className="tw-bg-neutral-900 tw-px-8 tw-py-10 tw-rounded-2xl tw-shadow-lg tw-w-[400px] tw-max-w-sm tw-text-white">
        
        {/* Icon user */}
        <div className="tw-flex tw-justify-center tw-mb-4">
          <div className="tw-bg-neutral-800 tw-p-3 tw-rounded-full">
            <HiOutlineUser className="tw-text-3xl" />
          </div>
        </div>

        {/* Title */}
        <h2 className="tw-text-2xl tw-font-bold tw-text-center">Đổi mật khẩu</h2>
        <p className="tw-text-neutral-400 tw-text-center tw-mb-6">Vui lòng nhập thông tin để thay đổi mật khẩu</p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="tw-space-y-4">
          
          {/* Old password */}
          <div className="tw-relative">
            <input
              type={showOldPassword ? "text" : "password"}
              placeholder="Mật khẩu hiện tại"
              name="oldPassword"
              value={formData.oldPassword}
              onChange={handleChange}
              className="tw-w-full tw-bg-neutral-800 tw-px-4 tw-py-2 tw-rounded-lg tw-text-white placeholder:tw-text-neutral-500 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-blue-500"
            />
            <div
              onClick={() => setShowOldPassword(!showOldPassword)}
              className="tw-absolute tw-top-1/2 tw-right-3 tw-flex -tw-translate-y-1/2 tw-cursor-pointer"
            >
              {showOldPassword ? (
                <AiOutlineEyeInvisible className="tw-text-neutral-400 tw-text-xl" />
              ) : (
                <AiOutlineEye className="tw-text-neutral-400 tw-text-xl" />
              )}
            </div>
            {formErrors.oldPassword && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{formErrors.oldPassword}</p>}
          </div>

          {/* New password */}
          <div className="tw-relative">
            <input
              type={showNewPassword ? "text" : "password"}
              placeholder="Mật khẩu mới"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              className="tw-w-full tw-bg-neutral-800 tw-px-4 tw-py-2 tw-rounded-lg tw-text-white placeholder:tw-text-neutral-500 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-blue-500"
            />
            <div
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="tw-absolute tw-top-1/2 tw-right-3 tw-flex -tw-translate-y-1/2 tw-cursor-pointer"
            >
              {showNewPassword ? (
                <AiOutlineEyeInvisible className="tw-text-neutral-400 tw-text-xl" />
              ) : (
                <AiOutlineEye className="tw-text-neutral-400 tw-text-xl" />
              )}
            </div>
            {formErrors.newPassword && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{formErrors.newPassword}</p>}
          </div>

          {/* Confirm password */}
          <div className="tw-relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Nhập lại mật khẩu mới"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="tw-w-full tw-bg-neutral-800 tw-px-4 tw-py-2 tw-rounded-lg tw-text-white placeholder:tw-text-neutral-500 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-blue-500"
            />
            <div
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="tw-absolute tw-top-1/2 tw-right-3 tw-flex -tw-translate-y-1/2 tw-cursor-pointer"
            >
              {showConfirmPassword ? (
                <AiOutlineEyeInvisible className="tw-text-neutral-400 tw-text-xl" />
              ) : (
                <AiOutlineEye className="tw-text-neutral-400 tw-text-xl" />
              )}
            </div>
            {formErrors.confirmPassword && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{formErrors.confirmPassword}</p>}
          </div>

          {/* Forgot password link */}
          <div className="tw-text-right">
            <Link to="/forgotPassword" className="tw-text-neutral-400 tw-text-sm hover:tw-underline">
              Bạn quên mật khẩu?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="tw-w-full tw-bg-white tw-text-black tw-py-2 tw-rounded-lg tw-font-medium hover:tw-bg-neutral-200"
          >
            Đổi mật khẩu
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;

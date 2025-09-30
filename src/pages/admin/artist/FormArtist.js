import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import validator from 'validator';

import { uploadToCloudinary } from '../../../pages/admin/song/cloudinary';
import RequestApi from '../../../service/requestAPI/requestAPI';

import { InputAdmin } from '../../../components/ui/input/input';
import { BtnAdmin } from '../../../components/ui/button/button';
import { Label } from '../../../components/ui/label/label';

const FormArtist = () => {
    const navigate = useNavigate();

    const [fullName, setFullName] = useState('');
    const [hometown, setHometown] = useState('');
    const [avatar, setAvatar] = useState(null);
    const [biography, setBiography] = useState('');
    const [status, setStatus] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        if (validator.isEmpty(fullName.trim())) {
            newErrors.fullName = "Tên nghệ sĩ không được để trống.";
        } else if (!validator.isLength(fullName.trim(), { min: 2, max: 250 })) {
            newErrors.fullName = "Tên nghệ sĩ phải từ 2 đến 250 ký tự.";
        }

        if (validator.isEmpty(hometown.trim())) {
            newErrors.hometown = "Quê quán không được để trống.";
        } else if (!validator.isLength(hometown.trim(), { min: 2, max: 250 })) {
            newErrors.hometown = "Quê quán phải từ 2 đến 250 ký tự.";
        }

        if (validator.isEmpty(biography.trim())) {
            newErrors.biography = "Tiểu sử không được để trống.";
        } else if (!validator.isLength(biography.trim(), { min: 2, max: 250 })) {
            newErrors.biography = "Tiểu sử phải từ 2 đến 250 ký tự.";
        }

        if (!avatar) {
            newErrors.avatar = "Vui lòng chọn hình ảnh cho nghệ sĩ.";
        } else {
            if (!avatar.type.startsWith('image/')) {
                newErrors.avatar = "File hình ảnh phải là định dạng ảnh.";
            } else if (avatar.size > 5 * 1024 * 1024) {
                newErrors.avatar = "Hình ảnh không được vượt quá 5MB.";
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        if (!validateForm()) {
            toast.error("Vui lòng kiểm tra lại các trường thông tin.");
            return;
        }

        setIsSubmitting(true);
        const loadingToast = toast.loading("Đang tải dữ liệu, vui lòng chờ...");

        try {
            const avatarUrl = avatar ? await uploadToCloudinary(avatar, 'artists/avatars') : '';

            const data = {
                fullName,
                hometown,
                avatar: avatarUrl,
                biography,
                status
            };

            const response = await RequestApi({
                pathParams: '/admin/artists',
                methodParams: 'POST',
                dataParams: data
            });

            if (response?.data) {
                const errorData = response.data;
                if (errorData.status === 1 && errorData.data) {
                    setErrors(errorData.data);
                    toast.update(loadingToast, {
                        render: "Vui lòng kiểm tra lại thông tin.",
                        type: "error",
                        isLoading: false,
                        autoClose: 4000
                    });
                    return;
                }
            }

            toast.update(loadingToast, { render: "Đã thêm nghệ sĩ thành công!", type: "success", isLoading: false, autoClose: 3000 });
            navigate('/admin/artist');
        } catch (err) {
            console.error('Lỗi khi thêm nghệ sĩ:', err);
            toast.update(loadingToast, { render: "Có lỗi xảy ra khi thêm nghệ sĩ!", type: "error", isLoading: false, autoClose: 4000 });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
    <div className="tw-w-full tw-px-8 tw-mt-8 tw-bg-white tw-border tw-border-gray-200 tw-rounded-2xl tw-shadow-xl tw-p-8 tw-text-black">
        <h2 className="tw-text-3xl tw-font-bold tw-mb-8 tw-text-center tw-text-indigo-600">
            🧑‍🎤 Thêm nghệ sĩ mới
        </h2>

        <form onSubmit={handleSubmit} className="tw-space-y-6">
            {/* Tên nghệ sĩ và Quốc gia */}
            <div className="tw-flex tw-gap-6">
                <div className="tw-flex-1">
                    <Label htmlFor="ten">Tên nghệ sĩ</Label>
                    <InputAdmin id="ten" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                    {errors.fullName && (
                        <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.fullName}</p>
                    )}
                </div>
                <div className="tw-flex-1">
                    <Label htmlFor="quocgia">Quê Quán</Label>
                    <InputAdmin id="quocgia" value={hometown} onChange={(e) => setHometown(e.target.value)} />
                    {errors.country && (
                        <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.hometown}</p>
                    )}
                </div>
            </div>

            {/* Ảnh đại diện và Trạng thái */}
            <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-6 tw-items-start">
                <div>
                    <Label htmlFor="avatar">Ảnh đại diện</Label>
                    <InputAdmin
                        id="avatar"
                        type="file"
                        accept="image/*"
                        onChange={(e) => setAvatar(e.target.files[0])}
                    />
                    {errors.avatar && (
                        <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.avatar}</p>
                    )}
                    {avatar && (
                        <div className="tw-mt-3">
                            <img
                                src={URL.createObjectURL(avatar)}
                                alt="preview"
                                className="tw-w-32 tw-h-32 tw-rounded-lg tw-object-cover tw-border tw-shadow"
                            />
                        </div>
                    )}
                </div>

                <div>
                    <Label htmlFor="status">Trạng thái hoạt động</Label>
                    <select
                        id="status"
                        value={status}
                        onChange={(e) => setStatus(parseInt(e.target.value))}
                        className="tw-w-full tw-mt-1 tw-border tw-rounded-lg tw-p-2 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-indigo-500"
                    >
                        <option value={0}>Đang hoạt động</option>
                        <option value={1}>Ngưng hoạt động</option>
                        <option value={2}>Cần xem xét</option>
                    </select>
                </div>
            </div>

            {/* Tiểu sử */}
            <div>
                <Label htmlFor="biography">Tiểu sử</Label>
                <textarea
                    id="biography"
                    value={biography}
                    onChange={(e) => setBiography(e.target.value)}
                    rows={5}
                    className="tw-w-full tw-mt-1 tw-border tw-rounded-lg tw-p-3 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-indigo-500"
                    placeholder="Tiểu sử nghệ sĩ..."
                />
                {errors.biography && (
                    <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.biography}</p>
                )}
            </div>

            {/* Nút hành động */}
            <div className="tw-flex tw-justify-end tw-gap-4 tw-pt-6">
                <BtnAdmin
                    type="submit"
                    disabled={isSubmitting}
                    className={`tw-bg-indigo-600 hover:tw-bg-indigo-700 tw-text-white ${
                        isSubmitting ? 'tw-opacity-50 tw-cursor-not-allowed' : ''
                    }`}
                >
                    💾 {isSubmitting ? 'Đang lưu...' : 'Lưu'}
                </BtnAdmin>

                <BtnAdmin type="button" variant="outline" onClick={() => navigate('/admin/artist')}>
                    ❌ Hủy
                </BtnAdmin>
            </div>
        </form>
    </div>
);

};

export default FormArtist;

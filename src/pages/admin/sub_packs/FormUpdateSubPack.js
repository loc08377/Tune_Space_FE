import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import RequestApi from '../../../service/requestAPI/requestAPI';
import { InputAdmin } from '../../../components/ui/input/input';
import { BtnAdmin } from '../../../components/ui/button/button';
import { Label } from '../../../components/ui/label/label';
import { Switch } from '../../../components/ui/switch/switch';
import validator from 'validator';

const FormUpdateSubPack = ({ isOpen, onClose, subPackId, onUpdated }) => {
    const [subPack, setSubPack] = useState({
        name: '',
        price: '',
        duration: '',
        status: true,
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchSubPack = async () => {
            if (!isOpen) return;

            setErrors({});

            if (!subPackId) {
                setSubPack({ name: '', price: '', duration: '', status: true });
                return;
            }

            try {
                const res = await RequestApi({
                    pathParams: `/admin/subscription-packages/${subPackId}`,
                    methodParams: 'GET',
                });

                setSubPack({
                    name: res.data.name || '',
                    price: res.data.price || '',
                    duration: res.data.duration || '',
                    status: res.data.status !== false,
                });
            } catch (err) {
                console.error('Lỗi khi lấy thông tin gói đăng ký:', err);
            }
        };

        fetchSubPack();
    }, [subPackId, isOpen]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setSubPack((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleStatusChange = (checked) => {
        setSubPack((prev) => ({
            ...prev,
            status: checked,
        }));
    };

    const [errors, setErrors] = useState({});
    const validateForm = () => {
        const newErrors = {};

        // Validate tên gói
        const name = subPack.name.trim();
        if (validator.isEmpty(name)) {
            newErrors.name = 'Tên gói không được để trống.';
        } else if (!validator.isLength(name, { min: 2 })) {
            newErrors.name = 'Tên gói phải có ít nhất 2 ký tự.';
        } else if (!validator.isLength(name, { max: 250 })) {
            newErrors.name = 'Tên gói không được vượt quá 250 ký tự.';
        }

        // Validate giá
        if (validator.isEmpty(subPack.price.toString())) {
            newErrors.price = 'Giá không được để trống.';
        } else if (!validator.isFloat(subPack.price.toString(), { min: 0 })) {
            newErrors.price = 'Giá phải là số không âm.';
        }

        // Validate thời hạn
        if (validator.isEmpty(subPack.duration.toString())) {
            newErrors.duration = 'Thời hạn không được để trống.';
        } else if (!validator.isInt(subPack.duration.toString(), { min: 1 })) {
            newErrors.duration = 'Thời hạn phải là số nguyên dương.';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            toast.error("Vui lòng kiểm tra lại các trường thông tin.");
            return;
        }

        setLoading(true);
        const loadingToast = toast.loading("Đang xử lý...");

        try {
            if (subPackId) {
                // Cập nhật
                const response = await RequestApi({
                    pathParams: `/admin/subscription-packages/${subPackId}`,
                    methodParams: 'PUT',
                    dataParams: subPack,
                });

                // Nếu backend trả về lỗi validation, cập nhật lại state errors
                if (response?.data) {
                    const errorData = response.data;
                    if (errorData.status === 1 && errorData.data) {
                        setErrors(errorData.data);
                        toast.update(loadingToast, {
                            render: "Có lỗi xảy ra khi cập nhật gói!",
                            type: "error",
                            isLoading: false,
                            autoClose: 4000
                        });
                        return;
                    }
                }

                toast.update(loadingToast, {
                    render: "ập nhật gói đăng ký thành công!",
                    type: "success",
                    isLoading: false,
                    autoClose: 3000,
                });
            } else {
                // Thêm mới
                const response = await RequestApi({
                    pathParams: `/admin/subscription-packages`,
                    methodParams: 'POST',
                    dataParams: subPack,
                });

                // Nếu backend trả về lỗi validation, cập nhật lại state errors
                if (response?.data) {
                    const errorData = response.data;
                    if (errorData.status === 1 && errorData.data) {
                        setErrors(errorData.data);
                        toast.update(loadingToast, {
                            render: "Có lỗi xảy ra khi thêm gói!",
                            type: "error",
                            isLoading: false,
                            autoClose: 4000
                        });
                        return;
                    }
                }

                toast.update(loadingToast, {
                    render: "Thêm gói đăng ký mới thành công!",
                    type: "success",
                    isLoading: false,
                    autoClose: 3000,
                });
            }

            onUpdated();
            onClose();
        } catch (err) {
            console.error('Lỗi khi xử lý gói đăng ký:', err);
            toast.update(loadingToast, {
                render: "Đã xảy ra lỗi!",
                type: "error",
                isLoading: false,
                autoClose: 3000,
            });
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="tw-fixed tw-inset-0 tw-z-50 tw-flex tw-items-center tw-justify-center tw-bg-black/40">
            <div className="tw-bg-white tw-p-6 tw-rounded-2xl tw-w-[90%] tw-max-w-md tw-shadow-2xl tw-relative tw-text-black">
                <h3 className="tw-text-xl tw-font-semibold tw-mb-4 tw-text-indigo-600 tw-text-center">
                    {subPackId ? '📝 Cập nhật gói đăng ký' : '➕ Thêm gói đăng ký'}
                </h3>

                <form onSubmit={handleSubmit} className="tw-space-y-5">
                    {/* Tên gói */}
                    <div>
                        <Label htmlFor="name">Tên gói</Label>
                        <InputAdmin
                            id="name"
                            name="name"
                            value={subPack.name}
                            onChange={handleInputChange}
                            placeholder="Nhập tên gói"
                            className={errors.name ? 'tw-border-red-500' : ''}
                        />
                        {errors.name && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.name}</p>}
                    </div>

                    {/* Giá */}
                    <div>
                        <Label htmlFor="price">Giá (VNĐ)</Label>
                        <InputAdmin
                            id="price"
                            name="price"
                            type="number"
                            value={subPack.price}
                            onChange={handleInputChange}
                            placeholder="Nhập giá gói"
                            className={errors.price ? 'tw-border-red-500' : ''}
                        />
                        {errors.price && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.price}</p>}
                    </div>

                    {/* Thời hạn */}
                    <div>
                        <Label htmlFor="duration">Thời hạn (ngày)</Label>
                        <InputAdmin
                            id="duration"
                            name="duration"
                            type="number"
                            value={subPack.duration}
                            onChange={handleInputChange}
                            placeholder="Nhập số ngày"
                            className={errors.duration ? 'tw-border-red-500' : ''}
                        />
                        {errors.duration && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.duration}</p>}
                    </div>

                    {/* Trạng thái */}
                    <div className="tw-w-full">
                        <div className="tw-flex tw-items-center tw-justify-between tw-bg-gray-50 tw-p-4 tw-rounded-lg tw-border tw-h-full">
                            <Label htmlFor="status">Trạng thái</Label>
                            <Switch
                                id="status"
                                checked={subPack.status}
                                onCheckedChange={handleStatusChange}
                            />
                        </div>
                    </div>

                    {/* Nút hành động */}
                    <div className="tw-flex tw-justify-end tw-gap-4 tw-pt-4">
                        <BtnAdmin type="button" variant="outline" onClick={onClose}>
                            ❌ Hủy
                        </BtnAdmin>
                        <BtnAdmin type="submit" disabled={loading}>
                            💾 {loading ? 'Đang lưu...' : 'Lưu'}
                        </BtnAdmin>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FormUpdateSubPack;

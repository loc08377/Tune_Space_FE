import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import RequestApi from '../../../service/requestAPI/requestAPI';
import { InputAdmin } from '../../../components/ui/input/input';
import { BtnAdmin } from '../../../components/ui/button/button';
import { Label } from '../../../components/ui/label/label';
import validator from 'validator';

const EditCategoryModal = ({ isOpen, onClose, categoryId, onUpdated }) => {
    const [category, setCategory] = useState({ name: '', status: 0 });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const fetchCategory = async () => {
            if (!isOpen) return;
            setErrors({});

            if (!categoryId) {
                setCategory({ name: '', status: 0 }); // Mặc định là hoạt động
                return;
            }

            try {
                const res = await RequestApi({
                    pathParams: `/admin/categories/${categoryId}`,
                    methodParams: 'GET',
                });

                setCategory({
                    name: res.data.name || '',
                    status: typeof res.data.status === 'number' ? res.data.status : 0,
                });
            } catch (err) {
                console.error('Lỗi khi lấy thông tin danh mục:', err);
            }
        };

        fetchCategory();
    }, [categoryId, isOpen]);

    const validateForm = () => {
        const newErrors = {};

        if (validator.isEmpty(category.name.trim())) {
            newErrors.name = 'Tên danh mục không được để trống.';
        } else if (!validator.isLength(category.name.trim(), { min: 2 })) {
            newErrors.name = 'Tên danh mục phải có ít nhất 2 ký tự.';
        } else if (!validator.isLength(category.name.trim(), { max: 250 })) {
            newErrors.name = 'Tên danh mục không được vượt quá 250 ký tự.';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCategory((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleStatusChange = (e) => {
        const selectedStatus = parseInt(e.target.value);
        setCategory((prev) => ({
            ...prev,
            status: selectedStatus,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            toast.error("Vui lòng kiểm tra lại các trường thông tin.");
            return;
        }

        setLoading(true);
        const loadingToast = toast.loading("Đang tải dữ liệu, vui lòng chờ...");

        try {
            const method = categoryId ? 'PUT' : 'POST';
            const path = categoryId ? `/admin/categories/${categoryId}` : `/admin/categories`;

            const response = await RequestApi({
                pathParams: path,
                methodParams: method,
                dataParams: category,
            });

            if (response?.data) {
                const errorData = response.data;
                if (errorData.status === 1 && errorData.data) {
                    setErrors(errorData.data);
                    toast.update(loadingToast, {
                        render: categoryId ? "Có lỗi xảy ra khi cập nhật danh mục!" : "Có lỗi xảy ra khi thêm danh mục!",
                        type: "error",
                        isLoading: false,
                        autoClose: 4000
                    });
                    return;
                }
            }

            toast.update(loadingToast, {
                render: categoryId ? "Đã cập nhật danh mục thành công!" : "Đã thêm danh mục mới thành công!",
                type: "success",
                isLoading: false,
                autoClose: 3000,
            });

            onUpdated();
            onClose();
        } catch (err) {
            console.error('Lỗi khi cập nhật danh mục:', err);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
    <div className="tw-fixed tw-inset-0 tw-z-50 tw-flex tw-items-center tw-justify-center tw-bg-black/40">
        <div className="tw-bg-white tw-p-6 tw-rounded-2xl tw-w-[90%] tw-max-w-md tw-shadow-2xl tw-relative tw-text-black">
            <h3 className="tw-text-xl tw-font-semibold tw-mb-4 tw-text-indigo-600 tw-text-center">
                {categoryId ? '📝 Chỉnh sửa danh mục' : '➕ Thêm danh mục'}
            </h3>

            <form onSubmit={handleSubmit} className="tw-space-y-5">
                {/* Tên danh mục */}
                <div>
                    <Label htmlFor="name">Tên danh mục</Label>
                    <InputAdmin
                        id="name"
                        name="name"
                        value={category.name}
                        onChange={handleInputChange}
                        placeholder="Nhập tên danh mục"
                    />
                    {errors.name && (
                        <p className="tw-text-red-500 tw-text-sm tw-mt-1">
                            {errors.name}
                        </p>
                    )}
                </div>

                {/* Trạng thái */}
                <div>
                    <Label htmlFor="status">Trạng thái</Label>
                    <select
                        id="status"
                        name="status"
                        value={category.status}
                        onChange={handleStatusChange}
                        className="tw-w-full tw-mt-1 tw-p-2 tw-border tw-rounded-md"
                    >
                        <option value={0}>Hoạt động</option>
                        <option value={1}>Không hoạt động</option>
                        <option value={2}>Cần xem xét</option>
                    </select>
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

export default EditCategoryModal;

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import { toast } from 'react-toastify';
import validator from 'validator';

import { uploadToCloudinary } from '../../../pages/admin/song/cloudinary';
import RequestApi from '../../../service/requestAPI/requestAPI';

import { InputAdmin } from '../../../components/ui/input/input';
import { BtnAdmin } from '../../../components/ui/button/button';
import { Label } from '../../../components/ui/label/label';
import { Switch } from '../../../components/ui/switch/switch';
import CateModal from '../song/cateModal';
import ArtistModal from '../song/artistModal';
import { transcribeAudio } from '../song/transcribeAudio';

const FormSongs = () => {
    const navigate = useNavigate();

    const [artists, setArtists] = useState([]);
    const [categories, setCategories] = useState([]);
    const [tenBaiHat, setTenBaiHat] = useState('');
    const [thoiLuong, setThoiLuong] = useState('');
    const [caSi, setCaSi] = useState([]);
    const [tacGia, setTacGia] = useState([]);
    const [theLoai, setTheLoai] = useState([]);
    const [hinhAnh, setHinhAnh] = useState(null);
    const [nhac, setNhac] = useState(null);
    const [lyric, setLyric] = useState('');
    const [trangThai, setTrangThai] = useState(0);
    const [vip, setVip] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const [showModalCate, setShowModalCate] = useState(false);
    const [showModalArtist, setShowModalArtist] = useState(false);


    useEffect(() => {
        const fetchData = async () => {
            try {
                const artistRes = await RequestApi({ pathParams: '/artist_all', methodParams: 'GET' });
                const categoryRes = await RequestApi({ pathParams: '/categories_all', methodParams: 'GET' });

                if (Array.isArray(artistRes?.data)) setArtists(artistRes.data);
                if (Array.isArray(categoryRes?.data)) setCategories(categoryRes.data);
            } catch (err) {
                console.error('Lỗi tải nghệ sĩ/thể loại:', err);
            }
        };
        fetchData();
    }, []);

    const validateForm = () => {
        const newErrors = {};

        if (validator.isEmpty(tenBaiHat.trim())) {
            newErrors.tenBaiHat = "Tên bài hát không được để trống.";
        } else if (!validator.isLength(tenBaiHat.trim(), { min: 2, max: 250 })) {
            newErrors.tenBaiHat = "Tên bài hát phải từ 2 đến 250 ký tự.";
        } else if (!/^[\p{L}\d\s]+$/u.test(tenBaiHat)) {
            newErrors.tenBaiHat = 'Tên bài hát không được chứa ký tự đặc biệt.';
        }

        if (caSi.length === 0) {
            newErrors.caSi = "Vui lòng chọn ít nhất một ca sĩ.";
        }

        if (tacGia.length === 0) {
            newErrors.tacGia = "Vui lòng chọn ít nhất một tác giả.";
        }

        if (theLoai.length === 0) {
            newErrors.theLoai = "Vui lòng chọn ít nhất một thể loại.";
        }

        if (!hinhAnh) {
            newErrors.hinhAnh = "Vui lòng chọn hình ảnh cho bài hát.";
        } else {
            if (!hinhAnh.type.startsWith('image/')) {
                newErrors.hinhAnh = "File hình ảnh phải là định dạng ảnh.";
            } else if (hinhAnh.size > 5 * 1024 * 1024) {
                newErrors.hinhAnh = "Hình ảnh không được vượt quá 5MB.";
            }
        }

        if (!nhac) {
            newErrors.nhac = "Vui lòng chọn file nhạc.";
        } else {
            if (!nhac.type.startsWith('audio/')) {
                newErrors.nhac = "File nhạc phải là định dạng âm thanh.";
            } else if (nhac.size > 10 * 1024 * 1024) {
                newErrors.nhac = "File nhạc không được vượt quá 10MB.";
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
            const avatarUrl = hinhAnh ? await uploadToCloudinary(hinhAnh, 'songs/avatars') : '';
            const mp3Url = nhac ? await uploadToCloudinary(nhac, 'songs/mp3') : '';

            const data = {
                name: tenBaiHat,
                avatar: avatarUrl,
                mp3File: mp3Url,
                artistIds: caSi.map(Number),
                artistIdss: tacGia.map(Number),
                categoryIds: theLoai.map(Number),
                duration: thoiLuong,
                status: trangThai,
                vipSong: vip,
                lyrics: lyric
            };

            const response = await RequestApi({
                pathParams: '/admin/songs',
                methodParams: 'POST',
                dataParams: data
            });

            if (response?.data?.status === 1 && response.data.data) {
                setErrors(response.data.data);
                toast.update(loadingToast, {
                    render: "Có lỗi xảy ra khi thêm bài hát!",
                    type: "error",
                    isLoading: false,
                    autoClose: 4000
                });
                return;
            }

            toast.update(loadingToast, { render: "Đã thêm bài hát thành công!", type: "success", isLoading: false, autoClose: 3000 });
            navigate('/admin/songs');
        } catch (err) {
            console.error('Lỗi khi thêm bài hát ddd:', err);
            toast.update(loadingToast, { render: "Có lỗi xảy ra khi thêm bài hát!", type: "error", isLoading: false, autoClose: 4000 });
        } finally {
            setIsSubmitting(false);
        }
    };

    const artistOptions = artists.map(artist => ({
        value: String(artist.id),
        label: artist.fullName,
    }));

    const categoryOptions = categories.map(cat => ({
        value: String(cat.id),
        label: cat.name,
    }));

    const handleAudioChange = (e) => {
        const file = e.target.files[0];
        setNhac(file);

        if (file) {
            const audio = document.createElement('audio');
            audio.src = URL.createObjectURL(file);
            audio.addEventListener('loadedmetadata', () => {
                setThoiLuong(Math.round(audio.duration).toString());
            });
        }
    };

    const handleAddCategory = (newCategory) => {
        const newOption = { value: String(newCategory.id), label: newCategory.name };

        // Thêm vào danh sách category options
        setCategories(prev => [...prev, newCategory]);

        // Chọn ngay thể loại vừa thêm
        setTheLoai(prev => [...prev, String(newCategory.id)]);
    };

    const handleAddArtist = (newArtist) => {
        const newOption = { value: String(newArtist.id), label: newArtist.name };

        // Thêm vào danh sách category options
        setArtists(prev => [...prev, newArtist]);

        // Chọn ngay thể loại vừa thêm
        setCaSi(prev => [...prev, String(newArtist.id)]);
    };

    const handleTranscribe = async () => {
        if (!nhac) {
            toast.error("Chưa chọn file nhạc để chép lời.");
            return;
        }
        const toastId = toast.loading("Đang chép lời bài hát...");

        try {
            const text = await transcribeAudio(nhac);
            setLyric(text);
            toast.update(toastId, {
                render: "Chép lời thành công!",
                type: "success",
                isLoading: false,
                autoClose: 3000
            });
        } catch (err) {
            toast.update(toastId, {
                render: "Không thể chép lời bài hát.",
                type: "error",
                isLoading: false,
                autoClose: 3000
            });
        }
    };

    return (
        <div className="tw-w-full tw-px-8 tw-mt-8 tw-bg-white tw-border tw-border-gray-200 tw-rounded-2xl tw-shadow-xl tw-p-8 tw-text-black">
            <h2 className="tw-text-3xl tw-font-bold tw-mb-8 tw-text-center tw-text-indigo-600">🎶 Thêm bài hát mới</h2>
            <form onSubmit={handleSubmit} className="tw-space-y-6">
                <div className="tw-flex tw-gap-6">
                    <div className="tw-flex-1">
                        <Label htmlFor="ten">Tên bài hát</Label>
                        <InputAdmin id="ten" value={tenBaiHat} onChange={(e) => setTenBaiHat(e.target.value)} />
                        {errors.tenBaiHat && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.tenBaiHat}</p>}
                    </div>

                    <div className="tw-flex-1">
                        <div className="tw-flex tw-gap-6">
                            <div className="tw-flex-1">
                                <Label htmlFor="theloai">Thể loại</Label>
                                <Select
                                    id="theloai"
                                    isMulti
                                    options={categoryOptions}
                                    value={categoryOptions.filter(opt => theLoai.includes(opt.value))}
                                    onChange={(selected) => setTheLoai(selected.map(opt => opt.value))}
                                    classNamePrefix="react-select"
                                />
                                {errors.theLoai && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.theLoai}</p>}
                            </div>
                            <div className="tw-flex tw-flex-col tw-justify-end">
                                <button
                                    type="button"
                                    variant="outline"
                                    className="tw-px-4 tw-py-2 tw-btn tw-bg-gray-300 tw-btn-outline-secondary hover:tw-text-white"
                                    onClick={() => setShowModalCate(true)}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="tw-flex tw-gap-6">
                    <div className="tw-flex-1">
                        <div className="tw-flex tw-gap-6">
                            <div className="tw-flex-1">
                                <Label htmlFor="casi">Ca sĩ</Label>
                                <Select
                                    id="casi"
                                    isMulti
                                    options={artistOptions}
                                    value={artistOptions.filter(opt => caSi.includes(opt.value))}
                                    onChange={(selected) => setCaSi(selected.map(opt => opt.value))}
                                    classNamePrefix="react-select"
                                />
                                {errors.caSi && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.caSi}</p>}
                            </div>
                            <div className="tw-flex tw-flex-col tw-justify-end">
                                <button
                                    type="button"
                                    variant="outline"
                                    className="tw-px-4 tw-py-2 tw-btn tw-bg-gray-300 tw-btn-outline-secondary hover:tw-text-white"
                                    onClick={() => setShowModalArtist(true)}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="tw-flex-1">
                        <div className="tw-flex tw-gap-6">
                            <div className="tw-flex-1">
                                <Label htmlFor="tacgia">Tác giả</Label>
                                <Select
                                    id="tacgia"
                                    isMulti
                                    options={artistOptions}
                                    value={artistOptions.filter(opt => tacGia.includes(opt.value))}
                                    onChange={(selected) => setTacGia(selected.map(opt => opt.value))}
                                    classNamePrefix="react-select"
                                />
                                {errors.tacGia && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.tacGia}</p>}
                            </div>
                            <div className="tw-flex tw-flex-col tw-justify-end">
                                <button
                                    type="button"
                                    variant="outline"
                                    className="tw-px-4 tw-py-2 tw-btn tw-bg-gray-300 tw-btn-outline-secondary hover:tw-text-white"
                                    onClick={() => setShowModalArtist(true)}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="tw-flex tw-gap-6">
                    <div className="tw-flex-1">
                        <Label htmlFor="hinh">Hình ảnh bài hát</Label>
                        <InputAdmin id="hinh" type="file" accept="image/*" onChange={(e) => setHinhAnh(e.target.files[0])} />
                        {errors.hinhAnh && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.hinhAnh}</p>}
                        {hinhAnh && (
                            <img
                                src={URL.createObjectURL(hinhAnh)}
                                alt="preview"
                                className="tw-w-32 tw-h-32 tw-rounded-lg tw-mt-3 tw-object-cover tw-border tw-shadow"
                            />
                        )}
                    </div>

                    <div className="tw-flex-1">
                        <div className="tw-flex tw-gap-6">
                            <div className="tw-flex-1">
                                <Label htmlFor="nhac">File nhạc</Label>
                                <InputAdmin id="nhac" type="file" accept="audio/*" onChange={handleAudioChange} />
                                {errors.nhac && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.nhac}</p>}
                                {nhac && (
                                    <div className="tw-mt-3">
                                        <audio controls className="tw-w-full tw-rounded-lg">
                                            <source src={URL.createObjectURL(nhac)} type="audio/mpeg" />
                                            Trình duyệt không hỗ trợ audio.
                                        </audio>
                                    </div>
                                )}
                            </div>
                            {/* {nhac && (
                                <div className="tw-flex tw-flex-col tw-justify-end">
                                    <button
                                        type="button"
                                        className="tw-px-4 tw-py-2 tw-btn tw-bg-gray-300 tw-btn-outline-secondary hover:tw-text-white"
                                        onClick={handleTranscribe}
                                    >
                                        Chép lời
                                    </button>
                                </div>
                            )} */}
                        </div>
                    </div>
                </div>

                <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-6">
                    <div>
                        <Label htmlFor="trangthai">Trạng thái bài hát</Label>
                        <select
                            id="trangthai"
                            value={trangThai}
                            onChange={(e) => setTrangThai(parseInt(e.target.value))}
                            className="tw-w-full tw-border tw-px-3 tw-py-2 tw-rounded-md tw-mt-1"
                        >
                            <option value={0}>Hoạt động</option>
                            <option value={1}>Ngừng hoạt động</option>
                            <option value={2}>Cần xem xét</option>
                            <option value={3}>Vi phạm</option>
                        </select>
                    </div>

                    <div className="tw-flex tw-items-center tw-justify-between tw-bg-gray-50 tw-p-4 tw-rounded-lg tw-border">
                        <Label htmlFor="vip">Bài hát VIP</Label>
                        <Switch checked={vip} onCheckedChange={(checked) => setVip(checked)} />
                    </div>
                </div>

                <div>
                    <Label htmlFor="lyric">Lời bài hát</Label>
                    <textarea
                        id="lyric"
                        rows="4"
                        className="tw-w-full tw-p-3 tw-mt-1 tw-border tw-rounded-md tw-resize-none"
                        value={lyric}
                        onChange={(e) => setLyric(e.target.value)}
                    />
                </div>

                <div className="tw-flex tw-justify-end tw-gap-4 tw-pt-6">
                    <BtnAdmin
                        type="submit"
                        disabled={isSubmitting}
                        className={`tw-bg-indigo-600 hover:tw-bg-indigo-700 tw-text-white ${isSubmitting ? 'tw-opacity-50 tw-cursor-not-allowed' : ''}`}
                    >
                        💾 {isSubmitting ? 'Đang lưu...' : 'Lưu'}
                    </BtnAdmin>

                    <BtnAdmin type="button" variant="outline" onClick={() => navigate('/admin/songs')}>
                        ❌ Hủy
                    </BtnAdmin>
                </div>
            </form>

            {showModalCate && (
                <CateModal
                    visible={showModalCate}
                    onClose={() => setShowModalCate(false)}
                    onSaved={handleAddCategory}
                />
            )}
            {showModalArtist && (
                <ArtistModal
                    visible={showModalArtist}
                    onClose={() => setShowModalArtist(false)}
                    onSaved={handleAddArtist}
                />
            )}
        </div>
    );

};

export default FormSongs;

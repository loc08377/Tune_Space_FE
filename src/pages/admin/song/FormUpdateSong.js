import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Select from 'react-select';
import validator from 'validator';

import { uploadToCloudinary } from '../../../pages/admin/song/cloudinary';
import RequestApi from '../../../service/requestAPI/requestAPI';
import { InputAdmin } from '../../../components/ui/input/input';
import { BtnAdmin } from '../../../components/ui/button/button';
import { Label } from '../../../components/ui/label/label';
import { Switch } from '../../../components/ui/switch/switch';
import { toast } from 'react-toastify';
import CateModal from '../song/cateModal';
import ArtistModal from '../song/artistModal';
import { transcribeAudio } from '../song/transcribeAudio';

const FormUpdateSong = () => {
    const navigate = useNavigate();
    const { songId } = useParams();
    const { type } = useParams();

    const [artists, setArtists] = useState([]);
    const [categories, setCategories] = useState([]);
    const [tenBaiHat, setTenBaiHat] = useState('');
    const [caSi, setCaSi] = useState([]);
    const [tacGia, setTacGia] = useState([]);
    const [theLoai, setTheLoai] = useState([]);
    const [thoiLuong, setThoiLuong] = useState('');
    const [hinhAnh, setHinhAnh] = useState(null);
    const [nhac, setNhac] = useState(null);
    const [trangThai, setTrangThai] = useState(0);
    const [vip, setVip] = useState(false);
    const [lyric, setLyric] = useState('');
    const [currentImage, setCurrentImage] = useState('');
    const [currentAudio, setCurrentAudio] = useState('');
    const [showModalCate, setShowModalCate] = useState(false);
    const [showModalArtist, setShowModalArtist] = useState(false);

    const [audioPreviewUrl, setAudioPreviewUrl] = useState(null);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});

    const [dataReport, setDataReport] = useState({})



    useEffect(() => {
        const fetchData = async () => {
            try {
                let artistRes, categoryRes, songRes, report;

                if (type !== "update") {
                    [artistRes, categoryRes, songRes, report] = await Promise.all([
                        RequestApi({ pathParams: "/artist_all", methodParams: "GET" }),
                        RequestApi({ pathParams: "/categories_all", methodParams: "GET" }),
                        RequestApi({ pathParams: `/admin/songs/${songId}`, methodParams: "GET" }),
                        RequestApi({ pathParams: `/admin/report/${type}`, methodParams: "GET" }), // API thêm
                    ]);
                    setDataReport(report.data)
                } else {
                    [artistRes, categoryRes, songRes] = await Promise.all([
                        RequestApi({ pathParams: "/artist_all", methodParams: "GET" }),
                        RequestApi({ pathParams: "/categories_all", methodParams: "GET" }),
                        RequestApi({ pathParams: `/admin/songs/${songId}`, methodParams: "GET" }),
                    ]);
                }

                setArtists(artistRes.data || []);
                setCategories(categoryRes.data || []);

                const song = songRes.data;
                setTenBaiHat(song.name || '');
                setCurrentImage(song.avatar || '');
                setCurrentAudio(song.mp3File || '');
                setTrangThai(song.status);
                setVip(song.vipSong);
                setThoiLuong(song.duration || '');
                setLyric(song.lyrics || '');

                const artistIds = (song.artistSongs || []).map(item => String(item.artistSong.id));
                const artistIdss = (song.artistSongss || []).map(item => String(item.artistSong.id));
                const categoryIds = (song.cateSongs || []).map(item => String(item.cateSong.id));
                setCaSi(artistIds);
                setTacGia(artistIdss);
                setTheLoai(categoryIds);

                setNhac(song.mp3File);
                setHinhAnh(song.avatar);
            } catch (err) {
                console.error('Lỗi khi tải dữ liệu:', err);
            }
        };

        fetchData();
    }, [songId]);

    const validateForm = () => {
        const newErrors = {};

        if (validator.isEmpty(tenBaiHat.trim())) {
            newErrors.tenBaiHat = "Tên bài hát không được để trống.";
        } else if (!validator.isLength(tenBaiHat.trim(), { min: 2, max: 250 })) {
            newErrors.tenBaiHat = "Tên bài hát phải từ 2 đến 250 ký tự.";
        } else if (!/^[\p{L}\d\s]+$/u.test(tenBaiHat)) {
            newErrors.tenBaiHat = 'Tên bài hát không được chứa ký tự đặc biệt.';
        }

        if (!validator.isInt(String(thoiLuong), { min: 1 })) {
            newErrors.thoiLuong = "Thời lượng phải là số nguyên dương.";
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
            // newErrors.hinhAnh = "Vui lòng chọn hình ảnh cho bài hát.";
        } else {
            if (hinhAnh && typeof hinhAnh !== 'string' && !hinhAnh.type.startsWith('image/')) {
                newErrors.hinhAnh = "File hình ảnh phải là định dạng ảnh.";
            } else if (hinhAnh.size > 5 * 1024 * 1024) {
                newErrors.hinhAnh = "Hình ảnh không được vượt quá 5MB.";
            }
        }

        if (!nhac) {
            // newErrors.nhac = "Vui lòng chọn file nhạc.";
        } else {
            if (nhac && typeof nhac !== 'string' && !nhac.type.startsWith('audio/')) {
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
        const loadingToast = toast.loading("Đang cập nhật bài hát, vui lòng chờ...");

        try {
            const avatarUrl = hinhAnh ? await uploadToCloudinary(hinhAnh, 'songs/avatars') : currentImage;
            const mp3Url = nhac ? await uploadToCloudinary(nhac, 'songs/mp3') : currentAudio;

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

            let response;

            if (type !== "update") {
                response = await RequestApi({
                    pathParams: `/admin/report/confrimReport/${type}`,
                    methodParams: 'PUT',
                    dataParams: data,
                });
            } else {
                response = await RequestApi({
                    pathParams: `/admin/songs/${songId}`,
                    methodParams: 'PUT',
                    dataParams: data,
                });
            }


            // Nếu backend trả về lỗi validation, cập nhật lại state errors
            if (response?.data) {
                const errorData = response.data;
                if (errorData.status === 1 && errorData.data) {
                    setErrors(errorData.data);
                    toast.update(loadingToast, {
                        render: "Có lỗi xảy ra khi cập nhật bài hát!",
                        type: "error",
                        isLoading: false,
                        autoClose: 4000
                    });
                    return;
                }
            }

            toast.update(loadingToast, {
                render: "Đã cập nhật bài hát thành công!",
                type: "success",
                isLoading: false,
                autoClose: 3000
            });
            navigate('/admin/songs');
        } catch (err) {
            console.error('Lỗi khi cập nhật bài hát:', err);
            toast.update(loadingToast, {
                render: "Có lỗi xảy ra khi cập nhật bài hát!",
                type: "error",
                isLoading: false,
                autoClose: 4000
            });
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
        if (file) {
            setNhac(file);

            const url = URL.createObjectURL(file);
            setAudioPreviewUrl(url);

            const audio = document.createElement('audio');
            audio.src = url;
            audio.addEventListener('loadedmetadata', () => {
                setThoiLuong(Math.round(audio.duration).toString());
            });
        }
    };

    useEffect(() => {
        return () => {
            if (audioPreviewUrl) {
                URL.revokeObjectURL(audioPreviewUrl);
            }
        };
    }, [audioPreviewUrl]);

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
            <h2 className="tw-text-3xl tw-font-bold tw-mb-8 tw-text-center tw-text-indigo-600">🎵 Cập nhật bài hát</h2>
            <form onSubmit={handleSubmit} className="tw-space-y-6">

                {/* Tên bài hát */}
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
                                <BtnAdmin
                                    type="button"
                                    variant="outline"
                                    className="tw-btn tw-btn-outline-secondary hover:tw-text-white"
                                    onClick={() => setShowModalCate(true)}>
                                    +
                                </BtnAdmin>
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
                                <BtnAdmin
                                    type="button"
                                    variant="outline"
                                    className="tw-btn tw-btn-outline-secondary hover:tw-text-white"
                                    onClick={() => setShowModalArtist(true)}>
                                    +
                                </BtnAdmin>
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
                                <BtnAdmin
                                    type="button"
                                    variant="outline"
                                    className="tw-btn tw-btn-outline-secondary hover:tw-text-white"
                                    onClick={() => setShowModalArtist(true)}>
                                    +
                                </BtnAdmin>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Hình ảnh và File nhạc */}
                <div className="tw-flex tw-gap-6">
                    <div className="tw-flex-1">
                        <Label htmlFor="hinh">Hình ảnh bài hát</Label>
                        <InputAdmin id="hinh" type="file" accept="image/*" onChange={(e) => setHinhAnh(e.target.files[0])} />
                        {errors.hinhAnh && <p className="tw-text-red-500 tw-text-sm tw-mt-1">{errors.hinhAnh}</p>}
                        {hinhAnh && (
                            <img
                                src={typeof hinhAnh === "string" ? hinhAnh : URL.createObjectURL(hinhAnh)}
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
                                        <audio key={audioPreviewUrl || nhac} controls className="tw-w-full tw-rounded-lg">
                                            <source
                                                src={typeof nhac === 'string' ? nhac : audioPreviewUrl}
                                                type="audio/mpeg"
                                            />
                                            Trình duyệt không hỗ trợ audio.
                                        </audio>
                                    </div>
                                )}
                            </div>
                            {/* {nhac && (
                                <div className="tw-flex tw-flex-col tw-justify-end">
                                    <BtnAdmin
                                        type="button"
                                        className="tw-btn tw-btn-outline-secondary hover:tw-text-white"
                                        onClick={handleTranscribe}
                                    >
                                        Chép lời
                                    </BtnAdmin>
                                </div>
                            )} */}
                        </div>
                    </div>
                </div>

                {/* Trạng thái + VIP */}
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

                {type !== "update" && (
                    <div className="tw-mt-4">
                        <Label htmlFor="trangthai">Nội dung vi phạm</Label>
                        <p className="tw-text-red-600 tw-font-bold tw-text-lg">
                            {dataReport.contentReport}
                        </p>
                    </div>
                )}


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

                {/* Nút hành động */}
                <div className="tw-flex tw-justify-end tw-gap-4 tw-pt-6">
                    <fieldset disabled={isSubmitting} className={`${isSubmitting ? 'tw-opacity-50 tw-cursor-not-allowed' : ''} tw-flex tw-justify-end tw-gap-4 tw-pt-6`}>
                        <BtnAdmin
                            type="submit"
                            className="tw-bg-indigo-600 hover:tw-bg-indigo-700 tw-text-white"
                        >
                            💾 {isSubmitting ? 'Đang lưu...' : 'Cập nhật'}
                        </BtnAdmin>

                        <BtnAdmin type="button" variant="outline" onClick={() => navigate('/admin/songs')}>
                            ❌ Hủy
                        </BtnAdmin>
                    </fieldset>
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

export default FormUpdateSong;

import { useEffect, useState, useMemo } from 'react';
import Select from 'react-select';
import { toast } from 'react-toastify';
import { BtnAdmin } from '../../../components/ui/button/button';
import RequestApi from '../../../service/requestAPI/requestAPI';

export default function UpdateSongsInAlbumModal({ albumId, onClose, onSuccess }) {
    const [songOptions, setSongOptions] = useState([]);
    const [selectedSongIds, setSelectedSongIds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            if (!albumId) {
                setError('Không tìm thấy ID album.');
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);

            try {
                // Fetch tất cả bài hát và bài hát đã chọn đồng thời
                const [allSongsRes, selectedRes] = await Promise.all([
                    RequestApi({
                        pathParams: `/creator/albums/songs/${albumId}`,
                        methodParams: 'GET',
                    }),
                    RequestApi({
                        pathParams: `/creator/albums/${albumId}/songs`,
                        methodParams: 'GET',
                    }),
                ]);

                // Xử lý danh sách tất cả bài hát
                const allSongs = Array.isArray(allSongsRes?.data) ? allSongsRes.data : [];
                const options = allSongs.map(song => ({
                    value: String(song.id), // Ép kiểu thành string
                    label: song.name,
                }));

                // Xử lý danh sách bài hát đã chọn
                const selectedIds = Array.isArray(selectedRes?.data)
                    ? selectedRes.data.map(song => String(song.id))
                    : [];

                // Cập nhật state đồng bộ
                setSongOptions(options);
                setSelectedSongIds(selectedIds);

                // Log để kiểm tra dữ liệu
                console.log('✅ allSongs:', allSongs);
                console.log('✅ selectedIds:', selectedIds);
                console.log('✅ songOptions:', options);
                const matchedOptions = options.filter(opt => selectedIds.includes(opt.value));
                console.log('✅ matchedOptions:', matchedOptions);
            } catch (err) {
                console.error('❌ Lỗi khi load bài hát:', err);
                setError('Không thể tải danh sách bài hát. Vui lòng thử lại.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [albumId]);

    // Tính toán selectedOptions dựa trên songOptions và selectedSongIds
    const selectedOptions = useMemo(() => {
        const result = songOptions.filter(opt => selectedSongIds.includes(opt.value));
        console.log('✅ selectedOptions:', result); // Log để kiểm tra
        return result;
    }, [songOptions, selectedSongIds]);

    const handleSave = async () => {
        if (!selectedSongIds.length) {
            toast.warning('Vui lòng chọn ít nhất một bài hát!');
            return;
        }

        setIsSaving(true);
        const toastId = toast.loading('⏳ Đang cập nhật bài hát vào album...');

        try {
            const songIds = selectedSongIds.map(id => parseInt(id));
            const res = await RequestApi({
                pathParams: '/creator/albums/update-songs',
                methodParams: 'PUT',
                dataParams: { albumId, songIds },
            });

            if (res?.status === 0) {
                toast.update(toastId, {
                    render: 'Cập nhật thành công!',
                    type: 'success',
                    isLoading: false,
                    autoClose: 3000,
                });
                onSuccess?.();
                onClose();
            } else {
                toast.update(toastId, {
                    render: 'Cập nhật thất bại!',
                    type: 'error',
                    isLoading: false,
                    autoClose: 3000,
                });
            }
        } catch (err) {
            console.error('Lỗi khi lưu bài hát:', err);
            toast.update(toastId, {
                render: 'Có lỗi xảy ra khi cập nhật.',
                type: 'error',
                isLoading: false,
                autoClose: 3000,
            });
        } finally {
            setIsSaving(false);
        }
    };


    return (
        <div className="tw-fixed tw-inset-0 tw-bg-black/30 tw-flex tw-items-center tw-justify-center z-50">
            <div className="tw-bg-white tw-p-6 tw-rounded-xl tw-shadow-lg tw-w-full tw-max-w-2xl">
                <h3 className="tw-text-xl tw-font-bold tw-mb-4">🎶 Cập nhật bài hát trong Album</h3>

                {loading ? (
                    <p>Đang tải dữ liệu...</p>
                ) : error ? (
                    <p className="tw-text-red-500">{error}</p>
                ) : (
                    <>
                        <Select
                            isMulti
                            options={songOptions}
                            value={selectedOptions}
                            onChange={(selected) => {
                                const newSelectedIds = selected ? selected.map(opt => String(opt.value)) : [];
                                setSelectedSongIds(newSelectedIds);
                            }}
                            classNamePrefix="react-select"
                            placeholder="Chọn bài hát..."
                            noOptionsMessage={() => "Không tìm thấy bài hát"}
                        />
                        {selectedOptions.length === 0 && (
                            <p className="tw-text-sm tw-text-gray-500 tw-mt-2">
                                Chưa có bài hát nào được chọn.
                            </p>
                        )}

                        <div className="tw-flex tw-justify-end tw-gap-3 tw-mt-6">
                            <BtnAdmin variant="outline" onClick={onClose}>
                                Hủy
                            </BtnAdmin>
                            <BtnAdmin onClick={handleSave} disabled={loading || isSaving}>
                                {isSaving ? 'Đang lưu...' : 'Lưu'}
                            </BtnAdmin>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
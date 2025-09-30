import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { FaPlay, FaEllipsisH } from "react-icons/fa";
import RequestApi from "../../service/requestAPI/requestAPI";
import ComponentLayout from "../../components/layout/componentLayout/conponentLayout";
import style from "../assert/Style.module.scss";
import * as actions from "../../store/actions/actionsMusic";

function useQuery() {
    return new URLSearchParams(useLocation().search);
}

function SearchPage() {
    const [results, setResults] = useState([]);
    const [selectedTypes, setSelectedTypes] = useState([]); // lưu các type đã chọn
    const query = useQuery();
    const keyword = query.get("keyword") || "";
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        window.scrollTo(0, 0);
        if (keyword.trim()) {
            fetchSongs(keyword, selectedTypes);
        }
    }, [keyword, selectedTypes]);

    const handleCheckboxChange = (value) => {
        setSelectedTypes((prev) =>
            prev.includes(value)
                ? prev.filter((t) => t !== value)
                : [...prev, value]
        );
    };

    const fetchSongs = async (term, types) => {
        // queryParams phải là object có mảng types để RequestApi build thành ?types=1&types=2
        const queryParams = {
            keyword: term,
        };

        if (types.length > 0) {
            queryParams.types = types; // để backend nhận List<Integer>
        }

        const response = await RequestApi({
            pathParams: "/filter/search",
            methodParams: "GET",
            queryParams: queryParams,
        });

        const songs = response?.data?.content || [];

        const mappedResults = songs.map((song) => ({
            id: song.id,
            title: song.name,
            artist: song.artistNames,
            artists: song.artistName,
            image: song.avatar,
            category: song.categoryNames,
            vipSong: song.vipSong,
            userName: song.userName,
        }));

        setResults(mappedResults);
    };

    const detailMusic = (item) => {
        dispatch(actions.setCurSongId(item));
        navigate(`/album/${item}/single`);
    };

    const content = (
        <div className="tw-min-h-screen tw-text-white tw-px-4 tw-py-6">
            <h2 className="tw-text-xl tw-font-bold tw-mb-4">
                Kết quả tìm kiếm cho: <span className="tw-text-orange-400">"{keyword}"</span>
            </h2>

            {/* Bộ lọc bằng checkbox */}
            <div className="tw-flex tw-gap-4 tw-mb-6">
                {/* Lời bài hát */}
                <label className="tw-cursor-pointer">
                    <input
                        type="checkbox"
                        value={1}
                        checked={selectedTypes.includes(1)}
                        onChange={() => handleCheckboxChange(1)}
                        className="tw-hidden tw-peer"
                    />
                    <span className="tw-inline-flex tw-items-center tw-justify-center tw-px-5 tw-py-2.5
        tw-rounded-lg tw-font-medium tw-text-gray-700 tw-bg-white tw-border tw-border-gray-400
        peer-checked:tw-bg-orange-500 peer-checked:tw-text-white peer-checked:tw-border-orange-500
        peer-checked:tw-shadow-md
        hover:tw-border-orange-400 hover:tw-text-orange-600
        peer-checked:hover:tw-bg-orange-600
        tw-transition tw-duration-200">
                        Lời bài hát
                    </span>
                </label>

                {/* thể loại */}
                <label className="tw-cursor-pointer">
                    <input
                        type="checkbox"
                        value={2}
                        checked={selectedTypes.includes(2)}
                        onChange={() => handleCheckboxChange(2)}
                        className="tw-hidden tw-peer"
                    />
                    <span className="tw-inline-flex tw-items-center tw-justify-center tw-px-5 tw-py-2.5
        tw-rounded-lg tw-font-medium tw-text-gray-700 tw-bg-white tw-border tw-border-gray-400
        peer-checked:tw-bg-orange-500 peer-checked:tw-text-white peer-checked:tw-border-orange-500
        peer-checked:tw-shadow-md
        hover:tw-border-orange-400 hover:tw-text-orange-600
        peer-checked:hover:tw-bg-orange-600
        tw-transition tw-duration-200">
                        Thể loại
                    </span>
                </label>

                {/* Tên bài hát */}
                <label className="tw-cursor-pointer">
                    <input
                        type="checkbox"
                        value={4}
                        checked={selectedTypes.includes(4)}
                        onChange={() => handleCheckboxChange(4)}
                        className="tw-hidden tw-peer"
                    />
                    <span className="tw-inline-flex tw-items-center tw-justify-center tw-px-5 tw-py-2.5
        tw-rounded-lg tw-font-medium tw-text-gray-700 tw-bg-white tw-border tw-border-gray-400
        peer-checked:tw-bg-orange-500 peer-checked:tw-text-white peer-checked:tw-border-orange-500
        peer-checked:tw-shadow-md
        hover:tw-border-orange-400 hover:tw-text-orange-600
        peer-checked:hover:tw-bg-orange-600
        tw-transition tw-duration-200">
                        Tên bài hát
                    </span>
                </label>

                {/* Nghệ sĩ */}
                <label className="tw-cursor-pointer">
                    <input
                        type="checkbox"
                        value={3}
                        checked={selectedTypes.includes(3)}
                        onChange={() => handleCheckboxChange(3)}
                        className="tw-hidden tw-peer"
                    />
                    <span className="tw-inline-flex tw-items-center tw-justify-center tw-px-5 tw-py-2.5
        tw-rounded-lg tw-font-medium tw-text-gray-700 tw-bg-white tw-border tw-border-gray-400
        peer-checked:tw-bg-orange-500 peer-checked:tw-text-white peer-checked:tw-border-orange-500
        peer-checked:tw-shadow-md
        hover:tw-border-orange-400 hover:tw-text-orange-600
        peer-checked:hover:tw-bg-orange-600
        tw-transition tw-duration-200">
                        Nghệ sĩ
                    </span>
                </label>
            </div>

            {results.length === 0 ? (
                <p className="tw-text-gray-400">Không tìm thấy bài hát nào.</p>
            ) : (
                <div className="tw-space-y-4">
                    {results.map((song) => (
                        <div
                            key={song.id}
                            className="tw-flex tw-bg-gray-900 tw-rounded-lg tw-p-4 tw-shadow hover:tw-bg-gray-800 tw-transition"
                        >
                            <img
                                src={song.image}
                                alt={song.title}
                                onClick={() => detailMusic(song.id)}
                                className="tw-w-24 tw-h-24 tw-object-cover tw-rounded-lg tw-mr-4 tw-cursor-pointer hover:tw-opacity-80"
                            />
                            <div className="tw-flex-1 tw-flex tw-flex-col tw-justify-between">
                                <div className="tw-flex tw-items-start tw-gap-3">
                                    <div className="tw-w-full">
                                        <p
                                            onClick={() => detailMusic(song.id)}
                                            className="tw-text-xl tw-font-bold tw-text-white tw-cursor-pointer hover:tw-text-orange-400"
                                        >
                                            {song.title}
                                        </p>

                                        <div className="tw-flex tw-flex-wrap tw-gap-x-6 tw-gap-y-1 tw-mt-1 tw-text-sm tw-text-gray-400">
                                            <p>Ca sĩ: <span className="tw-text-white-900">{song.artist}</span></p> |
                                            <p>Tác giả: <span className="tw-text-white-900">{song.artists}</span></p>
                                        </div>
                                        <div className="tw-flex tw-flex-wrap tw-gap-x-6 tw-gap-y-1 tw-mt-1 tw-text-sm tw-text-gray-400">
                                            <p>Thể loại: <span className="tw-text-white-900">{song.category}</span></p> |
                                            <p>Người đăng: <span className="tw-text-white-900">{song.userName}</span></p>
                                            {song.vipSong && (
                                                <span className="tw-text-yellow-400 tw-font-semibold">VIP</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    return (
        <div className={`tw-mt-3 ${style.container_custom}`}>
            <ComponentLayout
                title="Tìm kiếm bài hát"
                description="Khám phá hàng ngàn bản nhạc đang chờ bạn. Tìm kiếm bài hát yêu thích theo tên hoặc nghệ sĩ."
                content={content}
            />
        </div>
    );
}

export default SearchPage;

import RequestApi from "../../../service/requestAPI/requestAPI";
import { BtnHeart } from "../../ui/icon/icon";
import "./cardComponent.scss";
import icons from "../../../ultis/icons";

import { useEffect, useState } from "react";

const { MdOutlineArrowDropDown, MdOutlineArrowDropUp } = icons;


export const LongCardRecommend = ({ data, onClick }) => {
    return (
        <div className="text-white mt-2 select-none cursor-pointer">
            <div className="d-flex align-items-center cardRecommend-card gap-3">
                <img src={data.avatar} alt="avatar" />
                <div className=" me-4">
                    <p className="fw-medium mb-0" onClick={onClick}>{data.name}</p>
                    <p className="eth-value mb-0">{data.artist}</p>
                </div>
                <div className="btn-heart ms-auto">
                    <BtnHeart w={20} h={20} />
                </div>
                <div className="ms-auto text-white-50">4:99</div>
            </div>
        </div>
    );
};

export const Playlist = ({ data }) => {
    return (
        <div className="text-white">
            <div className="d-flex align-items-center cardRecommend-card gap-3">
                <img src="https://i.pravatar.cc/40?img=1" alt="avatar" />
                <div className=" me-4">
                    <p className="fw-medium mb-0">{data.playlistName}</p>
                </div>
                <div className="btn-heart ms-auto">
                    <BtnHeart w={20} h={20} />
                </div>
            </div>
        </div>
    );
};

export const ExpandableItem = ({ data, onClickPlayMusic }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [itemPlaylist, setItemPlayList] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await RequestApi({
                    pathParams: `/user/getPlayListItem/${data.playlistId}`,
                    methodParams: "GET",
                });
                setItemPlayList(response.data);
            } catch (error) {
                console.error("Lỗi khi lấy dữ liệu:", error);
            }
        };

        fetchData();
    }, [data.playlistId]);

    return (
        <div className="rounded-md bg-gray-800 p-3 mb-2 select-none">
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="cursor-pointer flex items-center justify-between"
            >
                <div className="flex items-center gap-2">
                    <img
                        src='https://cdn2.tuoitre.vn/zoom/700_700/2020/6/16/photo-1-15923021035102079282540-crop-1592304019345634599072.jpg'
                        alt="/aa"
                        className="w-10 h-10 rounded-full"
                    />
                    <span className="font-semibold text-white">{data.playlistName}</span>
                </div>
                {Array.isArray(itemPlaylist) && itemPlaylist.length > 0 && (
                    <span className="text-white">
                        {isOpen ? (
                            <MdOutlineArrowDropUp size={25} />
                        ) : (
                            <MdOutlineArrowDropDown size={25} />
                        )}
                    </span>
                )}
            </div>

            <div
                className={`transition-all duration-300 overflow-hidden ${isOpen
                        ? "opacity-100 mt-2 max-h-96 overflow-y-auto scroll-hidden"
                        : "max-h-0 opacity-0"
                    }`}
            >
                <ul className="text-sm text-white ps-0 mt-3">
                    {itemPlaylist.map((item, index) => (
                        <>
                            <LongCardRecommend key={index} data={item} onClick={() => onClickPlayMusic(item, 2)} />
                        </>
                    ))}
                </ul>
            </div>
        </div>
    );
};

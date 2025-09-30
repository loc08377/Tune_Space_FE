import ShortCard from "../../../components/card/shortCard/shortCard";

import "swiper/css";
import "swiper/css/navigation"; 
import "swiper/css/pagination";

import './cssContent.css'

const mang = [
  { hinhAnh: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTUFGGj5Qau2OSWyrxYXJcA4AnA8eU33ytano2djA-9IZ7E0hn5", nameAlbum: "Tên của Album 1", nameArtist: "Tên ca sỉ hoặc nhóm nhạc"},
  { hinhAnh: "https://photo-resize-zmp3.zmdcdn.me/w240_r1x1_jpeg/images/8/7/0/e/870ea540b1d5fb5c15c8251254bbb403.jpg", nameAlbum: "Tên của Album 2", nameArtist: "Tên ca sỉ hoặc nhóm nhạc" },
  { hinhAnh: "https://photo-resize-zmp3.zmdcdn.me/w240_r1x1_jpeg/images/8/7/0/e/870ea540b1d5fb5c15c8251254bbb403.jpg", nameAlbum: "Tên của Album 3", nameArtist: "Tên ca sỉ hoặc nhóm nhạc" },
  { hinhAnh: "https://photo-resize-zmp3.zmdcdn.me/w240_r1x1_jpeg/images/8/7/0/e/870ea540b1d5fb5c15c8251254bbb403.jpg", nameAlbum: "Tên của Album 4", nameArtist: "Tên ca sỉ hoặc nhóm nhạc" }, 
  { hinhAnh: "https://photo-resize-zmp3.zmdcdn.me/w240_r1x1_jpeg/images/8/7/0/e/870ea540b1d5fb5c15c8251254bbb403.jpg", nameAlbum: "Tên của Album 5", nameArtist: "Tên ca sỉ hoặc nhóm nhạc" }, 
];

function row() {
  return (
    <div>
      <div className="row g-2">
        {mang.map((item, index) => (
          <div className="custom-col" key={index}>
            <ShortCard image={item.hinhAnh} nameAlbum={item.nameAlbum} nameArtist={item.nameArtist}/>
          </div>
        ))}
      </div>
    </div>
  );
}


export default row;

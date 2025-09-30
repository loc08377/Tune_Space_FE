import React from "react";
import banner1 from '../../../assets/images/image_sliderShow/banner1.jpeg';
import banner2 from '../../../assets/images/image_sliderShow/banner2.jpg';
import banner3 from '../../../assets/images/image_sliderShow/banner3.jpg';
import banner4 from '../../../assets/images/image_sliderShow/banner4.jpg';
import banner5 from '../../../assets/images/image_sliderShow/banner5.jpg';
import banner6 from '../../../assets/images/image_sliderShow/banner6.jpeg';
import banner7 from '../../../assets/images/image_sliderShow/banner7.jpeg';
import banner8 from '../../../assets/images/image_sliderShow/banner8.jpg';
import banner9 from '../../../assets/images/image_sliderShow/banner9.jpg';
import banner10 from '../../../assets/images/image_sliderShow/banner10.jpg';
import banner11 from '../../../assets/images/image_sliderShow/banner11.jpg';
import banner12 from '../../../assets/images/image_sliderShow/banner12.png';

const banner = 'https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2020/9/21/838008/Rap-Viet-12.jpg';

const images = [
    banner, banner1, banner2, banner3, banner4, banner5, banner6, 
    banner7, banner8, banner9, banner10, banner11, banner12
];

function SliderItem({ onClick }) {
    return (
        <>
            {images.map((image, index) => (
                <div 
                    key={index} 
                    className="item" 
                    style={{ backgroundImage: `url(${image})` }}
                    onClick={() => onClick(index)} 
                >
                    <div className="content">
                        <div className="title">SLIDER {index + 1}</div>
                        <div className="name">EAGLE</div>
                        <div className="des">
                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officiis culpa similique consequuntur, reprehenderit dicta repudiandae.
                        </div>
                        <div className="btn">
                            <button>See More</button>
                            <button>Subscribe</button>
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
}

export default SliderItem;

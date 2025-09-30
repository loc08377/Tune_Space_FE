function FormRender({ title, data }) {
    return (
        <>
            <div className="container__personal--wrapper-item active form-render">
                <div className="container__personal--control">
                    <div className="personal__title--left">
                        <span>{title}</span> <i class="fas fa-chevron-right" ></i>
                        <i className="bi bi-chevron-right"></i>
                    </div>
                   <div className="personal__title--right float-end">
                        <button>
                            <i class="fas fa-play  me-2" ></i>
                            Phát Tất Cả
                        </button>
                    </div>
                </div>

                <div className="song-side__playlist--carousel playlist ">
                    {data?.map((song, index) => (
                        <a
                            href="."
                            className="playlist__carousel-item"
                            key={index}
                        >
                            <div className="playlist__carousel-item--img">
                                <img src={song.avatar} alt="#" />
                                <i className="bi bi-play-circle"></i>
                            </div>
                            <div className="playlist__carousel-item--title text-card-content">
                                {song.album}
                            </div>
                            <div className="playlist__carousel-item--subtitle text-card-content">
                                {song.singer}
                            </div>
                        </a>
                    ))}
                    
                </div>
            </div>
        </>
    );
}
export default FormRender;

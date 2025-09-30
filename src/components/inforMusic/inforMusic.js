import './InforMusic.css'

function InfoMusic( { countSong } ) {
  return (
    <div className="mt-4">
        <h3>Thông tin</h3>
        <p className="songs mb-0">Số bài hát: {countSong}</p>
        {/* <p className="date mt-0">Ngày phát hành: 4/15/2025</p> */}
    </div>
  );
}

export default InfoMusic;

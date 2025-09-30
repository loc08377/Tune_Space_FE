import ShortCard from "../../card/shortCard/shortCard";
import './RowListMusic/rowListMusic.css'

  function RowListMusic({data}) {
    return (
      <div className="grid-5">
        {data.map((item) => (
          <div key={item.id} className="col-6 col-sm-4 col-md-3 col-lg-2">
            <ShortCard data={item}/>
          </div>
        ))}
      </div>
    );
  }
  
  export default RowListMusic;
  
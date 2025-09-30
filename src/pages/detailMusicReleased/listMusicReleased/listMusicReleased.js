import LayoutDetail from "../../../components/layout/layoutDetail/layoutDetail";
import { memo, useEffect, useState } from "react";

import style from "../../assert/Style.module.scss";
import { fetchMusicNewReleased } from "../../../service/api/apiService.js";

function ListReleased() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const newReleased = await fetchMusicNewReleased({ page: 0, size: 15 });
        setData(newReleased);
      } catch (error) {
        console.error("Failed to fetch new released music:", error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={`mt-3 ${style.container_custom}`}>
      {data.length > 0 && (
        <div>
          <LayoutDetail
            data={data}
            single={false}
            isDeleteMode={false}
            selectedItems={[]}
            onCheckboxChange={() => {}}
            onSelectAll={() => {}}
          />
        </div>
      )}
    </div>
  );
}

export default memo(ListReleased);

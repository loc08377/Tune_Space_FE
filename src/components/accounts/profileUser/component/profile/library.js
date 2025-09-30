import ComponentLayout from "../../../../layout/componentLayout/conponentLayout";
import RowPlayList from "../../../../layout/componentLayout/MyPlayList/rowPlayList";
import { ButtonDetail } from "../../../../ui/button/button";

import TabLibrary from "./tabsLibrary";

function Library() {
  return (
    <>
      <div className="px-3">
        <div className="mt-5">
          <ComponentLayout checkLibrary={true} title="PlayList" content={<RowPlayList />} button={<ButtonDetail link={"playList"} />} />
        </div>

        <div className="mt-2">
          <ComponentLayout title="Bài hát" content={<TabLibrary />} />
        </div>
      </div>
    </>
  );
}

export default Library;

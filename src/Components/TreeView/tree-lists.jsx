import React from "react";
import Treeitems from "./tree-items";

function Treelists({ List = [] ,isChild=false}) {
  return (
    <ul className={isChild ? "menu-list-container" : "tree-list-container"}>
      {List && List.length
        ? List.map((listItem) => <Treeitems item={listItem} />)
        : null}
    </ul>
  );
}

export default Treelists;

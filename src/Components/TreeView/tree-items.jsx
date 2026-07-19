import React, { useState } from "react";
import Treelists from "./tree-lists";


function Treeitems({ item }) {
  const [displayChildren, setDisplayChildren]=useState({});
  const handleToggleChildren=(getCurrentLable)=>{
   setDisplayChildren(
    {
      ...displayChildren,
      [getCurrentLable] : !displayChildren[getCurrentLable],
    }
   )

  }
console.log( displayChildren);

  return (
    <>
      <li >
        <div className="menu-item">
                <p>{item.label}</p>
            {
                item && item.children && item.children.length ? <span onClick={()=>handleToggleChildren(item.label)}
                style={{ fontSize: "2rem", color: "white" }}
                >{
                  displayChildren[item.label] ?"\u2212" :"\u002B"
                }</span> : null
            }
        </div>
        {item && item.children && item.children.length > 0 && displayChildren[item.label]? (
          <Treelists List={item.children} isChild={true} />
        ) : null}
      </li>
    </>
  );
}

export default Treeitems;

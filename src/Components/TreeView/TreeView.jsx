import React from 'react'
import treeData from './TreeViewData'
import "./treeView.css"
import Treelists from './tree-lists'
function Treeview({TreeData=[]}) {

  return (
    <>
    <div className="menu-list-container">
    <Treelists  List={TreeData  }/>
    </div>
    </>
  )
}

export default Treeview
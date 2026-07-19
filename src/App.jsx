import { useState } from 'react'
import './App.css'
// import TreeView from './Components/TreeView/TreeView'
import Treeview from './Components/TreeView/TreeView'
import treeData from './Components/TreeView/TreeViewData'

function App() {

  return (
   <>
  <Treeview TreeData={treeData} />
   </>
  )
}

export default App

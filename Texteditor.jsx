import { useEffect, useRef } from 'react'
import Quill from 'quill'
import 'quill/dist/quill.snow.css'
function Texteditor() {
    const wrapperRef = useRef()
    useEffect(()=>{
        const edit = document.createElement("div")
        wrapperRef.current.append(edit)
        new Quill(edit , { theme: "snow" })
    },[])
  return (
    <div id='editor' ref={wrapperRef}></div>
  )
}

export default Texteditor
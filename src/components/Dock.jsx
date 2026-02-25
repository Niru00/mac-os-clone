import React from 'react'
import './dock.scss'


const Dock = ({setIsOpen}) => {
  return (
   <footer>
    <div className="icon calender" onClick={()=>setIsOpen(prev=>({...prev,calender:true}))}>
        <img src="/icons/calender.svg" alt="" />
    </div>
    <div className="icon cli" onClick={()=>setIsOpen(prev=>({...prev,comand:true}))}>
        <img src="/icons/cli.svg" alt="" />
    </div>
    <div className="icon github" onClick={()=>setIsOpen(prev=>({...prev,github:true}))}>
        <img src="/icons/github.svg" alt="" />
    </div>
    <div className="icon link" >
        <img src="/icons/link.svg" alt="" />
    </div>
    <div className="icon mail">
        <img src="/icons/mail.svg" alt="" />
    </div>
    <div className="icon note"  onClick={()=>setIsOpen(prev=>({...prev,note:true}))}>
        <img src="/icons/note.svg" alt="" />
    </div>
    <div className="icon pdf"  onClick={()=>setIsOpen(prev=>({...prev,resume:true}))}>
        <img src="/icons/pdf.svg" alt="" />
    </div>
        <div className="icon spotify"  onClick={()=>setIsOpen(prev=>({...prev,spotify:true}))}>
        <img src="/icons/spotify.svg" alt="" />
    </div>
   </footer>
  )
}

export default Dock
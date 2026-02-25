import React from 'react'
import './nav.scss'
import Date from './DateTime'


const Nav = ({setIsOpen}) => {
  function openTerminal(){
    setIsOpen(prev => ({ ...prev, comand: true }));
  }
  return (
    <nav>
     <div className="left">
      <img src="https://cdn-icons-png.flaticon.com/128/226/226769.png" alt="" />
      <h4>Nirupam</h4>
      <h4>File</h4>
      <h4>Window</h4>
      <h4 onClick={()=>{
        openTerminal();
      }}>Terminal</h4>
     </div>
     <div className="right">
       <i class="fa-solid fa-wifi"></i>
         <i class="fa-solid fa-battery-three-quarters"></i>
         <h4>  <Date/></h4>
 
     </div>
    </nav>
  )
}

export default Nav
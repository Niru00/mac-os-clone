import React from 'react'
import WindowPanel from './WindowPanel'
import Calendar from 'react-calendar'
import { useState } from 'react'
import 'react-calendar/dist/Calendar.css'
import './Calender.scss'


const Calender = ({setIsOpen,bringToFront,windowZ,windowName}) => {
   
  const [value, onChange] = useState(new Date());
  
  return (
    <WindowPanel setIsOpen={setIsOpen} bringToFront={bringToFront} windowZ={windowZ} windowName={windowName}>
       <Calendar className="calender" onChange={onChange} value={value}/>
    </WindowPanel>
  )
}

export default Calender
import React from 'react'
import WindowPanel from './WindowPanel'
import './resume.scss'

const Resume = ({setIsOpen,windowName, bringToFront, windowZ}) => {
  return (
<WindowPanel setIsOpen={setIsOpen} windowName={windowName} bringToFront={bringToFront} windowZ={windowZ}>
    <div className="resumePanel">
       <iframe src="/resume.pdf" frameborder="0"></iframe>
    </div>
</WindowPanel>
  )
}

export default Resume
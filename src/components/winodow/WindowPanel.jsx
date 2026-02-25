import { useState, useEffect } from 'react'
import { Rnd } from 'react-rnd'
import './windowPanel.scss'

const WindowPanel = ({ children, setIsOpen, windowName, bringToFront, windowZ }) => {
  const [isClosing, setIsClosing] = useState(false);
  const [xposition] = useState(Math.floor(Math.random() * (window.innerWidth - 600)));
  const [yposition] = useState(Math.floor(Math.random() * (window.innerHeight - 400)));

   
 

  useEffect(() => {
    if (isClosing) {
      setTimeout(() => {
        setIsOpen(prev => ({ ...prev, [windowName]: false }))
      }, 300)
    }
  }, [isClosing])

  return (
    <Rnd default={{ x: xposition, y: yposition, width: 600, height: 400  }} style={{zIndex: windowZ || 10}} onMouseDown={()=>bringToFront(windowName)}>
      <div className={`window-panel ${isClosing ? 'closing' : ''}`}>
        <div className="nav">
          <div className="dot">
            <div className="red" onClick={() => setIsClosing(true)}>
              <i className="fa-solid fa-xmark"></i>
            </div>
            <div className="yellow">
              <i className="fa-solid fa-minus"></i>
            </div>
            <div className="green" >
              <i className="fa-solid fa-plus"></i>
            </div>
          </div>
          <div className="title">
            <h4>Nirupam-yrx</h4>
          </div>
        </div>

        <div className="content">{children}</div>
      </div>
    </Rnd>
  )
}

export default WindowPanel

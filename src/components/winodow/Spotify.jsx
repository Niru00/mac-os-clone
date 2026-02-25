import React from 'react'
import WindowPanel from './WindowPanel'
import './spotify.scss'

const Spotify = ({setIsOpen,windowName, bringToFront,windowZ}) => {
  return (
   <WindowPanel setIsOpen={setIsOpen} windowName={windowName} bringToFront={bringToFront} windowZ={windowZ}>
     <div className="spotifyPanel">
        <iframe data-testid="embed-iframe" style={{borderRadius: "12px"}} src="https://open.spotify.com/embed/playlist/37i9dQZEVXbMWDif5SCBJq?utm_source=generator&theme=0" width="100%" height="752" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
     </div>
   </WindowPanel>
  )
}

export default Spotify
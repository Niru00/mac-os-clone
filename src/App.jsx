import React, { useState } from 'react'
import './app.scss'
import Dock from './components/Dock'
import Nav from './components/Nav'
import Github from './components/winodow/Github'
import Note from './components/winodow/Note'
import Resume from './components/winodow/Resume'
import Spotify from './components/winodow/Spotify'
import Calender from './components/winodow/Calender'
import Comand from './components/winodow/Comand'


const App = () => {

const [globalZ, setGlobalZ] = useState(10);
const [windowZ, setWindowZ] = useState({});

function bringToFront(windowName) {
  setGlobalZ(prev => {
    const newZ = prev + 1;
    setWindowZ(wz => ({ ...wz, [windowName]: newZ }));
    return newZ;
  });
}


  const [isOpen, setIsOpen] = useState({
    github: false,
    note: false,
    resume: false,
    spotify: false,
    calender:false,
    comand:false,
  })
  return (
  <main>
    <Nav setIsOpen={setIsOpen}/>
<Dock setIsOpen={setIsOpen}/>
{isOpen.github?<Github setIsOpen={setIsOpen} bringToFront={bringToFront} windowZ={windowZ["github"]} windowName="github"/>:""}
{isOpen.note?<Note setIsOpen={setIsOpen} bringToFront={bringToFront} windowZ={windowZ["note"]} windowName="note"/>:""}
{isOpen.resume?<Resume setIsOpen={setIsOpen} bringToFront={bringToFront} windowZ={windowZ["resume"]} windowName="resume"/>:""}
{isOpen.spotify?<Spotify setIsOpen={setIsOpen} bringToFront={bringToFront} windowZ={windowZ["spotify"]} windowName="spotify"/>:""}
{isOpen.calender?<Calender setIsOpen={setIsOpen} bringToFront={bringToFront} windowZ={windowZ["calender"]} windowName="calender"/>:""}
{isOpen.comand?<Comand setIsOpen={setIsOpen} bringToFront={bringToFront} windowZ={windowZ["comand"]} windowName="comand"/>:""}
  </main>
  )
}

export default App
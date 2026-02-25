import React from 'react'
import WindowPanel from './WindowPanel'
import { ReactTerminal } from "react-terminal";



const Comand = ({setIsOpen,bringToFront,windowZ,windowName}) => {


  
const commands = {
  help: () => {
    return "Available commands: help, echo, date, open [app]"; 
  },
  echo: (args) => {
    return args.join(" "); 
  },
  date: () => {
    return new Date().toString();
  },

  open: (args) => {
    const appName = args ? args.toLowerCase().trim() : "";
    if (appName === "spotify") { 
      setIsOpen(prev => ({ ...prev, spotify: true }));
      bringToFront("spotify");
      return "Opening Spotify...";
    }
    else if (appName === "calender") {
      setIsOpen(prev => ({ ...prev, calender: true }));
      bringToFront("calender");
      return "Opening Calender...";
    }
    else if (appName === "github") {
      setIsOpen(prev => ({ ...prev, github: true }));
      bringToFront("github");
      return "Opening Github...";
    }
  }

};
  
  return (
    <WindowPanel setIsOpen={setIsOpen} bringToFront={bringToFront} windowZ={windowZ} windowName={windowName}>
      <ReactTerminal
        prompt="$"
        welcomeMessage="Welcome to the terminal. Type 'help' to see available commands."
        commands={commands}
       showControlButtons={false}
       theme="my-custom-theme"
       themes={{
    "my-custom-theme": {
      themeBGColor: "#000000",
      themeToolbarColor: "#000",
      themeColor: "#4a9806",
      themePromptColor: "#ce0c0c"
    }
  }}
   
        />
    </WindowPanel>
  )
}

export default Comand
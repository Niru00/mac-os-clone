import React from 'react'
import WindowPanel from './WindowPanel'
import  gitData  from '../../assets/github.json'
import './github.scss'

const GetCard=({data})=>{
    return  <div className="card">
      <div className="img">
        <img src={data.img} alt="" />
      </div>
        <h2 className='title'>{data.title}</h2>
        <div className="techstack">
        {data.techStack.map((tag)=>{
            return <span className='tag'>{tag}</span>
        })}
        </div>
        <div className="links">
       {data.repoLink && <a href={data.repoLink}>repoLink</a>}
        {data.liveLink && <a href={data.liveLink}>livelink</a>}
        </div>
    </div>
}

const Github = ({setIsOpen,windowName, bringToFront, windowZ}) => {
  return (
    <WindowPanel setIsOpen={setIsOpen} windowName={windowName} bringToFront={bringToFront} windowZ={windowZ}>
        <div className="cards">
         {gitData.map((data)=>{
            return <GetCard data={data}/>
         })}
        </div>
    </WindowPanel>
  )
}

export default Github
import { Link } from "react-router-dom"
import s from './homeMenu.module.css'


import { Button } from "../componets/Button"
import bgVideo from "../assets/mainMenuBG.mp4";


export function HomeMenu()
{
    return (
        <div className = {s.main}>
            <video 
                src = {bgVideo}
                autoPlay
                loop
                muted
                className = {s.bgVideo}
            />

        </div>
    )
}
import './App.css'

//import { Button } from './componets/Button'

import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import { AboutMe } from './pages/aboutMe'
import { HomeMenu } from './pages/homeMenu'
import { SideProjects } from './pages/sideProjects'

function App() {
    return(
        <Router>
            <Routes>
                <Route path = "/" element = {<HomeMenu/>}/>
                <Route path = "/aboutme" element = {<AboutMe/>}/>
                <Route path = "/sideprojects" element = {<SideProjects/>}/>
            </Routes>
        </Router>
    )
}

export default App

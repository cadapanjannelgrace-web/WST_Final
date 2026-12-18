import './App.css'
import { NavLink, Outlet } from 'react-router-dom'  

function App() {
 
  return (
    <>
    <nav>
      <NavLink to = "/" className="a">DragonBall</NavLink>
      <NavLink to = "/about" className="a">Naruto</NavLink>
      <NavLink to = "/contact" className="a">Harry Potter</NavLink>
    </nav>
     
    <Outlet/>
    
    </>
  )
}

export default App

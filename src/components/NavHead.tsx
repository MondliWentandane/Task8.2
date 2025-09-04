import React from 'react'
import Navbar from './Navbar'
import Header from './Header'
import bgImg from '../images/bg-pattern-intro-desktop.svg'

const NavHead = () => {
  return (
    <div style={heade_navStyle}>
    <Navbar/>
    <Header/> 
    </div>
  )
}

const heade_navStyle:React.CSSProperties = {
  backgroundColor: 'rgba(243, 116, 116, 1)',
  color: 'white',
  backgroundImage: `url(${bgImg})`,
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  borderBottomLeftRadius: '50px',
  position: 'relative',
  overflow: 'hidden',
  height: '15rem',
  width: '100%'
}

export default NavHead

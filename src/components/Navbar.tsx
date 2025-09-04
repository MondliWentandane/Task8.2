
import React from 'react'
import log from '../images/logo.svg'


const Navbar:React.FC = () => {
  return (
    <nav style={navStyle}>
        <img src={log} alt="The Logo" style={imgStyle}/>
        <div style={groupedB}>
         <div style={divButtons}>
            <button style={buttonStyles}>Overview</button>
            <button style={buttonStyles}>About</button>
            <button style={buttonStyles}>Connect</button>
        </div>
        <div style={divButtons}>
            <button style={buttonStyles}>Login</button>
            <button style={buttonStyles}>Sign Up</button>
        </div>
        </div>

    </nav>
  )
}



//== Below is my style ==

const navStyle:React.CSSProperties ={
    backgroundColor: 'rgba(243, 116, 116, 1)',
    display: 'inline-flex',
    gap: '2rem',
    width: '99%',
    height: '3rem',
    borderBottomRightRadius: '1.4rem',
    borderBottomLeftRadius: '1.4rem',
    /**
     * Nelow I am styling the position
     */
    position: 'fixed',
    top: 0,
    left: 0,
    justifyContent: 'space-between',
    marginLeft: '0.4rem'
}
const groupedB:React.CSSProperties ={
    
    display: 'inline-flex',
    gap: '9rem',
    marginRight: '1.3rem'
}
const buttonStyles:React.CSSProperties = {
    backgroundColor: 'transparent',
    color: 'rgba(253, 253, 253, 1)',
    fontSize: '0.7rem',
    borderStyle: 'solid',
    borderWidth: '0.1rem',
    borderRadius: '2rem',
    borderColor: 'white',
    
    width: '3.5rem',
    height: '1.4rem',
    textAlign: 'center'
}
const divButtons:React.CSSProperties = {
    fontSize: '0.5rem',
    marginTop: '1.4rem',
    display: 'inline-flex',
    gap: '0.3rem'
}
const imgStyle:React.CSSProperties = {
    position: 'sticky',
    top: 20,
    left: 30,
    width: '4rem',
    height: '1.5rem',
}


export default Navbar

import React from 'react'

const Header = () => {
  return (
    <div style={headStyle}>
        <h1 style={{fontSize: '3rem'}}>A modern publishing platform</h1>
        <p>Grow your audienceand build your online brand</p>
        <div style={theBut}>
            <button style={btnSt}>Start for free</button>
            <button style={btnSt}>Learn More</button>
        </div>
    </div>
    
  )
}

const headStyle:React.CSSProperties={
    marginTop: '4rem',
    textAlign: 'center',
    
}
const theBut:React.CSSProperties={
    display: 'inline-flex',
    gap: '1rem'
}
const btnSt:React.CSSProperties={
    borderRadius: '2rem',
    height: '1.7rem',
    borderWidth: '0.1rem',
    backgroundColor: 'transparent',
    color: 'white',
    borderColor: 'white'
    
}




export default Header

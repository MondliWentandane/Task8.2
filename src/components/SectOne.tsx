import React from 'react'
import imgPhone from '../images/illustration-phones.svg'

const SectOne = () => {
  return (
    <div style={mainStyle}>
      <img src={imgPhone} alt="" style={imgStyle} />
      <div style={textStyle}>
        <h3>State of the Art Infrastructure</h3>
        With reliability and speed in mind, worldwide data centers provide the
        backbone for ultra-fast connectivity. This ensures your site will load
        instantly, no matter where your readers are, keeping your site
        competitive.
      </div>
    </div>
  )
}

/**
 * == Below is my style
 */

const mainStyle: React.CSSProperties = {
    backgroundColor: 'rgb(49, 36, 61)',
    color: 'White',
    fontSize: '1.1rem',
    width: '100%',
    height: '19.5rem',

    marginTop: '5rem',
    borderRadius: '3rem',
    display: 'inline-flex',

}
const imgStyle: React.CSSProperties ={
    width: '40%',
    height: '30rem',
    marginBottom: '3rem',
    position: 'absolute',
    top: '54.5rem'
}
const textStyle:React.CSSProperties= {
    width: '40%',
    marginLeft: '55%',
    marginTop: '1%'

}


export default SectOne

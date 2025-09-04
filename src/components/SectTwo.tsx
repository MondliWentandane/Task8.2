import React from 'react'
import lapImg from '../images/illustration-laptop-desktop.svg'

const SectTwo = () => {
  return (
    <div style={sectStyle}>
      <div>
        <img src={lapImg} alt=""  style={imgStyle}/>
      </div>        
      <div style={divStyle}>
        <h3>Free, open, simple</h3>
            Blogr is a free and open source application backed by a large
            community of helpful developers. It supports features such as code
            syntax highlighting, RSS feeds, social media integration, third-party
            commenting tools, and works seamlessly with Google Analytics. The
            architecture is clean and is relatively easy to learn.
        <h3>Powerful tooling</h3>
            Batteries included. We built a simple and straightforward CLI tool that
            makes customization and deployment a breeze, but capable of
            producing even the most complicated sites.
      </div>
    </div>
  )
}

/**
 * === Here is my style 
 */
const sectStyle:React.CSSProperties ={
  width: '100%',
  height: 'fit-content',
  fontSize: '1.2rem',
  marginTop: '9rem',

  display: 'inline-flex',
  gap: '1rem'
}
const divStyle:React.CSSProperties = {
  width: '50%',
  marginRight: '2rem'
}
const imgStyle:React.CSSProperties = {
  width: '70%',
}

export default SectTwo

import React from 'react'
import OurImage from '../images/illustration-editor-desktop.svg'
import bgImg from '../images/bg-pattern-intro-desktop.svg'

const Intro = () => {
  return (
    <div style={introStyle}>
      <div style={divStyle}>
        <h3>Introducing an extensible editor</h3>
        Blogr features an exceedingly intuitive interface which lets you focus
        on one thing: creating content. The editor supports management of
        multiple blogs and allows easy manipulation of embeds such as images,
        videos, and Markdown. Extensibility with plugins and themes provide
        easy ways to add functionality or change the looks of a blog.
        <h3>Robust content management</h3>
        Flexible content management enables users to easily move through
        posts. Increase the usability of your blog by adding customized
        categories, sections, format, or flow. With this functionality, you’re in
        full control
      </div>
      <div>
        <img src={OurImage} alt=""  style={imgStyle}/>
      </div>
    </div>
  )
}


/**
 * === Here is my style 
 */
const introStyle:React.CSSProperties ={
  width: '100%',
  height: 'fit-content',
  fontSize: '1.2rem',

  display: 'inline-flex',
  gap: '10rem'
}
const divStyle:React.CSSProperties = {
  backgroundImage: `url(${bgImg})`,
  width: '50%',
  marginLeft: '3rem',
  
}
const imgStyle:React.CSSProperties = {
  width: '80%',
}



export default Intro

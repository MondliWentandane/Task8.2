import React from 'react'

const Title = () => {
  return (
    <h2 style={theTitleStyle}>Designed for the future</h2>
  )
}

/**
 * Below is the style for the heading
 */
const theTitleStyle:React.CSSProperties={
    fontStyle: 'italic',
    fontSize: '2.3rem',
    textAlign: 'center',
    marginTop: '4rem',
    

}

export default Title

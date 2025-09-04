import React from 'react'
import logoImg from '../images/logo.svg'

const Footer = () => {
  return (
      <footer style={footStyle}>
        <img src={logoImg} alt="" style={imgStyle}/>
        <table>
            <thead>
                <tr style={thStyle}>
                    <th>Product</th>
                    <th>Company</th>
                    <th>Connect</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td style={thStyle}>Overview</td>
                    <td>About</td>
                    <td>Contact</td>
                </tr>
                <tr style={thStyle}>
                    <td>Pricing</td>
                    <td>Team</td>
                    <td>Newsletter</td>
                </tr>
                <tr style={thStyle}>
                    <td>Marketplace</td>
                    <td>Blog</td>
                    <td>LinkedIn</td>
                </tr>   
                 <tr style={thStyle}>
                    <td>Features</td>
                    <td>Careers</td>
                    <td></td>
                </tr>
                <tr style={thStyle}>
                    <td>Intergrations</td>
                    <td></td>
                    <td></td>
                </tr>                             
            </tbody>
        </table>
       
      </footer>
  )
}


const imgStyle:React.CSSProperties = {
    marginTop: '1rem',
    marginLeft: '7rem',
    width: '4rem',
    height: '1.5rem',


}
const footStyle:React.CSSProperties = {
    backgroundColor: 'rgba(51, 40, 70, 1)',
    color: 'white',
    fontSize: '0.8rem',
    height: '8rem',
    width: '100%',

    display: 'inline-flex',
    gap: '3rem',
    borderTopRightRadius: '3rem'
}
const thStyle:React.CSSProperties={
    gap: '1rem'
}

export default Footer

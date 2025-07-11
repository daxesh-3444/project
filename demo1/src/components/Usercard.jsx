import React from 'react'
import './Usercard.css'

function Usercard(props) {
  return (
    <div>
      <div className='user-container' style={props.style}>
        <p id='user-name'>{props.name}</p>
        <img id='user-img' src={props.image} alt={props.name} />
        <p id='user-desc'> {props.desc}</p>
      </div>
      <div>
        
      </div>
    </div>

  )
}

export default Usercard 
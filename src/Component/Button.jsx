import React from 'react'

const Button = () => {
    const handleClick = () =>
    {
        alert("button clicked")
    }
  return (
    <div>
      <button onClick = {handleClick}> Click me</button>
    </div>
  )
}

export default Button

import React from 'react'

const Condition = () => {
    const isLoggedIn = false
  return (
    <div>
        <h1> {isLoggedIn? "Welcome back!" : "Login Please"}</h1>
    </div>
  )
}

export default Condition

import React, { useEffect, useState } from 'react'

const Header = (data) => {
  const logout=(()=>{

  })
  return (
    <div>
        <h1> Hello!<br/> {data.data.name}</h1>
        <button onClick={logout}>Logout</button>
    </div>
  )
}

export default Header
import React from 'react'
import  Home  from './pages/Home/Home';
import { Login } from './pages/Login/Login';

export const App = () => {
  return (
    <>
    <Login/>
    <Home/>
    <div>App</div>
    </>
  )
}

export default App;
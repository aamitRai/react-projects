import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Video from './pages/Video/Video.jsx'
import { RouterProvider ,createBrowserRouter } from 'react-router-dom';
const router= createBrowserRouter([
  {path :"/", element:<App/>},
  {path :"/video/:categoryId/:videoId", element:<Video/>}

]) 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)

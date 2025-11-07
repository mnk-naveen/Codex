import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Enquiryform from './EnquiryForm.jsx'
import Registration from './Registration .jsx'
import Batchallocation from './Batchallocation.jsx'
import Correctionbatch from './Correctionbatch.jsx'
import Dashboard from './Dashboard.jsx'


const router=createBrowserRouter([
  {
    path:'/',
    element:<Dashboard/>
  },
  {
    path:'/Registration',
    element:<Registration/>
  },
  {
    path:'/Enquiryform',
    element:<Enquiryform/>
  },
  {
    path:'/Batchallocation',
    element:<Batchallocation/>
  },
  {
    path:'/Correctionbatch',
    element:<Correctionbatch/>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)

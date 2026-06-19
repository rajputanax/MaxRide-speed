import { useState } from 'react'
import './App.css'
import LandingPage from './pages/LandingPage'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import UserLogin from "./pages/auth/UserLogin"
import UserRegister from "./pages/auth/UserRegister"
import DriverRegister from "./pages/driver/DriverRegister"
import ApplyToDrive from "./pages/driver/ApplyToDrive"
import RequestForARide from "./pages/user/RequestForARide"

function App() {
 const router = createBrowserRouter([
  {
   

   index: true,
    path: "/",
    element:  <LandingPage />,
 
     
      
     
    
    
  },
    { path: "/user/login", element: <UserLogin /> },
    { path: "/user/register", element: <UserRegister /> },
    { path: "/user/request-ride", element: <RequestForARide /> },
    { path: "/driver/register", element: <DriverRegister /> },
    { path: "/driver/apply-to-drive", element: <ApplyToDrive /> },
]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App

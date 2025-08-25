import React from 'react'
import { Outlet } from "react-router-dom";

function Dashbord() {
  return (
    <div>Dashbord page
        <Outlet />
    </div>
  )
}

export default Dashbord
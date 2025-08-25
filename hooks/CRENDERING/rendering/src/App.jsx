import React from 'react'
import { useState } from 'react'
import LogoutBtn from './components/LogoutBtn'
import LoginBtn from './components/LoginBtn'


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  if(!isLoggedIn){
    return(
      <LoginBtn />
    )
  }









    return (
    <div>
      <h1>
        welcome averyone to daxesh's react app
      </h1>
      <div>
        {isLoggedIn && <LogoutBtn />}
      </div>
    </div>
    )




    // return(
    //   <div>
    //     {isLoggedIn ? <LogoutBtn /> : <LoginBtn />}
    //   </div>
    // )





//   if(isLoggedIn) {
//     return (
//       <LogoutBtn />
//     )
//   }
//   else {
//     return (
//     <LoginBtn />
//   )
// }
}

export default App
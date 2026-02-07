import React from 'react'

const AppRoutes = () => {
  return (
    <Router>
        <Route path="/user/register" element={<UserRegister/>} />
        <Route path="/user/login" element={<UserLogin/>}/>
    </Router>
  )
}

export default AppRoutes

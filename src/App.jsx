import { useState, useEffect, useContext } from 'react'
import './App.css'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { setLocalStorage, GetLocalStorage } from './utils/localStorage'
import { authContext } from './context/ContextProvider'

function App() {


  const [user, setUser] = useState(null)
  const [userLoggedin, setUserLoggedin] = useState(null)

  const context = useContext(authContext)
  console.log(context)

  const authData = GetLocalStorage()
  console.log("authData", authData.employee)

  useEffect(() => {
    if (authData) {
      const loggedInUser = localStorage.getItem("loggedInUser")
      if (loggedInUser) {
        try {
          const parsedLoggedInUser = JSON.parse(loggedInUser)
          setUser(parsedLoggedInUser.role)
          setUserLoggedin(parsedLoggedInUser.data)
        } catch (error) {
          console.error("Failed to parse loggedInUser:", error);
        }

      }
    }
  }, [])


  function handleLogin(email, password) {
    console.log("email", email)
    if (email == 'admin@example.com' && password == '123') {
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" })) // ✅ correct

      setUser('admin')

    } else if (authData) {
      const employee = authData.employee.find((e) => e.email === email && e.password === password)
      if (employee) {
        setUserLoggedin(employee)
        localStorage.setItem("loggedInUser", JSON.stringify({ role: "employee", data: employee }))
        setUser('employee')
      }


    } else {
      alert('Invalide credentials')
    }
  }


  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user === 'admin' ? <AdminDashboard changeUser={setUser} /> : user === 'employee' ? <EmployeeDashboard changeUser={setUser} user={userLoggedin} /> : null}

    </>
  )
}

export default App

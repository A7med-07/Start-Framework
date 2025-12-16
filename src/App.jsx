import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider,BrowserRouter, NavLink } from 'react-router-dom'
import Home from './Components/Home/Home'
import Navbar from './Components/Navbar/Navbar'
import Layout from './Components/Layout/Layout'
import Notfound from './Components/Notfound/Notfound'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Profile from './Components/Profile/Profile'



const routers = createBrowserRouter([
  {
    path:'/' , element:<Layout/> ,
    children:[
      {index:true , element:<Home/>},
      {path:'about' , element:<About/>},
      {path:'portfolio' , element:<Profile/>},
      {path:'contact' , element:<Contact/>},
      {path:'*' , element:<Notfound/>},
    ]
  }
])





function App() {
  const [count, setCount] = useState(0)

  return <>
 <RouterProvider router={routers}/>


  </>
}

export default App





















// (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
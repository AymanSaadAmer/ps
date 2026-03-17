import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Playstaion from './Components/Playstaion/Playstaion';
import Chipsy from './Components/Chipsy/Chipsy';
import Drinks from './Components/Drinks/Drinks';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';
import Layout from './Components/Layout/Layout';
import NoFound from './Components/NoFound/NoFound';
import { RouterProvider } from 'react-router-dom';
import { createBrowserRouter } from 'react-router-dom'
function App() {
  const [count, setCount] = useState(0)
let x = createBrowserRouter([
      {path: ``, element: <Layout />, children:[
      { path: `Navbar`, element: <Navbar /> },
      { index:true, element: <Playstaion /> },
      { path: `Drinks`, element: <Drinks /> },
      { path: `Chipsy`, element: <Chipsy /> },
      { path: `Footer`, element: <Footer /> },
      {path:`*`,element:<NoFound/>}
]},
      
    
]);

  return (<>
  <RouterProvider router={x}></RouterProvider>;
  </>
  )
}

export default App

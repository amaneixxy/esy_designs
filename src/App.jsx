import { useState } from 'react'
import Navbar from './components/Navbar'
import { createBrowserRouter ,RouterProvider} from 'react-router-dom'
import Home from './components/Home'
import Projects from './components/Projects'
import Contact from './components/Contact'
import About from './components/About'
import Logo from './components/Logo'
import Uiux from './components/Uiux'


function App() {
  const router  = createBrowserRouter([
    {path: "/",
      element: <> <Navbar/> <Home/> </>,
    },
    {path: "/projects",
      element: <> <Navbar/> <Projects/> </>,
    },
    {path: "/about",
      element: <> <Navbar/> <About/> </>,
    },
    {path: "/contact",
      element: <> <Navbar/> <Contact/> </>,
    },
    {path: "/logo",
      element: <> <Navbar/> <Logo/> </>,
    },
    {path: "/uiux",
      element: <> <Navbar/> <Uiux/> </>,
    },
    
  ])

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App

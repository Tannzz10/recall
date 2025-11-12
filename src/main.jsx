import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import Header from './components/header/Header.jsx'
import Footer from './components/footer/Footer.jsx'
import Home from './components/HOME/Home.jsx'
import About from './components/about/About.jsx'
import Contact from './components/contact/Contact.jsx'
import { Outlet } from 'react-router-dom'
import User from './components/user/User.jsx'
import Github from './components/github/Github.jsx'
import { githubLoader } from './components/github/Github.jsx'
const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <div>
        <Header />
        <Outlet />
        <Footer />
      </div>
    ),
    children: [
      {
        path: "",
        element: <Home/>
      },
      {
        path: "about",
        element: <About/>
      },
      {
        path: "contact",
        element: <Contact/>
      },
      {
        path: "user/:userId",
        element: <User/>
      },
      {
        path: "github",
        element: <Github/>,
        loader: githubLoader
      }
    ]
  }
])

// const router = createBrowserRouter(
//    createRoutesFromElements(
//     <Route path="/" element={<Outlet/>}>
//      <Route path="" element={<Home/>}/>
//        <Route path="about" element={<About/>}/>
//         <Route path="contact" element={<Contact/>}/>

//      </Route>
    
//    )
//  )



createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />
  </StrictMode>,
)

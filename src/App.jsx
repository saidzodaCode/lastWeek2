import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout' 
import About from './pages/About' 
import Contact from './pages/Contact' 
import Blog from './pages/Blog' 


export default function App() {
    let route = createBrowserRouter([
        {
            path: '/',
            element: <Layout />,
            children: [
                {
                    index: true, 
                    element: <Blog />
                },
                {
                    path: "blog",
                    element: <Blog />
                },
                {
                    path: "about",
                    element: <About />
                },
                {
                    path: "contact",
                    element: <Contact />
                },
            ]
        }
    ])
  return <RouterProvider router={route}/>
}
import React from 'react'
import {createBrowserRouter, RouterProvider, Outlet} from 'react-router-dom'

import Layout from './layout/Layout'
import Home from './pages/Home'
import Register from './pages/Register'
import Store from './pages/Store'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import CartPage from './pages/CartPage'
import WishlistPage from './pages/WishlistPage'

export default function App() {
  const router = createBrowserRouter([
       {
        path: '/',
        element: <Layout/>,
        children: [
          {index: true, element: <Home/>},
          {path: 'register', element: <Register/> },
          {path: 'shop', element: <Store/> },
          {path: 'about', element: <About/> },
          {path: 'contact', element: <Contact/> },
          {path: 'login', element: <Login/> },
          {path: 'cart', element: <CartPage/> },     
          {path: 'wishlist', element: <WishlistPage/> } 

         
        ]
      
       }

    ])
  return <RouterProvider router={router} />

  }

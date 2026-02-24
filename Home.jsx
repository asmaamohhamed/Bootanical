import React from 'react'
import Navbar from '../common/Navbar'
import Header from '../components/Header'
import Perfect from '../components/Perfect'
import Feature from '../components/Feature'
import InfoBar from '../components/Infobar'
import Banar from '../components/Banar'
import Daily from '../components/Daily'
import Footer from '../common/Footer'
import Brand from '../components/Brand'
import Subscribe from '../components/Subscribe'
export default function Home() {
  return (
    <>
        <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 ">

      {/* <Navbar/> */}
      <Header/>
      <br/> <br/>
      
      <Perfect/>
      <Feature/>
      <br/><br/>
      <br/><br/>
      <InfoBar/>
      <br/><br/>
      <br/><br/>
      <Banar/>
      <br/><br/>
      <Daily/>

     <br/><br/>
     <Brand/>
     
      <br/><br/>
      <br/><br/>
      <Subscribe/>
      <br/><br/>


      </div>
    </>
  )
}

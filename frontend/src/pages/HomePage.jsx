import React from 'react'
import Hero from '../components/homepage/Hero'
import Navbar from '../components/homepage/Navbar'
import Cuisines from '../components/homepage/Cuisines'
import Footer from '../components/Footer'
import IndianDelicacies from '../components/homepage/IndianDelicacies'
import Recmd from '../components/homepage/Recmd'
import Restaurants from '../components/homepage/Restaurants'

const Homepage = () => {
  return (
    <div className="w-full flex flex-col items-center bg-white">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO FULL WIDTH */}
      <div className="w-full">
        <Hero />
      </div>

      {/* MAIN CONTENT WRAPPER */}
      <div className="w-full flex justify-center px-4 sm:px-6 lg:px-12 py-8 sm:py-12 md:py-16">
        <div className="w-full max-w-[1200px] flex flex-col gap-12 items-center">
          
          {/* RECMD */}
          <div className="w-full sm:w-11/12 lg:w-full flex justify-center">
            <Recmd />
          </div>

          {/* INDIAN DELICACIES */}
          <div className="w-full sm:w-11/12 lg:w-full flex justify-center">
            <IndianDelicacies />
          </div>

          {/* CUISINES */}
          <div className="w-full sm:w-11/12 lg:w-full flex justify-center">
            <Cuisines />
          </div>

          {/* RESTAURANTS */}
          <div className="w-full sm:w-11/12 lg:w-full flex justify-center">
            <Restaurants />
          </div>

        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Homepage

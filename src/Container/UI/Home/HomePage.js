import React from 'react'
import UIBody from '../../../Component/UI/UIBody'
import HomeBanner from './HomeBanner'
import HomeAbout from './HomeAbout'
import HomeBestSeller from './HomeBestSeller'
import HomeChooseUs from './HomeChooseUs'
import HomeOffer from './HomeOffer'
import HomeTestimonials from './HomeTestimonials'

const HomePage = () => {
  return (
    <UIBody 
        content={
            <div>
              <HomeBanner />
              <HomeAbout />
              <HomeBestSeller />
              <HomeChooseUs />
              <HomeOffer />
              <HomeTestimonials />
            </div>
        }
    />
  )
}

export default HomePage

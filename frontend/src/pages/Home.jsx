import React from 'react'
import { HeroBanner } from '../components/HeroBanner'
import { Category } from '../components/Category'
import { FeaturedProducts } from '../components/FeaturedProducts'
import { SpecialOffer } from '../components/SpecialOffer'
import { Footer } from '../components/Footer'


export const Home = () => {
  return (
    <div>
       <HeroBanner/>
       <Category/>
       <FeaturedProducts/>
       <SpecialOffer/>
       <Footer/>
    </div>
  )
}

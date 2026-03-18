import React from 'react'
import Hero from '../Components/Hero'
import WhySection from '../Components/WhySection'
import Orders from '../Components/Orders'
import Menu from '../Components/Menu'
import Inventory from '../Components/Inventory'
import Chart from '../Components/Chart'
import AIAlerts from '../Components/AIAlerts'
import Reports from '../Components/Reports'
import Benifits from '../Components/Benifits'
import FAQ from '../Components/FAQ'
import Bottom from '../Components/Bottom'

const Home = () => {
  return (
    <div>
        <Hero />
        <WhySection />
        <Orders />
        <Menu />
        <Inventory />
        <Chart />
        <AIAlerts />
        <Reports />
        <Benifits />
        <FAQ />
        <Bottom />
    </div>
  )
}

export default Home
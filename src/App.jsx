import React, { useReducer } from 'react'
import { Route, Routes } from 'react-router-dom'
import { initialState, reduser } from './store/reduser'
import { MainContext } from './store/store'
import Tours from './pages/Tours'
import CreateTours from './pages/CreateTours'
import Destination from './pages/Destination'
import CreateDestination from './pages/CreateDestination'
import Users from './pages/Users'
import Layout from './layout/Layout'
import SitePageLayout from './LayoutSite/SitePageLayout'

import Home from './LayoutSite/SitePages/Home'
import SiteDestinations from './LayoutSite/SitePages/SiteDestinations'
import ToursPackages from './LayoutSite/SitePages/ToursPackages'
import Booking from './LayoutSite/SitePages/Booking'
import DestinationDetails from './LayoutSite/SitePages/DestinationDetails/DestinationDetails'
import TourDetails from './LayoutSite/SitePages/TourDetails/TourDetails'

const App = () => {

  const [state, dispatch] = useReducer(reduser, initialState)

  return (
    <MainContext.Provider value={{ state, dispatch }}>
      <Routes>
        <Route path='/' element={<SitePageLayout />}>
          
            <Route path="/" exact element={<Home/>} />
            <Route path="/site-destinations" element={<SiteDestinations/>}/>
            <Route path="/site-tours" element={<ToursPackages/>}/>
            <Route path="/site-booking" element={<Booking/>} />
            <Route path="/site-destination-details" element={<DestinationDetails/>} />
            <Route path="/site-tour-details" element={<TourDetails/>} />
          
        </Route>
      
        <Route path='/isAdmin' element={<Layout />}>
          <Route path='/isAdmin' element={<Destination />} />
          <Route path='/isAdmin/create-destination' element={<CreateDestination />} />
          <Route path='/isAdmin/tours' element={<Tours />} />
          <Route path='/isAdmin/create-tours' element={<CreateTours />} />
          <Route path='/isAdmin/users' element={<Users />} />
        </Route>
      </Routes>
    </MainContext.Provider>
  )
}

export default App
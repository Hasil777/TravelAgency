import { Box, useColorMode } from '@chakra-ui/react'
import React, { useEffect } from 'react'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import { Outlet, useLocation } from 'react-router-dom'

const SitePageLayout = () => {
  const { colorMode, toggleColorMode } = useColorMode()

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
    });
  };
  const { pathname } = useLocation();
  
    useEffect(() => {
      scrollToTop();
    }, [pathname]);
  
   

  const colorModeLight = () => {
    if(colorMode === "dark") {
      toggleColorMode()
    }
  }

  useEffect(() => {
    colorModeLight()
  },[])
  
  return (
    <Box>
      <SiteHeader/>
      <Box minH={"90vh"} maxH={"max-content"}>
      <Outlet/>
      </Box>
      <SiteFooter/>
    </Box>
  )
}

export default SitePageLayout
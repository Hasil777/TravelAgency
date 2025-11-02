import { Box, Heading } from '@chakra-ui/react'
import React from 'react'
import AllDestinations from './DestinationComponents/AllDestinations'
import Container from '../../components/container'

const SiteDestinations = () => {
  return (
    <Box minH={"100vh"}>
      <Container>
        <AllDestinations/>
      </Container>
    </Box>
  )
}

export default SiteDestinations
import { Box } from '@chakra-ui/react'
import React from 'react'
import Container from '../../components/container'
import AllTours from './ToursComponents/AllTours'

const ToursPackages = () => {
  return (
    <Box>
      <Container>
        <AllTours/>
      </Container>
    </Box>
  )
}

export default ToursPackages
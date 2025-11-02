import { Box } from '@chakra-ui/react'
import React from 'react'

const Container = ({children}) => {
  return (
    <Box maxW={"1400px"} w={"85%"} mx={"auto"}>{children}</Box>
  )
}

export default Container
import { Box, Button, Flex, Heading, Icon, Image, Text } from '@chakra-ui/react'
import React from 'react'
import homeBg from "../images/HomeBg.png"
import homeBg2 from "../images/banner-img-2.png"
import Container from '../../components/container'
import { Link } from 'react-router-dom'
import { BiSearchAlt } from "react-icons/bi"
import HomePage from './HomeComponents/home-page'
import HomeDestinations from './HomeComponents/home-destinations'
import HomeTours from './HomeComponents/home-tours'

const Home = () => {
  return (
    <Box >
      <Container>
        <HomePage/>
        <HomeDestinations/>
        <HomeTours/>
      </Container>
    </Box>
  )
}

export default Home
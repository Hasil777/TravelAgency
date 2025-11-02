import React, { useState } from 'react';
import { Box, Flex, Text, Button, Image, Icon } from '@chakra-ui/react';
import logo from "./images/Logo.png"
import { Link, useLocation } from 'react-router-dom';
import { RiAdminLine } from "react-icons/ri"
import { GrClose, GrMenu } from "react-icons/gr"



function SiteHeader() {

  const [activeMenu, SetActiveMenu] = useState(false)
  const {pathname} = useLocation()
  return (
    <Flex zIndex={"3"} position={"sticky"} top={"0"} bg={"white"} justifyContent="space-between" alignItems="center" shadow={"md"} py={{ base: "12px", md: "15px" }} w={"full"} px={{ base: "3%", md: "5%" }}>
      <Box flex={{ base: "1", sm: "none" }}>
        <Link to={"/"}><Image maxH={{ base: "33px", sm: "35px", md: "40px" }} minH={"30px"} maxW={"150px"} objectFit={"contain"} src={logo}></Image></Link>
      </Box>
      <Flex flex={{ base: "2", sm: "none" }} position={"relative"} alignItems="center" justifyContent={"end"} color={"blackAlpha.900"} fontSize={{ base: "14px", md: "15px" }}>
        <Link to={"/"}><Text display={{ base: "none", md: "block" }} transition={"ease-in-out .2s"} color={pathname ==="/"? "#fc8200" : "blackAlpha.800"} fontWeight={"500"} cursor={"pointer"} mr={{ base: "5px", md: "10px", lg: "12px" }} _hover={{ color: "#fc8200" }}>Home</Text></Link>
        <Link to={"/site-destinations"}><Text display={{ base: "none", md: "block" }} transition={"ease-in-out .2s"} color={pathname ==="/site-destinations"? "#fc8200" : "blackAlpha.800"} fontWeight={"500"} cursor={"pointer"} mr={{ base: "5px", md: "10px", lg: "12px" }} _hover={{ color: "#fc8200" }}>Destinations</Text></Link>
        <Link to={"/site-tours"}><Text display={{ base: "none", md: "block" }} transition={"ease-in-out .2s"} color={pathname ==="/site-tours"? "#fc8200" : "blackAlpha.800"} fontWeight={"500"} cursor={"pointer"} mr={{ base: "5px", md: "10px", lg: "12px" }} _hover={{ color: "#fc8200" }}>Tour Packages</Text></Link>
        

        <Link to={"/site-booking"}>
        <Button display={{ base: "none", sm: "flex" }} size={{ base: "sm", md: "md" }} colorScheme={'orange'} rounded={"full"} fontSize={{ base: "12px", md: "15px" }}>Booking Now</Button>
        </Link>
        <Button onClick={() => activeMenu ? SetActiveMenu(false) : SetActiveMenu(true)} display={{ base: "flex", md: "none" }} variant={"outline"} size={"sm"} mx={"5px"} h={"35px"} w={"35px"} rounded={"full"} color={"blackAlpha.700"}>
            <Icon as={activeMenu? GrClose : GrMenu}></Icon>
          </Button>
        <Link to={"/isAdmin"}>
          <Button size={"sm"} mx={"5px"} h={"35px"} w={"35px"} rounded={"full"} color={"blackAlpha.700"}>
            <Icon as={RiAdminLine}></Icon>
          </Button>
        </Link>

        <Flex display={{ base: activeMenu ? "flex" : "none", md: "none" }} justifyContent={"center"} p={"5px"} alignItems={"center"} flexDir={"column"} gap={"2px"} position={"absolute"} w={"full"} rounded={"sm"} shadow={"md"} bg={"white"} top={"55px"} left={0}>
          <Box w={"full"} onClick={() => SetActiveMenu(false)}><Link to={"/"}><Text transition={"ease-in-out .2s"} fontWeight={"500"} cursor={"pointer"} _hover={{ color: "#f29407", bg: "gray.100" }} w={"full"} rounded={"sm"} py={"5px"} textAlign={"center"}>Home</Text></Link></Box>
          <Box w={"full"} onClick={() => SetActiveMenu(false)}><Link to={"site-destinations"}><Text transition={"ease-in-out .2s"} fontWeight={"500"} cursor={"pointer"} _hover={{ color: "#f29407", bg: "gray.100" }} w={"full"} rounded={"sm"} py={"5px"} textAlign={"center"}>Destinations</Text></Link></Box>
          <Box w={"full"} onClick={() => SetActiveMenu(false)}><Link to={"/site-tours"}><Text transition={"ease-in-out .2s"} fontWeight={"500"} cursor={"pointer"} _hover={{ color: "#f29407", bg: "gray.100" }} w={"full"} rounded={"sm"} py={"5px"} textAlign={"center"}>Tour Packages</Text></Link></Box>
          <Box display={{base : "block", sm : "none"}} w={"full"} onClick={() => SetActiveMenu(false)}><Link to={"/site-booking"}><Text transition={"ease-in-out .2s"} fontWeight={"500"} cursor={"pointer"} _hover={{ color: "#f29407", bg: "gray.100" }} w={"full"} rounded={"sm"} py={"5px"} textAlign={"center"}>Booking</Text></Link></Box>
        </Flex>
      </Flex>

    </Flex>
  );
}

export default SiteHeader;

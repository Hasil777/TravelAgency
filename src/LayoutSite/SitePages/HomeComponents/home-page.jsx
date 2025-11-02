import React from 'react'
import { Link } from 'react-router-dom'
import { BiSearchAlt } from "react-icons/bi"
import homeBg from "../../images/HomeBg.png"
import homeBg2 from "../../images/banner-img-2.png"
import { Box, Button, Flex, Heading, Icon, Image, Text } from '@chakra-ui/react'

const HomePage = () => {
    return (
        <Flex flexDir={{ base: "column", md: "row" }} justifyContent={"space-between"} alignItems={"center"} py={{ base: "50px", md: "20px" }} bgImage={{ base: "none", md: homeBg2 }} bgSize={"contain"} bgRepeat={"no-repeat"}>
            <Box flex={1}>
                <Flex gap={"20px"} flexDir={"column"} textAlign={{ base: "center", md: "start" }}>
                    <Heading fontSize={{ base: "45px", lg: "60px" }}>Where do You Want to Go?</Heading>
                    <Text fontSize={{ base: "20px", lg: "22px" }}>
                        Discover your next great adventure anywhere in the world.
                    </Text>
                    <Box mt={{ base: "20px", md: "40px", xl: "60px" }}>
                        <Link to={"/site-tours"}>
                            <Button size={{ base: "md", lg: "lg" }} gap={"10px"} colorScheme={"orange"} variant={"solid"} rounded={"full"} fontSize={{ base: "15px", md: "17px", lg: "20px" }}>
                                <Icon as={BiSearchAlt} />
                                <Text>Find Now</Text>
                            </Button>
                        </Link>
                    </Box>
                </Flex>
            </Box>
            <Box flex={1}>
                <Image maxW={"full"} src={homeBg}/>
            </Box>
        </Flex>
    )
}

export default HomePage
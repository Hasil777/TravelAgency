import { Box, Button, Card, CardBody, Flex, Grid, GridItem, HStack, Heading, Icon, Image, Spinner, Text } from '@chakra-ui/react'
import React, { useContext, useEffect, useState } from 'react'
import { MainContext } from '../../../store/store';
import { fetchDestinationData } from '../../../config/constants';
import { BiSearchAlt } from 'react-icons/bi';
import { Link } from 'react-router-dom';
import { destDetailId } from '../../../store/actions';


const HomeDestinations = () => {
    const { state, dispatch } = useContext(MainContext)
    const apiUrlDestination = "https://hasil888.pythonanywhere.com/destinations/";

    useEffect(() => {
        fetchDestinationData(dispatch, apiUrlDestination);
    }, []);
    return (
        <Box py={{ base: "20px", md: "40px" }}>
            {state.destination.length > 0 ? (
                <Grid
                    gridTemplateColumns={{ base: "1fr", sm: "1fr 1fr", md: "1fr 1fr", lg: "1fr 1fr 1fr" }}
                    gap={"20px"}>
                    <GridItem>
                        <Text fontSize={{ base: "16px",  md: "xl" }} fontWeight={"semibold"}>CHOOSE YOUR PLACE</Text>
                        <Text fontSize={{ base: "35px", sm : "40px", md: "45px" }} fontWeight={"bold"}>Popular Destinations</Text>
                        <Text fontSize={{ base: "15px",  md: "17px" }} fontWeight={"normal"}>Start your journeys through our site and explore incredible destinations from around the world. We manage to add new places daily, offering you the best travel experiences."</Text>

                    </GridItem>
                    {state.destination.slice(0, 4).map((item, index) => (
                        <GridItem key={item.id}>
                            <Flex justifyContent={"center"} alignItems={"center"}>
                                <Card shadow={"md"} rounded={"sm"}>
                                    <CardBody p={"10px"}>
                                        <Box position={"relative"} h={"250px"} minH={"250px"} minW={"180px"} maxH={"300px"} maxW={"300px"} overflow={"hidden"}>
                                            <Image src={`https://hasil888.pythonanywhere.com/${item.image}`} height={"full"} _hover={{ height: "105%" }} transition={"ease-in-out"} transitionDuration={".3s"} rounded={"sm"} objectFit={"cover"} />
                                            <Link to={"/site-destination-details"}>
                                            <Flex
                                                onClick={() => dispatch(destDetailId(item.id))}
                                                transition={"ease-in-out"} transitionDuration={".3s"}
                                                justifyContent="start"
                                                alignItems="end"
                                                position="absolute"
                                                p={"10px 15px"}
                                                cursor={"pointer"}
                                                color="white"
                                                _hover={{ color: "orange" }}
                                                left={0}
                                                right={0}
                                                bottom={0}
                                                background="linear-gradient(180deg, rgba(0,0,0,0.0844712885154062) 0%, rgba(0,0,0,1) 100%)">
                                                <Text fontSize="xl" fontWeight={"bold"}>
                                                    {item.name}
                                                </Text>
                                            </Flex>
                                            </Link>
                                        </Box>
                                    </CardBody>
                                </Card>
                            </Flex>
                        </GridItem>
                    ))}
                    <GridItem display={"flex"} justifyContent={"center"} alignItems={"center"} minH={"250px"} minW={"200px"} maxH={"300px"} maxW={"300px"}>
                        <Box display={"flex"} justifyContent={"center"} shadow={"md"} p={"30px 40px"} rounded={"sm"} alignItems={"center"} flexDir={"column"} gap={"20px"}>
                            <Text fontWeight={"semibold"}>Find All Destinations</Text>
                            <Link to={"/site-destinations"}>
                                <Button size={{ base: "md", lg: "md" }} gap={"10px"} colorScheme={"orange"} variant={"solid"} rounded={"full"} fontSize={{ base: "15px", md: "17px", lg: "20px" }}>
                                    <Icon as={BiSearchAlt} />
                                    <Text>Find Now</Text>
                                </Button>
                            </Link>
                        </Box>
                    </GridItem>
                </Grid>
            ) : (
                <Box display={"flex"} w={"full"} h={"500px"} justifyContent={"center"} alignItems={"center"} gap={"20px"}>
                    
                    <Spinner
                        thickness='4px'
                        speed='0.65s'
                        emptyColor='gray.200'
                        color='orange'
                        size='lg'
                    />

                </Box>
            )}
        </Box>
    )
}

export default HomeDestinations
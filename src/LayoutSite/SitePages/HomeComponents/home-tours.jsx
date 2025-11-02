import { AiOutlineArrowRight } from "react-icons/ai";
import { Box, Button, Card, CardBody, Divider, Flex, Grid, GridItem, Icon, Image, Text } from '@chakra-ui/react'
import React, { useContext, useEffect } from 'react'
import { MainContext } from '../../../store/store';
import { fetchToursData } from '../../../config/constants';
import { Link } from "react-router-dom";
import { tourDetailId } from "../../../store/actions";

const HomeTours = () => {
    const { state, dispatch } = useContext(MainContext)
    const apiUrlTours = "https://hasil888.pythonanywhere.com/turs/";
    useEffect(() => {
        fetchToursData(dispatch, apiUrlTours);
    }, []);
    return (
        <Box my={{ base: "30px", md: "40px" }}>
            <Divider />
            <Text textAlign={"center"} fontSize={"30px"} py={"20px"} fontWeight={"semibold"}>Our Most Popular Adventures</Text>
            <Grid gridTemplateColumns={{ base: "1fr", sm: "1fr 1fr", md: "1fr 1fr, 1fr", lg: "1fr 1fr 1fr 1fr" }}
                gap={"20px"}>
                {state.tours.slice(0, 4).map(item => (
                    <GridItem key={item.id}>
                        <Card shadow={"lg"} overflow={"hidden"}>
                            <CardBody p={"0px"}>
                                <Flex justifyContent={"center"} alignItems={"center"} gap={"10px"} flexDir={"column"} minH={"350px"} maxH={"350px"}>
                                    <Image src={`https://hasil888.pythonanywhere.com/${item.images_2}`} minH={"350px"} _hover={{ minH: "370px" }} transition={"ease-in-out"} transitionDuration={".3s"} rounded={"sm"} objectFit={"cover"} />
                                    <Box position={"absolute"} left={"0"} bottom={"0"} right={"0"} bg={"linear-gradient(180deg, rgba(0,0,0,0.0544712885154062) 0%, rgba(0,0,0,0.4811099439775911) 0%)"}>
                                        <Flex minH={"full"} minW={"full"} p={"10px"} justifyContent={"space-between"} alignItems={"center"}>
                                            <Link to={"/site-tour-details"}>
                                                <Text onClick={() => dispatch(tourDetailId(item.id))} color={"white"} cursor={"pointer"} _hover={{ color: "orange" }} fontSize={"20px"} fontWeight={"bold"} >{item.name}</Text>
                                            </Link>
                                            <Text color={"white"} fontWeight={"semibold"} zIndex={2}>{item.price}$</Text>
                                            <Box position={"absolute"} top={"0"} right={"0"} w={"90px"} zIndex={1} h={"100px"} bg={"orange.500"}></Box>
                                        </Flex>
                                    </Box>
                                </Flex>
                            </CardBody>
                        </Card>
                    </GridItem>

                ))}
            </Grid>
            <Flex w={"full"} my={"20px"} fontSize={"18px"} justifyContent={"center"} alignItems={"center"}>
                <Link to={"/site-tours"}>
                    <Button variant={"link"} color={"orange.500"} gap={"10px"} fontSize={"xl"} justifyContent={"center"} alignItems={"center"}>
                        <Text>All tours</Text>
                        <Icon as={AiOutlineArrowRight} />
                    </Button>
                </Link>
            </Flex>
        </Box>
    )
}

export default HomeTours
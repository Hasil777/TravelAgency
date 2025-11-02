import React, { useContext, useEffect } from 'react'
import { MainContext } from '../../../store/store';
import { fetchToursData } from '../../../config/constants';
import { Box, Button, Card, CardBody, Divider, Flex, Grid, GridItem, HStack, Image, Spinner, Stack, Text } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { tourDetailId } from '../../../store/actions';

const AllTours = () => {
    const { state, dispatch } = useContext(MainContext)
    const apiUrlTours = "https://hasil888.pythonanywhere.com/turs/";

    useEffect(() => {
        fetchToursData(dispatch, apiUrlTours);
    }, []);

    const CardBg = "white"
    const CardBorder = "orange"
    const nameColor = "orange.500"
    return (
        <Box my={"20px"}>
            <Text fontSize={"30px"} fontWeight={"semibold"}>All Tours</Text>
            <Divider my={"10px"} />
            {state.fetchingTours && state.tours.length === 0 ?
                <Box display={"flex"} w={"full"} h={"500px"} justifyContent={"center"} alignItems={"center"} gap={"20px"}>

                    <Spinner
                        thickness='4px'
                        speed='0.65s'
                        emptyColor='gray.200'
                        color='orange'
                        size='lg'
                    />

                </Box>
                :


                <Grid
                    gridTemplateColumns={{ base: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr", lg: "1fr 1fr 1fr 1fr" }}
                    gap={"10px"}
                >
                    {state.tours.map(item => (
                        <GridItem key={item.id}>
                            <Card rounded={"sm"} border={"1px"} h={"full"} borderColor={CardBorder} bg={CardBg} shadow={"md"}>
                                <CardBody p={"10px"} display={"flex"} justifyContent={"space-between"} flexDirection={"column"}>
                                    <Box>
                                        <Box position={"relative"}>
                                            <Image src={`https://hasil888.pythonanywhere.com/${item.images_2}`} rounded={"sm"} w={"full"} minH={"200px"} maxH={"200px"} bg={"white"} objectFit={"cover"} />
                                            <Box position={"absolute"} left={"0"} bottom={"0"} right={"0"} bg={"linear-gradient(180deg, rgba(0,0,0,0.0544712885154062) 0%, rgba(0,0,0,0.4811099439775911) 0%)"}>
                                                <Flex minH={"full"} minW={"full"} px={"10px"} justifyContent={"space-between"} alignItems={"center"}>
                                                    <Text color={"white"} fontSize={"20px"} fontWeight={"bold"} >{item.name}</Text>
                                                </Flex>
                                            </Box>
                                        </Box>
                                        <HStack py={"5px"} border={"1px"} my={"5px"} borderColor={"gray.300"} rounded={"sm"} p={"5px"}>
                                            <Text fontWeight={"700"} color={nameColor}>{Number(item.price)?.toLocaleString()} $</Text>
                                            <Text color={"gray.600"} fontWeight={"semibold"} fontSize={"13px"}>/ Per person</Text>
                                        </HStack>
                                        <Box border={"1px"} borderColor={"gray.300"} rounded={"sm"} shadow={"sm"} px={"5px"} maxH={"120px"} minH={"120px"} overflowY={"auto"}>
                                            <Text fontWeight={"600"} color={"gray.600"} fontSize={"13px"} py={"7px"}>{item.description}</Text>
                                        </Box>
                                    </Box>

                                    <Box display={"flex"} justifyContent={"end"} mt={"10px"}>
                                        <Link to={"/site-tour-details"}>
                                            <Button onClick={() => dispatch(tourDetailId(item.id))} size={"sm"} variant={"outline"} colorScheme='orange'>
                                                See detail
                                            </Button>
                                        </Link>
                                    </Box>
                                </CardBody>
                            </Card>
                        </GridItem>
                    ))}

                </Grid>}
        </Box>

    )
}

export default AllTours
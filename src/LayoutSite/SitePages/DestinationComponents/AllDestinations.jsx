import React, { useContext, useEffect } from 'react'
import { MainContext } from '../../../store/store';
import { fetchDestinationData } from '../../../config/constants';
import { Box, Button, Card, CardBody, Divider, Flex, Grid, GridItem, Image, Spinner, Text } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import DestinationDetails from '../DestinationDetails/DestinationDetails';
import { destDetailId } from '../../../store/actions';

const AllDestinations = () => {

    const { state, dispatch } = useContext(MainContext)
    const apiUrlDestination = "https://hasil888.pythonanywhere.com/destinations/";

    useEffect(() => {
        fetchDestinationData(dispatch, apiUrlDestination);
    }, []);

    return (
        <Box py={"20px"}>
            <Box mb={"30px"} textAlign={"start"}>
                <Text fontSize={"30px"} fontWeight={"semibold"}>All Destinations</Text>
                <Divider mt={"10px"}/>
            </Box>
            {state.destination.length > 0 ? (
                <Flex justifyContent={"center"} alignItems={"center"} gap={"20px"} flexDir={"column"}>
                    {state.destination.map((item, index) => (
                        <Box key={item.id} minW={"full"}>
                            <Flex gap={{base : "10px", md : "20px"}} justifyContent={"space-between"} flexDir={{base : "column", md : index % 2 === 0 ? "row" : "row-reverse"}}>
                                <Box flex={1}>
                                    <Image src={`https://hasil888.pythonanywhere.com/${item.image}`} roundedRight={{base : "none", md : "full"}}  border={"1px"} p={"5px"} borderColor={"orange.300"} w={"full"} maxH={"250px"} minH={"250px"} objectFit={"cover"} />
                                </Box>
                                <Box flex={1.5}  display={"flex"} gap={"20px"} justifyContent={"space-between"} flexDir={"column"}>
                                    <Box display={"flex"} gap={"20px"} flexDir={"column"}>
                                        <Text fontSize={{base : "25px", md : "30px"}} fontWeight={"bold"}>{item?.name}</Text>
                                        <Text fontSize={{base :"15px", md : "18px"}} minW={"70%"}>{item?.description}.</Text>
                                    </Box>
                                    <Box display={"flex"} justifyContent={{base : "end", md : index % 2 === 0 ? "end" : "start"}}>
                                        <Link to={"/site-destination-details"}>
                                            <Button onClick={() => dispatch(destDetailId(item.id))} variant={"outline"} colorScheme='orange' roundedRight={"full"}>View tours</Button>
                                        </Link>
                                    </Box>
                                </Box>
                            </Flex>
                            <Divider mt={"20px"} />
                        </Box>
                    ))}
                </Flex>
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

export default AllDestinations
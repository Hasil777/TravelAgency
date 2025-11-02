import { Box, Divider, Flex, Image, Spinner, Text } from '@chakra-ui/react'
import React, { useContext, useEffect, useState } from 'react'
import Container from '../../../components/container'
import { MainContext } from '../../../store/store'
import { fetchToursData } from '../../../config/constants'
import { tourDetailId } from '../../../store/actions'
import BookingComponent from '../BookingComponent/BookingComponent'

const TourDetails = () => {
    const { state, dispatch } = useContext(MainContext)


    const [toursDetail, setToursDetail] = useState()


    const apiUrlTours = "https://hasil888.pythonanywhere.com/turs/";

    useEffect(() => {
        fetchToursData(dispatch, apiUrlTours);
    }, []);

    useEffect(() => {
        if (state.tourDetailId) {
            window.localStorage.setItem("tourId", state.tourDetailId)
        } else {
            dispatch(tourDetailId(Number(localStorage.getItem("tourId"))))
        }
        const tourD = state.tours.find(item => item.id === state.tourDetailId)

        setToursDetail(tourD)

    }, [state.tours.length > 0])

    return (
        <Box my={"20px"}>
            <Container>
                <Text fontSize={"30px"} fontWeight={"semibold"}>Tour details</Text>
                <Divider my={"10px"} />
                {toursDetail ? <Flex justifyContent={"center"} gap={"10px"} flexDir={{ base: "column", md: "row" }}>
                    <Box flex={{ base: "1", md: "1.5", lg: "2" }}>
                        <Flex gap={"10px"} flexDir={"column"} minH={"full"} border={"1px"} borderColor={"orange"} p={"10px"} rounded={"sm"}>
                            <Box>
                                <Image src={`https://hasil888.pythonanywhere.com/${toursDetail?.images_2}`} minW={"full"} maxH={"250px"} minH={"200px"} objectFit={"cover"} />
                            </Box>
                            <Box>
                                <Flex justifyContent={"space-between"} alignItems={"center"} gap={"10px"}>
                                    <Text fontSize={"25px"} fontWeight={"bold"}>{toursDetail?.name}</Text>
                                    <Text fontSize={"20px"} color={"white"} bg={"orange.500"} rounded={"sm"} p={"5px"} fontWeight={"bold"}>{toursDetail?.price} $</Text>
                                </Flex>
                                <Box maxH={"250px"} overflow={"auto"} mt={"20px"}>
                                    <Text fontSize={"16px"}>{toursDetail?.description}</Text>
                                </Box>
                            </Box>
                        </Flex>
                    </Box>
                    <Box flex={"1"} border={"1px"} rounded={"sm"} p={"10px"} borderColor={"orange"}>
                        <BookingComponent />
                    </Box>
                </Flex> :
                    <Box display={"flex"} w={"full"} h={"600px"} justifyContent={"center"} alignItems={"center"} gap={"20px"}>

                        <Spinner
                            thickness='4px'
                            speed='0.65s'
                            emptyColor='gray.200'
                            color='orange'
                            size='lg'
                        />

                    </Box>}
            </Container>
        </Box>
    )
}

export default TourDetails
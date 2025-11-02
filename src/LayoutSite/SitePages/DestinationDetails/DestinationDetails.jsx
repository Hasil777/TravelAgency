import React, { useContext, useEffect, useState } from 'react'
import { MainContext } from '../../../store/store'
import { Box, Button, Card, CardBody, Flex, Grid, GridItem, HStack, Heading, Image, Spinner, Text } from '@chakra-ui/react'
import Container from '../../../components/container'
import { destDetailId, tourDetailId } from '../../../store/actions'
import { fetchDestinationData, fetchToursData } from '../../../config/constants'
import { Link } from 'react-router-dom'


const DestinationDetails = () => {

  const { state, dispatch } = useContext(MainContext)

  const [destDetail, setDestDetail] = useState()
  const [toursDetail, setToursDetail] = useState()

  const apiUrlDestination = "https://hasil888.pythonanywhere.com/destinations/";
  const apiUrlTours = "https://hasil888.pythonanywhere.com/turs/";

  useEffect(() => {
    fetchDestinationData(dispatch, apiUrlDestination);
    fetchToursData(dispatch, apiUrlTours);
  }, []);

  useEffect(() => {
    if (state.destDetailId) {
      window.localStorage.setItem("destId", state.destDetailId)
    } else {
      dispatch(destDetailId(Number(localStorage.getItem("destId"))))
    }
    const destD = state.destination.find(item => item.id === state.destDetailId)
    const tourD = state.tours.filter(item => item.destinations[0] === state.destDetailId)
    setDestDetail(destD)
    setToursDetail(tourD)

  }, [state.destination.length > 0 && state.tours.length > 0])

  const CardBg = "white"
  const CardBorder = "orange"
  const nameColor = "orange.500"
  return (
    <Box my={"20px"} minH={"600px"}>
      {destDetail && toursDetail ?
        <Container>
          <Box position={"relative"} overflow={"hidden"}>
            <Image src={`https://hasil888.pythonanywhere.com/${destDetail?.image}`} rounded={"sm"} border={"1px"} maxH={{ base: "100px", md: "120px" }} borderColor={"orange.400"} p={"5px"} w={"full"} objectFit={"cover"} />
            <Flex
              justifyContent="center"
              alignItems="center"
              rounded={"sm"}
              position="absolute"
              m={"5px"}
              p={"10px 15px"}
              cursor={"pointer"}
              color="white"
              left={0}
              right={0}
              top={0}
              bottom={0}
              background="linear-gradient(180deg, rgba(0,0,0,0.0344712885154062) 0%, rgba(0,0,0,0.2811099439775911) 0%)">
              <Text fontSize={{ base: "2xl", md: "4xl" }} fontWeight={"bold"} textShadow={"3px 3px 2px rgba(0,0,0,0.6)"}>
                {destDetail?.name}
              </Text>
            </Flex>
          </Box>

          <Grid
            gridTemplateColumns={{ base: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr", lg: "1fr 1fr 1fr 1fr" }}
            gap={"10px"}
            mt={"20px"}
          >
            {toursDetail?.map(item => (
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
                        <Text fontWeight={"600"} color={"slategray"} fontSize={"13px"} py={"7px"}>{item.description}</Text>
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

          </Grid>
        </Container>

        :

        <Box display={"flex"} w={"full"} h={"600px"} justifyContent={"center"} alignItems={"center"} gap={"20px"}>

          <Spinner
            thickness='4px'
            speed='0.65s'
            emptyColor='gray.200'
            color='orange'
            size='lg'
          />

        </Box>}
    </Box>
  )
}

export default DestinationDetails
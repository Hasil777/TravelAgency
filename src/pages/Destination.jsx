import React, { useContext, useEffect, useState } from 'react'
import { MainContext } from '../store/store';
import { Box, Button, Card, CardBody, Divider, Flex, Grid, GridItem, Icon, Image, Spinner, Text, useColorModeValue, useDisclosure } from '@chakra-ui/react';
import { BiSolidEditAlt } from "react-icons/bi"
import { PiPlusCircleThin } from "react-icons/pi"
import { MdDelete } from "react-icons/md"
import { Link } from 'react-router-dom';
import { fetchDestinationData } from '../config/constants';
import ModalAlertDestination from '../ModalAlerts/ModalAlert';
import ModalAlertDelete from '../ModalAlerts/ModalAlertDelete';



const Destination = () => {

  const CardBg = useColorModeValue("white", "gray.900")
  const CardBorder = useColorModeValue("blackAlpha.300", "gray.700")

  const { state, dispatch } = useContext(MainContext)
  const apiUrlDestination = "https://hasil888.pythonanywhere.com/destinations/";

  const nameColor = useColorModeValue("blue.600", "white")

  const [editDes, setEditDes] = useState();
  const [modalType, setModalType] = useState(null);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);

  const handleOpenModal = (type, id) => {
    setModalType(type);
    setEditDes(id);

    if (type === "delete") {
      setDeleteModalOpen(true);
    } else if (type === "edit") {
      setEditModalOpen(true);
    }
  };

  const handleCloseModals = () => {
    setDeleteModalOpen(false);
    setEditModalOpen(false);
    fetchDestinationData(dispatch, apiUrlDestination);
  };
  

  useEffect(() => {
    fetchDestinationData(dispatch, apiUrlDestination);
  }, []);

  return (
    state.fetchingDestination && state.destination.length === 0 ?
      <Box display={"flex"} w={"full"} h={"500px"} justifyContent={"center"} alignItems={"center"} gap={"20px"}>
        <Text fontSize={"20px"}>Loading</Text>
        <Spinner
          thickness='4px'
          speed='0.65s'
          emptyColor='gray.200'
          color='blue.500'
          size='md'
        />

      </Box>
      :
      <Grid
        gridTemplateColumns={{ base: "1fr", sm: "1fr 1fr", md: "1fr 1fr", lg: "1fr 1fr 1fr", xl: "1fr 1fr 1fr 1fr" }}
        gap={"10px"}
      >
        {state.destination.map(item => (
          <GridItem key={item.id}>
            <Card rounded={"sm"} border={"1px"} h={"full"} borderColor={CardBorder} bg={CardBg} shadow={"md"}>
              <CardBody p={"10px"} display={"flex"} justifyContent={"space-between"} flexDirection={"column"}>
                <Box>
                  <Image src={`https://hasil888.pythonanywhere.com/${item.image}`} rounded={"sm"} w={"full"} minH={"250px"} maxH={"250px"} bg={"white"} objectFit={"cover"} />
                  <Text fontWeight={"600"} color={nameColor} fontSize={"17px"} py={"7px"}>{item.name}</Text>
                  <Box border={"1px"} borderColor={CardBorder} rounded={"sm"} shadow={"sm"} px={"5px"} maxH={"120px"} minH={"120px"} overflowY={"auto"}>
                    <Text fontWeight={"600"} color={"slategray"} fontSize={"13px"} py={"7px"}>{item.description}</Text>
                  </Box>
                </Box>

                <Box>
                  <Divider h={"1px"} my={"10px"} border={"none"} bg={CardBorder} />
                  <Flex justifyContent={"center"} alignItems={"center"} gap={"5px"}>
                    <Button flex={"1"} onClick={() => handleOpenModal("delete", item.id)} variant={"solid"} size={"sm"} rounded={"sm"} fontSize={"15px"} colorScheme='red'>
                      <Icon fontSize={"17px"} as={MdDelete} />
                      <Text>Delete</Text>
                    </Button>
                    <Button flex={"1"} onClick={() => handleOpenModal("edit", item.id)} variant={"solid"} size={"sm"} rounded={"sm"} fontSize={"15px"} colorScheme='blue'>
                      <Icon fontSize={"17px"} as={BiSolidEditAlt} />
                      <Text>Update</Text>
                    </Button>
                  </Flex>
                </Box>
              </CardBody>
            </Card>
          </GridItem>
        ))}
        <GridItem >
          <Card rounded={"sm"} border={"1px"} borderColor={CardBorder} bg={CardBg} shadow={"md"} h={"full"} minH={"350px"}>
            <CardBody p={"7px"} rounded={"sm"}>
              <Flex justifyContent={"center"} flexDirection={"column"} gap={"10px"} alignItems={"center"} height={"full"} w={"full"}>
                <Link to={"/isAdmin/create-destination"}>
                  <Button h={"100px"} w={"100px"} rounded={"full"}>
                    <Icon fontSize={"50px"} fontWeight={"200"} as={PiPlusCircleThin} />
                  </Button>
                </Link>
                <Text>Create new destination</Text>
              </Flex>
            </CardBody>
          </Card>
        </GridItem>
        <ModalAlertDestination
          id={editDes}
          isOpen={isEditModalOpen}
          onClose={handleCloseModals}
          modalType={modalType}
        />
        <ModalAlertDelete
          id={editDes}
          isOpen={isDeleteModalOpen}
          onClose={handleCloseModals}
          modalType={modalType}
        />
      </Grid>
  )
}

export default Destination
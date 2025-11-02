import React, { useState, useEffect, useContext } from 'react';
import {
    Box,
    Button,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalCloseButton,
    ModalBody,
    FormControl,
    FormLabel,
    Input,
    Text,
    Textarea,
    Heading,
    Spinner,
    Flex,
    useToast,
} from '@chakra-ui/react';
import axios from 'axios';
import { MainContext } from '../store/store';
import { fetchDestinationData } from '../config/constants';

function ModalAlertDestination({ id, onOpen, isOpen, onClose }) {
    const { state, dispatch } = useContext(MainContext)
    const apiUrlDestination = "https://hasil888.pythonanywhere.com/destinations/";
    const toast = useToast();
    const [destinationData, setDestinationData] = useState({
        name: '',
        description: '',
        image: '', // Faylni saqlash uchun null qilinadi
    });
    const [isLoading, setIsLoading] = useState(false);
    const [isNewLoading, setIsNewLoading] = useState(false)
    const [error, setError] = useState(null);
    useEffect(() => {
        // API orqali tanlangan id ga oid malumotlarni yuklash uchun qo'shing
        const fetchData = async () => {
            onOpen
            try {
                setIsNewLoading(true)
                const response = await axios.get(
                    `https://hasil888.pythonanywhere.com/destinations/create/${id ? id : state.destination[0].id}/`
                );
                const data = response.data;
                setDestinationData(data); // API dan olingan malumotlarni joylashtiring
                setIsNewLoading(false)
            } catch (error) {
                console.error('Malumotlarni yuklashda xato:', error);
                setIsNewLoading(false)
            }

        };
        fetchData();
    }, [id]);



    const handleInputChange = (e) => {
        const { name, value, files } = e.target;

        // Fayl yuklandi bo'lsa, files[0] orqali fayl o'zgarishini o'rnating
        if (name === 'image' && files.length > 0) {
            setDestinationData({
                ...destinationData,
                [name]: files[0],
            });
        } else {
            setDestinationData({
                ...destinationData,
                [name]: value,
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            // API ga o'zgartirishlar yuboriladi (PUT so'rovi)
            const formData = new FormData();
            for (const key in destinationData) {
                formData.append(key, destinationData[key]);
            }
            await axios.put(
                `https://hasil888.pythonanywhere.com/destinations/create/${id}/`,
                formData
            );
            setIsLoading(false);
            onClose() // Modalni yopish
            fetchDestinationData(dispatch, apiUrlDestination);
            toast({
                title: 'Data has been changed',
                status: 'success',
                duration: 3000,
                isClosable: true,
                position: "top-right"
              }) 
        } catch (error) {
            setError('An error occurred. Please try again.');
            setIsLoading(false);
        }
    };



    return (
        <Box>

            <Modal isOpen={isOpen} onClose={onClose} size="lg">
                <ModalOverlay />
                <ModalContent rounded={"sm"}>
                    <ModalHeader>Update destination</ModalHeader>
                    <ModalCloseButton />
                    {isNewLoading ?
                        (<Box display={"flex"} w={"full"} h={"300px"} justifyContent={"center"} alignItems={"center"} gap={"20px"}>
                            <Text fontSize={"20px"}>Loading</Text>
                            <Spinner
                                thickness='4px'
                                speed='0.65s'
                                emptyColor='gray.200'
                                color='blue.500'
                                size='md'
                            />

                        </Box>) : (
                            <ModalBody>
                                <form onSubmit={handleSubmit}>
                                    <FormControl>
                                        <FormLabel htmlFor="name">Name</FormLabel>
                                        <Input
                                            rounded={"sm"}
                                            placeholder='Enter the name'
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={destinationData.name}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </FormControl>

                                    <FormControl mt={"5px"}>
                                        <FormLabel htmlFor="description">Description</FormLabel>
                                        <Textarea
                                            rounded={"sm"}
                                            minH={"150px"}
                                            placeholder='Enter the description'
                                            type="text"
                                            id="description"
                                            name="description"
                                            value={destinationData.description}
                                            required
                                            onChange={handleInputChange}
                                        />
                                    </FormControl>

                                    <FormControl mt={"5px"}>
                                        <FormLabel htmlFor="image">Image</FormLabel>
                                        <Input
                                            border={"none"}
                                            size={"sm"}
                                            px={"0"}
                                            type="file"
                                            id="image"
                                            name="image"
                                            accept="image/*"
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </FormControl>

                                    {error && (
                                        <Text color="red.500" textAlign="center">
                                            {error}
                                        </Text>
                                    )}

                                    <Flex w={"full"} my={"15px"} justifyContent={"end"}>
                                        <Button
                                            size={"sm"}
                                            rounded={"sm"}
                                            px={"30px"}
                                            type="submit"
                                            colorScheme="blue"
                                            isLoading={isLoading}
                                            loadingText="Save..."
                                        >
                                            Save
                                        </Button>
                                    </Flex>
                                </form>
                            </ModalBody>
                        )}
                </ModalContent>
            </Modal>
        </Box>
    );
}

export default ModalAlertDestination;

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
    Select,
    useDisclosure,
    useToast,
    Spinner,
    Flex,
    Textarea,
} from '@chakra-ui/react';
import axios from 'axios';
import { MainContext } from '../store/store';
import { fetchDestinationData } from '../config/constants';

function ModalAlertToursUpdate({ id, onOpen, isOpen, onClose }) {

    const { state, dispatch } = useContext(MainContext);
    const apiUrlDestination = "https://hasil888.pythonanywhere.com/destinations/";
    const [tourData, setTourData] = useState({
        name: '',
        slug: '',
        description: '',
        price: '',
        images_2: null,
        destinations: [],
    });
    const [isLoading, setIsLoading] = useState(false);
    const [isNewLoading, setIsNewLoading] = useState(false)
    const [error, setError] = useState(null);
    const toast = useToast();

    useEffect(() => {
        // API orqali tanlangan id ga oid malumotlarni yuklash uchun qo'shing
        const fetchData = async () => {
            
            onOpen
            try {
                setIsNewLoading(true)
                const response = await axios.get(
                    `https://hasil888.pythonanywhere.com/turs/create/${id ? id : state.destination[0].id}/`
                );
                const data = response.data;
                setTourData(data); // API dan olingan malumotlarni joylashtiring
                setIsNewLoading(false)
            } catch (error) {
                console.error('Malumotlarni yuklashda xato:', error);
                setIsNewLoading(false)
            }
        };
        fetchDestinationData(dispatch, apiUrlDestination);
        fetchData();
    }, [id]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        if (name === 'name') {
            // `name` inputi o'zgartirilganda, `slug`ni avtomatiklashtiramiz
            const slugValue = value
                .toLowerCase()
                .replace(/\s+/g, '-') // Bo'sh joylarni chiziqcha bilan almashtiramiz
                .replace(/[^a-z0-9-]/g, '') // Faqat alifbo harflari, raqamlar va chiziqchalarni qabul qilamiz
                .slice(0, 50); // Uzunligi chegaralab qo'yamiz
            setTourData({
                ...tourData,
                name: value, // `name`ni kichik hariflarda saqlaymiz
                slug: slugValue, // `slug`ni avtomatiklashtiramiz
            });
        } else {
            setTourData({
                ...tourData,
                [name]: value,
            });
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setTourData({
            ...tourData,
            images_2: file,
        });
    };

    const handleDestinationChange = (e) => {
        const selectedOptions = Array.from(
            e.target.selectedOptions,
            (option) => option.value
        );
        setTourData({
            ...tourData,
            destinations: selectedOptions,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            // API ga o'zgartirishlar yuboriladi (PUT so'rovi)
            const formData = new FormData();
            for (const key in tourData) {
                formData.append(key, tourData[key]);
            }
            await axios.put(
                `https://hasil888.pythonanywhere.com/turs/create/${id}/`,
                formData
            );
            setIsLoading(false);
            onClose(); // Modalni yopish
            toast({
                title: 'Data has been changed',
                status: 'success',
                duration: 3000,
                isClosable: true,
                position: "top-right"
            });
        } catch (error) {
            setError('An error occurred. Please try again.');
            setIsLoading(false);
        }
    };

    return (
        <Box>
            <Modal isOpen={isOpen} onClose={onClose}>
                <ModalOverlay />
                <ModalContent rounded={"sm"}>
                    <ModalHeader>Update tour</ModalHeader>
                    <ModalCloseButton />
                    {isNewLoading ?
                        (<Box display={"flex"} w={"full"} h={"350px"} justifyContent={"center"} alignItems={"center"} gap={"20px"}>
                            <Text fontSize={"20px"}>Loading</Text>
                            <Spinner
                                thickness='4px'
                                speed='0.65s'
                                emptyColor='gray.200'
                                color='blue.500'
                                size='md'
                            />

                        </Box>) : (<ModalBody>
                            <form onSubmit={handleSubmit}>
                                <FormControl>
                                    <FormLabel htmlFor="name">Name</FormLabel>
                                    <Input
                                        rounded={"sm"}
                                        placeholder='Enter thee name'
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={tourData.name}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </FormControl>

                                <FormControl display={"none"}>
                                    <FormLabel htmlFor="slug">Slug</FormLabel>
                                    <Input
                                        type="text"
                                        id="slug"
                                        name="slug"
                                        value={tourData.slug}
                                        onChange={handleInputChange}
                                        required
                                        disabled
                                    />
                                </FormControl>

                                <FormControl>
                                    <FormLabel htmlFor="description">Description</FormLabel>
                                    <Textarea
                                        rounded={"sm"}
                                        placeholder='Enter the name'
                                        type="text"
                                        id="description"
                                        name="description"
                                        value={tourData.description}
                                        onChange={handleInputChange}
                                        required
                                        minH={"120px"}
                                    />
                                </FormControl>

                                <FormControl>
                                    <FormLabel htmlFor="price">Price</FormLabel>
                                    <Input
                                        rounded={"sm"}
                                        placeholder='Enter the price'
                                        type="number"
                                        id="price"
                                        name="price"
                                        value={tourData.price}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </FormControl>

                                <FormControl>
                                    <FormLabel htmlFor="images_2">Image</FormLabel>
                                    <Input
                                        rounded={"sm"}
                                        border={"none"}
                                        size={"sm"}
                                        px={"0"}
                                        type="file"
                                        id="images_2"
                                        name="images_2"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        required
                                    />
                                </FormControl>

                                <FormControl>
                                    <FormLabel htmlFor="destinations">Destinations</FormLabel>
                                    <Select
                                        rounded={"sm"}
                                        id="destinations"
                                        name="destinations"
                                        value={tourData.destinations[0] || ''} // Yolg'onga qiymat beramiz
                                        onChange={handleDestinationChange}
                                        required
                                    >
                                        {state.destination.map((item) => (
                                            <option key={item.id} value={item.id}>
                                                {item.name}
                                            </option>
                                        ))}
                                    </Select>
                                </FormControl>

                                {error && (
                                    <Text color="red.500" textAlign="center">
                                        {error}
                                    </Text>
                                )}

                                <Flex w={"full"} justifyContent={"end"} my={"10px"}>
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
                        </ModalBody>)}

                </ModalContent>
            </Modal>
        </Box>
    );
}

export default ModalAlertToursUpdate;

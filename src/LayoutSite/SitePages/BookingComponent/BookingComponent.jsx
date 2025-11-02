import React, { useContext, useEffect, useState } from 'react';
import {
    Button,
    Select,
    FormControl,
    FormLabel,
    Input as ChakraInput,
    useToast,
    Flex,
} from '@chakra-ui/react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { MainContext } from '../../../store/store';
import { fetchToursData } from '../../../config/constants';
import { createBooking } from '../../../config/services';

const BookingComponent = () => {
    const { state, dispatch } = useContext(MainContext)
    const apiUrlTours = "https://hasil888.pythonanywhere.com/turs/";

    useEffect(() => {
        fetchToursData(dispatch, apiUrlTours);
    }, []);

    const [bookingData, setBookingData] = useState({
        traveler_name: '',
        email: '',
        phone: '',
        package: undefined,
    });
    const [isLoading, setIsLoading] = useState(false);

    const toast = useToast();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setBookingData({ ...bookingData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await createBooking(bookingData);
            setIsLoading(false);
            toast({
                position: "top",
                title: 'Success!',
                description: 'Booking successfully submitted.',
                status: 'success',
                duration: 3000,
                isClosable: true,
            });
            setBookingData({
                traveler_name: '',
                email: '',
                phone: '',
                package: undefined,
            });
        } catch (error) {
            setIsLoading(false);
            console.error('Error submitting booking:', error);
            toast({
                position: "top",
                title: 'Error!',
                description: 'There was an error submitting the booking.',
                status: 'error',
                duration: 3000,
                isClosable: true,
            });
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <FormControl mt={"20px"}>
                <FormLabel>Traveler Name</FormLabel>
                <ChakraInput
                    size={"sm"}
                    type="text"
                    name="traveler_name"
                    value={bookingData.traveler_name}
                    onChange={handleInputChange}
                    placeholder="Traveler Name"
                    required
                />
            </FormControl>
            <FormControl mt={"20px"}>
                <FormLabel>Email</FormLabel>
                <ChakraInput
                    size={"sm"}
                    type="email"
                    name="email"
                    value={bookingData.email}
                    onChange={handleInputChange}
                    placeholder="Your Email"
                    required
                />
            </FormControl>
            <FormControl mt={"20px"}>
                <FormLabel>Phone Number</FormLabel>
                <PhoneInput
                    size={"sm"}
                    name="phone"
                    value={bookingData.phone}
                    onChange={(value) => setBookingData({ ...bookingData, phone: value })}
                    placeholder="Phone Number"
                    style={{
                        border: '1px solid #ccc',
                        borderRadius: '3px',
                        padding: '5px',
                        width: '100%',
                        outline: 'none', // Remove outline
                    }}
                    required
                />
            </FormControl>
            <FormControl mt={"20px"}>
                <FormLabel>Travel Package</FormLabel>
                <Select
                    size={"sm"}
                    name="package"
                    value={bookingData.package}
                    onChange={handleInputChange}

                    required
                >
                    {/* Birinchi qiymatni tanlangan qilib belgilash */}
                    <option value="">Select</option>
                    {state.tours?.map(item => (
                        <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                </Select>
            </FormControl>
            <Flex justifyContent={"end"}>
                <Button
                    mt={"20px"}
                    size={"sm"}
                    colorScheme='orange'
                    type="submit"
                    isLoading={isLoading}
                    loadingText="Submitting"
                    variant="solid" // Add outline style
                >
                    Submit Booking
                </Button>
            </Flex>
        </form>
    )
}

export default BookingComponent
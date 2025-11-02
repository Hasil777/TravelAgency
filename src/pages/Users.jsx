import React, { useState, useEffect, useContext } from 'react';
import {
  Box,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableCaption,
  Text,
  Input,
  Button,
  VStack,
  Divider,
  useColorModeValue,
  TableContainer,
  Flex,
} from '@chakra-ui/react';
import axios from 'axios';
import { MainContext } from '../store/store';
import { fetchDestinationData, fetchToursData } from '../config/constants';

function Users() {
  const [name, setName] = useState('');
  const [bookingData, setBookingData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoading2, setIsLoading2] = useState(false);
  const [error, setError] = useState(null);
  const [error2, setError2] = useState(null);

  const CardBorder = useColorModeValue("blackAlpha.300", "gray.700")
  const tableHeaderBg = useColorModeValue("blue.500", "gray.900")
  const tableBodyBg = useColorModeValue("white", "gray.700")
  const tableBodyBghover = useColorModeValue("blackAlpha.200", "gray.600")

  const { state, dispatch } = useContext(MainContext)

  
  const apiUrlTours = "https://hasil888.pythonanywhere.com/turs/";

  useEffect(() => {
    fetchToursData(dispatch, apiUrlTours)
  },[])
  
  

  useEffect(() => {
    // Input o'zgarganda
    setDetailData([]); // Boshqa malumotlar chiqarilmasligini ta'minlash uchun

    // travel_name ga oid malumotlarni olish
    const fetchDetailData = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await axios.get(
          `https://hasil888.pythonanywhere.com/booking/detail/${name}/`
        );
        const data = response.data;
        setDetailData([data]);
        setIsLoading(false);
      } catch (error) {
        setError('Malumotlarni olishda xatolik yuz berdi.');
        setIsLoading(false);
      }
    };

    fetchDetailData();
  }, [name]);
  // Barcha booking malumotlarini olish
  useEffect(() => {
    
    const fetchBookingData = async () => {
      
      setIsLoading2(true);
      setError2(null);

      try {
        const response = await axios.get(
          'https://hasil888.pythonanywhere.com/booking/'
        );
        const data = response.data;
        
        setBookingData(data);
        setIsLoading2(false);
      } catch (error) {
        setError2('Malumotlarni olishda xatolik yuz berdi.');
        setIsLoading2(false);
      }
    };
    
    fetchBookingData();
    
  }, []);

  

  return (
    <Box>
      <VStack spacing={4} align="stretch">
        <Input
          rounded={"sm"}
          placeholder="Traveler name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Flex justifyContent={"end"}>
        <Button colorScheme="blue" px={"30px"} rounded={"sm"} size={"sm"} onClick={() => setName('')}>
          Clear
        </Button>
        </Flex>
      </VStack>

      <Box mt={4}>
        
        {isLoading ? (
          <div>Loading...</div>
          
        ) : detailData.length !== 0 ? (
              <Table size={"sm"} variant="unstyled">
              <Thead>
                <Tr bg={tableHeaderBg} p={"10px"}>
                  <Th color={"white"} border={"1px"} borderColor={tableHeaderBg} borderEndColor={tableBodyBg} textAlign={"center"}>Traveler name</Th>
                  <Th color={"white"} border={"1px"} borderColor={tableHeaderBg} borderEndColor={tableBodyBg} textAlign={"center"}>Email</Th>
                  <Th color={"white"} border={"1px"} borderColor={tableHeaderBg} borderEndColor={tableBodyBg} textAlign={"center"}>Phone</Th>
                  <Th color={"white"} border={"1px"} borderColor={tableHeaderBg} borderEndColor={tableBodyBg} textAlign={"center"}>Booking data</Th>
                  <Th color={"white"} border={"1px"} borderColor={tableHeaderBg} textAlign={"center"}>Package</Th>
                </Tr>
              </Thead>
              <Tbody>
              {detailData.map((detail) => (
                <Tr key={detail.id} bg={tableBodyBg} border={"1px"} borderColor={tableHeaderBg} _hover={{bg: tableBodyBghover}}>
                  <Td fontWeight={"600"}>{detail.traveler_name}</Td>
                  <Td fontWeight={"600"}>{detail.email}</Td>
                  <Td fontWeight={"600"}>{detail.phone}</Td>
                  <Td fontWeight={"600"}>{detail.booking_date}</Td>
                  <Td fontWeight={"600"}>{state.tours.length !==0? state.tours.find(itemDes => itemDes.id === detail.package).name : detail.package}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
            ) : name && (<Text>This user information could not be found</Text>)}
      </Box>
      <Divider h={"2px"} my={"15px"} border={"none"} bg={CardBorder} />
      <Text fontSize={"15px"} fontWeight={"500"} color={tableHeaderBg}>All bokking data</Text>
      <Box mt={4}>
        {isLoading2 ? (
          <div>Loading...</div>
        ) : (
          <Table size={"sm"} variant="unstyled">

            <Thead>
              <Tr bg={tableHeaderBg} p={"10px"}>
                <Th color={"white"} border={"1px"} borderColor={tableHeaderBg} borderEndColor={tableBodyBg} textAlign={"center"}>Traveler Name</Th>
                <Th color={"white"} border={"1px"} borderColor={tableHeaderBg} borderEndColor={tableBodyBg} textAlign={"center"}>Email</Th>
                <Th color={"white"} border={"1px"} borderColor={tableHeaderBg} borderEndColor={tableBodyBg} textAlign={"center"}>Phone</Th>
                <Th color={"white"} border={"1px"} borderColor={tableHeaderBg} borderEndColor={tableBodyBg} textAlign={"center"}>Booking data</Th>
                <Th color={"white"} border={"1px"} borderColor={tableHeaderBg} textAlign={"center"}>Package</Th>
              </Tr>
            </Thead>
            <Tbody>
              {bookingData.map((booking) => (
                <Tr key={booking.id} bg={tableBodyBg} border={"1px"} borderColor={tableHeaderBg} _hover={{bg: tableBodyBghover}}>
                  <Td fontWeight={"600"}>{booking.traveler_name}</Td>
                  <Td fontWeight={"600"}>{booking.email}</Td>
                  <Td fontWeight={"600"}>{booking.phone}</Td>
                  <Td fontWeight={"600"}>{booking.booking_date}</Td>
                  <Td fontWeight={"600"}>{state.tours.length !==0? state.tours.find(itemDes => itemDes.id === booking.package).name : booking.package}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        )}
        {error2 && <Text color="red.500">{error2}</Text>}
      </Box>
    </Box>


  );
}

export default Users;

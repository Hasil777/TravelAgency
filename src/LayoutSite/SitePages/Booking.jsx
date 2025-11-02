import React, { useContext, useEffect, useState } from 'react';
import { Box, Divider, Text } from '@chakra-ui/react';

import 'react-phone-number-input/style.css';

import Container from '../../components/container';

import BookingComponent from './BookingComponent/BookingComponent';

const Booking = () => {



  return (
    <Box my="20px">
      <Container>
        <Text fontSize={"30px"} fontWeight={"semibold"}>Booking</Text>
        <Divider mt={"5px"} mb={"20px"} />
        <Box maxW={{ base: "100%", md: "60%" }} px={"20px"} py={"15px"} border={"1px"} mx={"auto"} shadow={"lg"} rounded={"md"} borderColor={"orange"}>
          <BookingComponent />
        </Box>
      </Container>
    </Box>
  );
};

export default Booking;

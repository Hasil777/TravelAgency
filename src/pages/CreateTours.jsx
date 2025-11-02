import React, { useContext, useEffect, useState } from 'react';
import { PiImageFill } from "react-icons/pi"

import {
  Box,
  Input,
  Textarea,
  Button,
  FormControl,
  FormLabel,
  VStack,
  Text,
  Select,
  Image,
  Flex,
  Icon,
  useColorModeValue,
  Divider,
  useToast
} from '@chakra-ui/react';
import axios from 'axios';
import { MainContext } from '../store/store';
import { fetchDestinationData } from '../config/constants';


function CreateTours() {
  const [tourData, setTourData] = useState({
    name: '',
    slug: '',
    description: '',
    price: '',
    images_2: null,
    destinations: '', // destinations maydoni yonida birinchi qiymatni qo'shing
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const CardBorder = useColorModeValue("blackAlpha.300", "gray.700")
  const toast = useToast()

  const { state, dispatch } = useContext(MainContext)
  const apiUrlDestination = "https://hasil888.pythonanywhere.com/destinations/";

  useEffect(() => {
    fetchDestinationData(dispatch, apiUrlDestination)
  }, [])

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;

    // Raqam kiritilgan bo'lsa, qiymatni tekshirib stringga aylang
    let newValue = value;

    if (type === 'number') {
      newValue = isNaN(parseFloat(value)) ? '' : value;
    }

    // Fayl yuklandi bo'lsa files[0] orqali fayl o'zgarishini o'rnating
    if (name === 'images_2' && files.length > 0) {
      setTourData({
        ...tourData,
        [name]: files[0],
      });
    } else if (name === 'name') {
      const slug = value
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      setTourData({
        ...tourData,
        [name]: value,
        slug: slug,
      });
    } else {
      setTourData({
        ...tourData,
        [name]: newValue,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const apiUrl = 'https://hasil888.pythonanywhere.com/turs/create/';

      const formData = new FormData();
      for (const key in tourData) {
        formData.append(key, tourData[key]);
      }

      const response = await axios.post(apiUrl, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setIsLoading(false);
      setTourData({
        name: '',
        slug: '',
        description: '',
        price: '',
        images_2: null,
        destinations: '',
      })
      toast({
        title: "Successfully added",
        status: 'success',
        position: "top-right",
        isClosable: true,
      })
    } catch (err) {
      setError('Xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.');
      setIsLoading(false);
    }
  };

  // Birinchi tanlangan qiymatni belgilash uchun funksiya
  const handleSelectChange = (e) => {
    const { value } = e.target;
    setTourData({
      ...tourData,
      destinations: value,
    });
  };

  return (
    <Box>
      {tourData.images_2 ? (

        <Image
          p={"5px"}
          src={URL.createObjectURL(tourData.images_2)}
          alt="Yuborilgan Rasm"
          objectFit={"cover"}
          maxH={"200px"}
          rounded={"sm"}
          border={"1px"}
          borderColor={CardBorder}
          mx={"auto"} // Rasmning maksimal o'lchami
        />


      ) : (<Flex justifyContent={"center"} alignItems={"center"} maxH={"200px"} mx={"auto"} minH={"200px"} maxW={"400px"} border={"1px"} borderColor={CardBorder} rounded={"sm"}>
        <Icon fontSize={"40px"} color={"gray.400"} as={PiImageFill}></Icon>
      </Flex>)}
      <form onSubmit={handleSubmit}>
        <VStack spacing={4}>
          <FormControl>
            <FormLabel htmlFor="name">Name</FormLabel>
            <Input
              rounded={"sm"}
              placeholder='Enter the name'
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
              disabled
            />
          </FormControl>

          <FormControl>
            <FormLabel htmlFor="description">Description</FormLabel>
            <Textarea
              rounded={"sm"}
              placeholder='Enter the Description'
              id="description"
              name="description"
              value={tourData.description}
              onChange={handleInputChange}
              required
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
              px={"0"}
              size={"sm"}
              border={"none"}
              type="file"
              id="images_2"
              name="images_2"
              accept="image/*"
              onChange={handleInputChange}
            />
          </FormControl>

          <FormControl>
            <FormLabel htmlFor="destinations">Destinations</FormLabel>
            <Select
              rounded={"sm"}

              id="destinations"
              name="destinations"
              value={tourData.destinations}
              onChange={handleSelectChange} // onChange tegini ishlatamiz
              required
            >
              {/* Birinchi qiymatni tanlangan qilib belgilash */}
              <option value="">Select</option>
              {state.destination.map(item => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </Select>
          </FormControl>

          <Divider h={"2px"} mb={"5px"} border={"none"} bg={CardBorder} />
          <Flex w={"full"} justifyContent={"end"} mb={"30px"}>
            {error && (
              <Text color="red.500" textAlign="center">
                {error}
              </Text>
            )}
            <Button
              fontSize={"17px"}
              type="submit"
              rounded={"sm"}
              py={"10px"}
              px={"30px"}
              size={"sm"}
              colorScheme="blue"
              isLoading={isLoading}
              loadingText="Send..."
            >
              Send
            </Button>
          </Flex>
        </VStack>
      </form>
    </Box>
  );
}

export default CreateTours;

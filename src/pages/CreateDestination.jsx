import { Box, Button, Divider, Flex, FormControl, FormLabel, Icon, Image, Input, Textarea, useColorModeValue, useDisclosure, useToast } from '@chakra-ui/react';
import { PiImageFill } from "react-icons/pi"
import React, { useState } from 'react'


const CreateDestination = () => {

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast()

  
  const CardBorder = useColorModeValue("blackAlpha.300", "gray.700")

  const apiUrl = "https://hasil888.pythonanywhere.com/destinations/create/";

  

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true)
    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('description', description);
      formData.append('image', image);

      const response = await fetch(apiUrl, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      setMessage('Data created successfully!');
      setIsLoading(false);
      toast({
        title: "Successfully added",
        status: 'success',
        position: "top-right",
        isClosable: true,
      })
      setName('');
      setDescription('');
      setImage(null);
    } catch (error) {
      console.error('Xatolik: ' + error.message);
      setMessage('Xatolik yuz berdi.');
      setIsLoading(false);
    }
  };



  return (
    <Box>

      {image ? (

        <Image
        p={"5px"}
          src={URL.createObjectURL(image)}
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
        <div>
          <FormLabel fontWeight={"500"} htmlFor="name">Name</FormLabel>
          <Input
            placeholder='Enter the name'
            rounded={"sm"}
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <Box my={"10px"}>
          <div>
            <FormLabel fontWeight={"500"} htmlFor="description">Description:</FormLabel>
            <Textarea
              placeholder='Enter the description'
              rounded={"sm"}
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
        </Box>
        <Box my={"10px"}>
          <div>
            <FormLabel fontWeight={"500"} htmlFor="image">Image:</FormLabel>
            <Input
              px={"0"}
              size={"sm"}
              border={"none"}
              type="file"
              id="image"
              onChange={(e) => setImage(e.target.files[0])}
              accept="image/*"
              required
            />
          </div>
        </Box>
        <Divider h={"2px"} my={"10px"} border={"none"} bg={CardBorder} />
        <Flex w={"full"} justifyContent={"end"} mt={"10px"}>
          <Button 
          fontSize={"17px"}
          py={"5px"}
          px={"30px"} 
          size={"sm"} 
          isLoading={isLoading}
          loadingText="Send..." 
          rounded={"sm"} 
          colorScheme='blue' 
          type="submit">Send</Button>
        </Flex>
      </form>

    </Box>
  )
}

export default CreateDestination
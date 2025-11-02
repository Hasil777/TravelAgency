import React, { useContext, useState } from "react";
import { Box, VStack, Input, Button, Text, useColorModeValue, Flex } from "@chakra-ui/react";
import axios from "axios";
import { MainContext } from "../store/store";
import Sidebar from "./Sidebar";
import Header from "./Header"
import { Outlet } from "react-router-dom";

const Layout = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // Yangi xususiyat

  const { state } = useContext(MainContext)
  const ContentBorder = useColorModeValue("blackAlpha.300", "gray.700")

  const apiUrl = "https://hasil888.pythonanywhere.com/api/token/";

  const handleLogin = async () => {
    try {
      setIsLoading(true); // Kirish bosilganda yuklanishni boshlaymiz

      const response = await axios.post(apiUrl, {
        username,
        password,
      });
  
      if (response.status === 200 && response.data.access) {
        setLoggedIn(true);
        setMessage("Login was successful.");
      } else {
        setMessage("Incorrect username or password.");
      }
    } catch (error) {
      setMessage("An error occurred during login.");
    } finally {
      setIsLoading(false); // Yuqori qismda nimadir yozilmasa ham yuklanishni tugatamiz
    }
  };

  if (loggedIn) {
    return (
      <Flex p={"0px"} h={"100vh"} position={"relative"}>
        <Sidebar />
        <Box display={"flex"} flexDirection={"column"} gap={"5px"} h={"100vh"} w={"full"} position={{ base: "absolute", sm: "unset" }} p={{ base: "2px", sm: "5px" }}>
          <Box display={{ base: state.openSidebar ? "none" : "block", md: "none" }} position={"absolute"} left={"0"} top={"0"} w={"full"} h={"100vh"} zIndex={1} bg={"blackAlpha.700"}></Box>
          <Header/>
          <Box h={"full"} p={"10px 20px"} rounded={{ base: "0", sm: "sm" }} border={"1px"} borderColor={ContentBorder} overflowY={"auto"}>
            <Outlet />
          </Box>
        </Box>
      </Flex>
    );
  }

  return (
    <Box textAlign="center" p={{base : 3, md : 4}} mx={"auto"} display={"flex"} justifyContent={"center"} height={"100vh"} alignItems={"center"}>
      <VStack spacing={3} minW={{base : "300px",sm : "350px",  md : "400px"}} border={"1px"} p={"20px"} shadow={"md"} rounded={"md"} borderColor={"blue.400"}>
        <Text fontSize="xl">Login to Admin Panel</Text>
        <Input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Flex justifyContent={"end"} w={"full"}>
          {/* Kirish tugmasini "loading" xususiyati orqali boshqarish */}
          <Button size={"sm"} colorScheme="blue" onClick={handleLogin} isLoading={isLoading}>
            Login
          </Button>
        </Flex>
        <Text color="red.500">{message}</Text>
      </VStack>
    </Box>
  );
}

export default Layout;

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
    Text,
    Flex,
} from '@chakra-ui/react';
import axios from 'axios';
import { MainContext } from '../store/store';
import { fetchDestinationData } from '../config/constants';

function ModalAlertDelete({ id, onOpen, isOpen, onClose }) {

    const { state, dispatch } = useContext(MainContext)
    const apiUrlDestination = "https://hasil888.pythonanywhere.com/destinations/";
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleDelete = async () => {
        setIsLoading(true);
        setError(null);
        fetchDestinationData(dispatch, apiUrlDestination)
        try {
            // API ga DELETE so'rovi yuboriladi
            await axios.delete(
                `https://hasil888.pythonanywhere.com/destinations/create/${id}/`
            );
            setIsLoading(false);
            onClose(); // Modalni yopish
            
        } catch (error) {
            setError('Xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.');
            setIsLoading(false);
        }
    };

    return (
        <Box>

            <Modal isOpen={isOpen} onClose={onClose}>
                <ModalOverlay />
                <ModalContent rounded={"sm"}>
                    <ModalHeader>Delete</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <Text fontSize="lg"  mb="4">
                            Do you want to delete data?
                        </Text>
                        {error && (
                            <Text color="red.500" textAlign="center">
                                {error}
                            </Text>
                        )}
                        <Flex w={"full"} justifyContent={"end"} my={"5px"}>
                        <Button
                            rounded={"sm"}
                            size={"sm"}
                            colorScheme="red"
                            onClick={handleDelete}
                            isLoading={isLoading}
                            loadingText="Delete..."
                        >
                            Delete
                        </Button>
                        </Flex>
                    </ModalBody>
                </ModalContent>
            </Modal>
        </Box>
    );
}

export default ModalAlertDelete;

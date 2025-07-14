import React from 'react';
import {
  Box,
  Heading,
  Text,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Button,
  useToast,
  VStack,
  chakra,
  useColorModeValue,
} from '@chakra-ui/react';
import { motion } from 'framer-motion';
import backgroundImage from '@assets/images/pexels-josh-hild-1270765-3396883.jpg';

// Motion-enhanced Box
const MotionBox = chakra(motion.div);

const Contact = () => {
  const toast = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: 'Message Sent!',
      description: "We'll get back to you soon.",
      status: 'success',
      duration: 4000,
      isClosable: true,
    });
    e.target.reset();
  };

  return (
    <Box
      position="relative"
      bgImage={`url(${backgroundImage})`}
      bgSize="cover"
      bgPosition="center"
      bgRepeat="no-repeat"
      minH="100vh"
      py={16}
      px={4}
      _before={{
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        bg: 'blackAlpha.700',
        zIndex: 0,
      }}
    >
      <MotionBox
        maxW="600px"
        mx="auto"
        p={8}
        bg="white"
        borderRadius="xl"
        boxShadow="2xl"
        position="relative"
        zIndex={1}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <Heading mb={4} textAlign="center" color="teal.700">
          Contact Us
        </Heading>
        <Text mb={6} textAlign="center" color="gray.700">
          Have questions or feedback? We'd love to hear from you.
        </Text>

        <form onSubmit={handleSubmit}>
          <VStack spacing={5}>
            <FormControl isRequired>
              <FormLabel color="gray.800">Your Name</FormLabel>
              <Input
                type="text"
                placeholder="Enter your name"
                bg="gray.200"
                _placeholder={{ color: 'gray.500' }}
                _focus={{ bg: 'white', borderColor: 'teal.500' }}
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel color="gray.800">Email Address</FormLabel>
              <Input
                type="email"
                placeholder="Enter your email"
                bg="gray.200"
                _placeholder={{ color: 'gray.500' }}
                _focus={{ bg: 'white', borderColor: 'teal.500' }}
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel color="gray.800">Message</FormLabel>
              <Textarea
                placeholder="Enter your message..."
                rows={5}
                bg="gray.200"
                _placeholder={{ color: 'gray.500' }}
                _focus={{ bg: 'white', borderColor: 'teal.500' }}
              />
            </FormControl>

            <Button
              type="submit"
              colorScheme="teal"
              size="lg"
              w="full"
              _hover={{ transform: 'translateY(-2px)', shadow: 'lg' }}
              transition="0.3s ease"
            >
              Send Message
            </Button>
          </VStack>
        </form>
      </MotionBox>
    </Box>
  );
};

export default Contact;

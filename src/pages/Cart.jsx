import React from 'react';
import {
  Box,
  Heading,
  VStack,
  Text,
  Button,
  Divider,
  Flex,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  IconButton,
  useToast,
  Badge
} from '@chakra-ui/react';
import { DeleteIcon } from '@chakra-ui/icons';
import { useCart } from '@/context/CartContext';
import { Link as RouterLink } from 'react-router-dom';

const CartPage = () => {
  const { cart, cartTotal, cartCount, updateQuantity, removeFromCart } = useCart();
  const toast = useToast();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      toast({
        title: 'Item removed',
        status: 'info',
        duration: 2000,
        isClosable: true,
      });
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  return (
    <Box maxW="1200px" mx="auto" p={4} w="100%">
      <Heading as="h2" size="xl" mb={6}>
        Your Shopping Cart <Badge colorScheme="brand" fontSize="xl" ml={2}>{cartCount}</Badge>
      </Heading>

      {cart.length === 0 ? (
        <VStack spacing={4} py={12}>
          <Text fontSize="xl">Your cart is empty</Text>
          <Button as={RouterLink} to="/shop" colorScheme="brand">
            Continue Shopping
          </Button>
        </VStack>
      ) : (
        <VStack spacing={6} align="stretch">
          {cart.map((item) => (
            <Box key={item.id} p={4} borderWidth="1px" borderRadius="md">
              <Flex direction={{ base: 'column', md: 'row' }} gap={6}>
                <Box flexShrink={0}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: '120px',
                      height: '120px',
                      objectFit: 'contain'
                    }}
                  />
                </Box>
                <Box flexGrow={1}>
                  <Heading as="h3" size="md" mb={2}>
                    {item.title}
                  </Heading>
                  <Text fontSize="lg" fontWeight="bold" mb={4}>
                    ${item.price.toFixed(2)}
                  </Text>
                  <Flex align="center">
                    <NumberInput
                      size="md"
                      maxW={24}
                      min={1}
                      value={item.quantity}
                      onChange={(value) => handleQuantityChange(item.id, parseInt(value))}
                      mr={4}
                    >
                      <NumberInputField />
                      <NumberInputStepper>
                        <NumberIncrementStepper />
                        <NumberDecrementStepper />
                      </NumberInputStepper>
                    </NumberInput>
                    <IconButton
                      icon={<DeleteIcon />}
                      aria-label="Remove item"
                      colorScheme="red"
                      variant="ghost"
                      onClick={() => removeFromCart(item.id)}
                    />
                  </Flex>
                </Box>
                <Box textAlign="right">
                  <Text fontSize="lg" fontWeight="bold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </Text>
                </Box>
              </Flex>
            </Box>
          ))}

          <Divider my={4} />

          <Flex justify="space-between" align="center">
            <Heading as="h3" size="lg">
              Total: ${cartTotal.toFixed(2)}
            </Heading>
            <Button
              colorScheme="brand"
              size="lg"
              as={RouterLink}
              to="/checkout"
              disabled={cart.length === 0}
            >
              Proceed to Checkout
            </Button>
          </Flex>
        </VStack>
      )}
    </Box>
  );
};

export default CartPage;

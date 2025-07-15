import React, { useRef, useEffect } from 'react';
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
  Badge,
} from '@chakra-ui/react';
import { DeleteIcon } from '@chakra-ui/icons';
import { useCart } from '@/context/CartContext';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Link as RouterLink } from 'react-router-dom';

const CartPage = () => {
  const { cart, cartTotal, cartCount, updateQuantity, removeFromCart } = useCart();
  const toast = useToast();
  const navigate = useNavigate();
  const confettiRef = useRef(null);

  useEffect(() => {
    // Create a full-screen confetti canvas on mount
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = 0;
    canvas.style.left = 0;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = 9999;
    canvas.id = 'confetti-canvas';
    document.body.appendChild(canvas);
    confettiRef.current = canvas;

    return () => {
      // Cleanup on unmount
      document.body.removeChild(canvas);
    };
  }, []);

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

  const handleProceedToCheckout = () => {
    if (confettiRef.current) {
      const myConfetti = confetti.create(confettiRef.current, {
        resize: true,
        useWorker: true,
      });

      myConfetti({
        particleCount: 300,
        spread: 120,
        startVelocity: 40,
        origin: { y: 0.6 },
      });
    }

    toast({
      title: 'Congratulations!',
      description: 'You have successfully made your mock purchase.',
      status: 'success',
      duration: 4000,
      isClosable: true,
    });

    setTimeout(() => {
      navigate('/checkout');
    }, 1500);
  };

  return (
    <Box maxW="1200px" mx="auto" p={4} w="100%">
      <Heading as="h2" size="xl" mb={6}>
        Your Shopping Cart{' '}
        <Badge colorScheme="brand" fontSize="xl" ml={2}>
          {cartCount}
        </Badge>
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
                      objectFit: 'contain',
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
              colorScheme="orange"
              size="lg"
              onClick={handleProceedToCheckout}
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

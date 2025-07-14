import React from 'react';
import PropTypes from 'prop-types';
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
  Stack,
  Box,
  Text,
  Image,
  Flex,
  Heading,
  Divider,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  IconButton,
  useToast,
  Icon
} from '@chakra-ui/react';
import { DeleteIcon } from '@chakra-ui/icons';
import { FiShoppingCart } from 'react-icons/fi';
import { useCart } from '@/context/CartContext';

const CartDrawer = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    cart,
    cartTotal,
    cartCount,
    removeFromCart,
    updateQuantity,
  } = useCart();
  const toast = useToast();
  const btnRef = React.useRef();

  const handleCheckout = () => {
    toast({
      title: 'Checkout',
      description: 'Checkout functionality would be implemented here',
      status: 'info',
      duration: 3000,
      isClosable: true,
    });
    onClose();
  };

  return (
    <>
      <Button
        ref={btnRef}
        colorScheme="teal"
        onClick={onOpen}
        leftIcon={<Icon as={FiShoppingCart} />}
        position="relative"
        aria-label={`Shopping Cart with ${cartCount} items`}
      >
        Cart
        {cartCount > 0 && (
          <Box
            as="span"
            position="absolute"
            top="-1"
            right="-1"
            bg="red.500"
            color="white"
            borderRadius="full"
            fontSize="xs"
            w="5"
            h="5"
            display="flex"
            alignItems="center"
            justifyContent="center"
            aria-hidden="true"
          >
            {cartCount}
          </Box>
        )}
      </Button>

      <Drawer
        isOpen={isOpen}
        placement="right"
        onClose={onClose}
        size="md"
        finalFocusRef={btnRef}
      >
        <DrawerOverlay />
        <DrawerContent aria-labelledby="cart-drawer-title">
          <DrawerCloseButton aria-label="Close cart" />
          <DrawerHeader borderBottomWidth="1px" id="cart-drawer-title">
            Your Shopping Cart
          </DrawerHeader>

          <DrawerBody>
            {cart.length === 0 ? (
              <Flex direction="column" align="center" justify="center" h="100%">
                <Icon as={FiShoppingCart} boxSize={8} mb={4} color="gray.300" aria-hidden="true" />
                <Text fontSize="lg" color="gray.500">
                  Your cart is empty
                </Text>
                <Button mt={4} colorScheme="brand" onClick={onClose}>
                  Continue Shopping
                </Button>
              </Flex>
            ) : (
              <Stack spacing={4} role="list" aria-label="Shopping cart items">
                {cart.map((item) => (
                  <Box key={item.id} role="listitem">
                    <Flex align="center" mb={2}>
                      <Image
                        src={item.image}
                        alt={item.title}
                        boxSize="60px"
                        objectFit="contain"
                        mr={4}
                        borderRadius="md"
                        aria-hidden="true"
                      />
                      <Box flex="1">
                        <Text fontWeight="bold" noOfLines={1}>
                          {item.title}
                        </Text>
                        <Text>${item.price.toFixed(2)}</Text>
                      </Box>
                      <NumberInput
                        size="sm"
                        maxW={20}
                        min={1}
                        value={item.quantity}
                        onChange={(valueString) =>
                          updateQuantity(item.id, parseInt(valueString) || 1)
                        }
                        aria-label={`Quantity for ${item.title}`}
                      >
                        <NumberInputField />
                        <NumberInputStepper>
                          <NumberIncrementStepper aria-label="Increase quantity" />
                          <NumberDecrementStepper aria-label="Decrease quantity" />
                        </NumberInputStepper>
                      </NumberInput>
                      <IconButton
                        icon={<DeleteIcon />}
                        aria-label={`Remove ${item.title} from cart`}
                        ml={2}
                        colorScheme="red"
                        size="sm"
                        variant="ghost"
                        onClick={() => removeFromCart(item.id)}
                      />
                    </Flex>
                    <Divider aria-hidden="true" />
                  </Box>
                ))}
              </Stack>
            )}
          </DrawerBody>

          {cart.length > 0 && (
            <DrawerFooter borderTopWidth="1px">
              <Flex direction="column" w="full">
                <Flex justify="space-between" mb={4}>
                  <Heading size="md">Subtotal:</Heading>
                  <Heading size="md" aria-live="polite">
                    ${cartTotal.toFixed(2)}
                  </Heading>
                </Flex>
                <Button
                  colorScheme="brand"
                  size="lg"
                  onClick={handleCheckout}
                  _hover={{ transform: 'translateY(-2px)' }}
                  transition="all 0.2s"
                  aria-label="Proceed to checkout"
                >
                  Proceed to Checkout
                </Button>
                <Button
                  variant="outline"
                  mt={2}
                  onClick={onClose}
                  aria-label="Continue shopping"
                >
                  Continue Shopping
                </Button>
              </Flex>
            </DrawerFooter>
          )}
        </DrawerContent>
      </Drawer>
    </>
  );
};

CartDrawer.propTypes = {

};

export default CartDrawer;

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Image,
  Text,
  Button,
  Badge,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  HStack,
  useToast,
} from '@chakra-ui/react';
import { useCart } from '@/context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const toast = useToast();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: 'Added to cart',
      description: `${quantity} × ${product.title} added to cart.`,
      status: 'success',
      duration: 2000,
      isClosable: true,
    });
    setQuantity(1);
  };

  return (
    <Box
      borderWidth="1px"
      borderRadius="lg"
      overflow="hidden"
      p={4}
      height="100%"
      display="flex"
      flexDirection="column"
      role="article"
      aria-labelledby={`product-${product.id}-title`}
    >
      <Image
        src={product.image}
        alt={product.title}
        objectFit="contain"
        height="200px"
        mb={4}
        loading="lazy"
      />
      <Box flex="1">
        <Text
          fontWeight="semibold"
          fontSize="lg"
          mb={2}
          id={`product-${product.id}-title`}
          noOfLines={2}
        >
          {product.title}
        </Text>
        <Badge colorScheme="green" mb={2}>
          ${product.price.toFixed(2)}
        </Badge>
        <Text fontSize="sm" color="gray.600" mb={4} noOfLines={3}>
          {product.description}
        </Text>
      </Box>

      <HStack spacing={3} mt="auto">
        <NumberInput
          size="md"
          min={1}
          max={99}
          value={quantity}
          onChange={(valueString) => {
            const value = parseInt(valueString);
            if (!isNaN(value) && value >= 1 && value <= 99) {
              setQuantity(value);
            }
          }}
          aria-label={`Quantity for ${product.title}`}
          width="100px"
        >
          <NumberInputField />
          <NumberInputStepper>
            <NumberIncrementStepper aria-label="Increase quantity" />
            <NumberDecrementStepper aria-label="Decrease quantity" />
          </NumberInputStepper>
        </NumberInput>

        <Button
          colorScheme="teal"
          flex="1"
          fontWeight="bold"
          color="white"
          bg="teal.400"
          _hover={{ bg: "teal.500" }}
          _dark={{
            bg: "teal.300",
            color: "black",
            _hover: { bg: "teal.400" }
          }}
          onClick={handleAddToCart}
          aria-label={`Add ${product.title} to cart`}
        >
          Add to Cart
        </Button>

      </HStack>
    </Box>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    description: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    rating: PropTypes.shape({
      rate: PropTypes.number.isRequired,
      count: PropTypes.number.isRequired,
    }).isRequired,
  }).isRequired,
};

export default ProductCard;

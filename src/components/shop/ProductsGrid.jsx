import React from 'react';
import {
  Box,
  SimpleGrid,
  Spinner,
  Alert,
  AlertIcon,
  Heading,
  Text,
} from '@chakra-ui/react';
import ProductCard from './ProductCard';
import useProducts from '@/hooks/useProducts';
import ErrorBoundary from '@/components/common/ErrorBoundary';

const ProductsGrid = () => {
  const { products, loading, error } = useProducts();

  if (loading) {
    return (
      <Box textAlign="center" py={12}>
        <Spinner size="xl" color="brand.500" thickness="4px" />
        <Text mt={4}>Loading our beautiful collection...</Text>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert status="error" variant="subtle" borderRadius="md" role="alert">
        <AlertIcon />
        Failed to load products: {error.message}
      </Alert>
    );
  }

  if (products.length === 0) {
    return (
      <Box textAlign="center" py={12}>
        <Heading size="md" mb={4}>No products found</Heading>
        <Text>We couldn't find any products matching your criteria.</Text>
      </Box>
    );
  }

  return (
    <ErrorBoundary>
      <SimpleGrid
        columns={{ base: 1, sm: 2, md: 3, lg: 4 }}
        spacing={{ base: 4, md: 6 }}
        role="grid"
        aria-label="Product grid"
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </SimpleGrid>
    </ErrorBoundary>
  );
};

export default ProductsGrid;

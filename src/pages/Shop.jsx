import React from 'react';
import { Box, Heading, Flex } from '@chakra-ui/react';
import ProductsGrid from '@/components/shop/ProductsGrid';
import CartDrawer from '@/components/shop/CartDrawer';
import { useCart } from '@/context/CartContext';
import ErrorBoundary from '@/components/common/ErrorBoundary';

const Shop = () => {
  const { cartCount } = useCart();

  return (
    <Box p={{ base: 4, md: 6 }} maxW="1600px" mx="auto">
      <Flex
        justify="space-between"
        align="center"
        mb={8}
        direction={{ base: 'column', sm: 'row' }}
        gap={4}
      >
        <Heading as="h1" size="xl" id="shop-heading">
          Our Collection {cartCount > 0 && `(${cartCount})`}
        </Heading>
        <ErrorBoundary>
          <CartDrawer />
        </ErrorBoundary>
      </Flex>

      <ErrorBoundary>
        <ProductsGrid />
      </ErrorBoundary>
    </Box>
  );
};

export default Shop;

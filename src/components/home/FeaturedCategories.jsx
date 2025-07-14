import React from 'react';
import { Box, Heading, SimpleGrid, Image, Text, Flex, Link } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';

const categories = [
  {
    id: 1,
    name: 'Dresses',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80',
    count: 24,
  },
  {
    id: 2,
    name: 'Tops',
    image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80',
    count: 18,
  },
  {
    id: 3,
    name: 'Jackets',
    image: 'https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80',
    count: 12,
  }
];

const FeaturedCategories = () => {
  return (
    <Box py={12} px={{ base: 4, md: 8 }} maxW="1200px" mx="auto">
      <Heading as="h2" size="xl" textAlign="center" mb={8}>
        Shop by Category
      </Heading>
      <SimpleGrid columns={{ base: 2, md: 3 }} spacing={6}> {/* Changed from 4 to 3 columns */}
        {categories.map((category) => (
          <Box
            key={category.id}
            as={RouterLink}
            to="/shop"
            position="relative"
            borderRadius="lg"
            overflow="hidden"
            boxShadow="md"
            _hover={{
              transform: 'translateY(-5px)',
              boxShadow: 'xl',
              '& .category-overlay': {
                bg: 'rgba(128, 90, 213, 0.7)'
              }
            }}
            transition="all 0.3s"
          >
            <Image
              src={category.image}
              alt={category.name}
              h="200px"
              w="100%"
              objectFit="cover"
            />
            <Flex
              className="category-overlay"
              position="absolute"
              bottom="0"
              left="0"
              right="0"
              bg="rgba(0,0,0,0.6)"
              color="white"
              p={4}
              direction="column"
              transition="all 0.3s"
            >
              <Text fontWeight="bold" fontSize="lg">
                {category.name}
              </Text>
              <Text fontSize="sm">{category.count} items</Text>
            </Flex>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default FeaturedCategories;

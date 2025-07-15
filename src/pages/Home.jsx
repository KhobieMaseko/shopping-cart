import React from 'react';
import { Box, Heading, Text, Button, Image } from '@chakra-ui/react';
import HeroSlider from '@/components/home/HeroSlider';
import FeaturedCategories from '@/components/home/FeaturedCategories';
import Preloader from '@/components/common/Preloader';
import logoImage from '@assets/images/sy-logo1.png';
import backgroundImage from '@assets/images/pexels-eva-bronzini-7640901.jpg';

const Home = () => {
  return (
    <Box>
      <Preloader />
      <HeroSlider />

      {/* Background Section */}
      <Box
        position="relative"
        bgImage={`url(${backgroundImage})`}
        bgSize="cover"
        bgPosition="center"
        bgRepeat="no-repeat"
        py={{ base: 16, md: 24 }}
        px={8}
        textAlign="center"
        color="white"
        _before={{
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          bg: 'blackAlpha.600',
          zIndex: 0,
        }}
      >
        <Box position="relative" zIndex={1} maxW="3xl" mx="auto">
          <Heading as="h2" size="xl" mb={4}>
            Welcome to Siki Yola Boutique
          </Heading>
          <Text fontSize="lg" mb={6}>
            Discover our premium collection of women's clothing, designed to make you feel confident and beautiful.
          </Text>

          {/* Static logo image without animation */}
          <Image
            src={logoImage}
            alt="Siki Yola Boutique Logo"
            mx="auto"
            mb={8}
            height="300px"
          />

          <Button
            as="a"
            href="/shop"
            colorScheme="teal"
            size="lg"
            px={8}
            _hover={{ bg: 'teal.500', transform: 'translateY(-2px)' }}
            transition="all 0.3s ease"
          >
            Shop Now
          </Button>
        </Box>
      </Box>

      <FeaturedCategories />
    </Box>
  );
};

export default Home;

import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import { Box, Image, Heading, Text, Button } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import slide1 from '@/assets/images/slide1.jpg';
import slide2 from '@/assets/images/slide2.jpg';
import slide3 from '@/assets/images/slide3.jpg';

const HeroSlider = () => {
  const [loading, setLoading] = useState(true);

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 6000,
    pauseOnHover: true,
    arrows: false,
    fade: true,
    cssEase: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    appendDots: dots => (
      <Box position="absolute" bottom="20px" left="50%" transform="translateX(-50%)" zIndex="2">
        <ul style={{ margin: 0, padding: 0, display: 'flex' }}>{dots}</ul>
      </Box>
    ),
    customPaging: () => (
      <Box w="12px" h="12px" borderRadius="full" bg="white" opacity="0.6" mx="4px" _hover={{ opacity: 1 }}/>
    )
  };

  const slides = [
    {
      id: 1,
      image: slide1,
      title: 'Summer Collection',
      subtitle: 'Discover our new arrivals',
      cta: 'Shop Now',
    },
    {
      id: 2,
      image: slide3,
      title: 'Elegant Dresses',
      subtitle: 'Perfect for every occasion',
      cta: 'View Collection',
    },
    {
      id: 3,
      image: slide2,
      title: 'Limited Edition',
      subtitle: 'Exclusive designs for you',
      cta: 'Explore',
    },
  ];

  useEffect(() => {
    // Simple loading timeout
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <Box h={{ base: '300px', md: '500px' }} display="flex" alignItems="center" justifyContent="center">
        <Text>Loading...</Text>
      </Box>
    );
  }

  return (
    <Box position="relative" mb={8} overflow="hidden"
      sx={{
        '.slick-dots li.slick-active div': { opacity: '1 !important', transform: 'scale(1.2)' },
        '.slick-slide': { transition: 'opacity 1s ease !important' }
      }}
    >
      <Slider {...settings}>
        {slides.map((slide) => (
          <Box key={slide.id} position="relative" h={{ base: '300px', md: '500px' }}>
            <Image
              src={slide.image}
              alt={slide.title}
              w="100%"
              h="100%"
              objectFit="cover"
              filter="brightness(0.7)"
              fallback={<Box bg="gray.100" w="100%" h="100%"/>}
            />
            <Box position="absolute" top="50%" left="50%" transform="translate(-50%, -50%)"
                 textAlign="center" color="white" zIndex="1" px={4} w="100%">
              <Heading as="h2" size={{ base: 'xl', md: '2xl' }} mb={4} textShadow="0 2px 4px rgba(0,0,0,0.5)">
                {slide.title}
              </Heading>
              <Text fontSize={{ base: 'lg', md: 'xl' }} mb={6} textShadow="0 1px 3px rgba(0,0,0,0.5)">
                {slide.subtitle}
              </Text>
              <Button as={Link} to="/shop" colorScheme="blue" size="lg" px={8}>
                {slide.cta}
              </Button>
            </Box>
          </Box>
        ))}
      </Slider>
    </Box>
  );
};

export default HeroSlider;

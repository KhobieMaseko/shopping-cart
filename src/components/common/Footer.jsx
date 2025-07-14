import React from 'react';
import { Box, Flex, Text, Link, Stack, Icon, Image } from '@chakra-ui/react';
import { FaInstagram, FaTwitter, FaFacebook, FaPinterest } from 'react-icons/fa';
import logoImage from '@assets/images/sy-logo1.png';
import footerBg from '@assets/images/pexels-victor-koonoo-462525669-27911294.jpg';

const Footer = () => {
  return (
    <Box
      as="footer"
      bg="gray.800"
      color="white"
      py={12}
      mt={12}
      position="relative"
      overflow="hidden"
    >
      {/* Background Image */}
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        bgImage={`url(${footerBg})`}
        bgSize="cover"
        bgPosition="center"
        bgRepeat="no-repeat"
        filter="brightness(0.4)"
        zIndex={0}
      />

      {/* Content Container */}
      <Box
        position="relative"
        zIndex={1}
        maxW="1200px"
        mx="auto"
        px={6}
      >
        <Flex
          direction={{ base: 'column', md: 'row' }}
          justify="space-between"
          align={{ base: 'center', md: 'flex-start' }}
          gap={8}
        >
          {/* Logo and Description */}
          <Box textAlign={{ base: 'center', md: 'left' }}>
            <Image
              src={logoImage}
              alt="Siki Yola Boutique Logo"
              h="40px"
              w="auto"
              mb={4}
              mx={{ base: 'auto', md: '0' }}
            />
            <Text fontSize="sm" maxW="300px" textShadow="0 1px 3px rgba(0,0,0,0.5)">
              Premium women's fashion for every occasion. Discover elegance and style with our curated collections.
            </Text>
          </Box>

          {/* Navigation Links */}
          <Stack
            direction={{ base: 'column', sm: 'row' }}
            spacing={12}
            textAlign={{ base: 'center', sm: 'left' }}
          >
            <Box>
              <Text fontWeight="bold" mb={4} fontSize="lg" textShadow="0 1px 3px rgba(0,0,0,0.5)">
                Shop
              </Text>
              <Stack spacing={3}>
                <Link href="/shop" fontSize="sm" _hover={{ color: 'brand.300' }} textShadow="0 1px 2px rgba(0,0,0,0.5)">
                  New Arrivals
                </Link>
                <Link href="/shop" fontSize="sm" _hover={{ color: 'brand.300' }} textShadow="0 1px 2px rgba(0,0,0,0.5)">
                  Best Sellers
                </Link>
                <Link href="/shop" fontSize="sm" _hover={{ color: 'brand.300' }} textShadow="0 1px 2px rgba(0,0,0,0.5)">
                  Sale Items
                </Link>
                <Link href="/shop" fontSize="sm" _hover={{ color: 'brand.300' }} textShadow="0 1px 2px rgba(0,0,0,0.5)">
                  All Products
                </Link>
              </Stack>
            </Box>

            <Box>
              <Text fontWeight="bold" mb={4} fontSize="lg" textShadow="0 1px 3px rgba(0,0,0,0.5)">
                Help
              </Text>
              <Stack spacing={3}>
                <Link href="/contact" fontSize="sm" _hover={{ color: 'brand.300' }} textShadow="0 1px 2px rgba(0,0,0,0.5)">
                  Contact Us
                </Link>
                <Link href="#" fontSize="sm" _hover={{ color: 'brand.300' }} textShadow="0 1px 2px rgba(0,0,0,0.5)">
                  Shipping Info
                </Link>
                <Link href="#" fontSize="sm" _hover={{ color: 'brand.300' }} textShadow="0 1px 2px rgba(0,0,0,0.5)">
                  Returns & Exchanges
                </Link>
                <Link href="#" fontSize="sm" _hover={{ color: 'brand.300' }} textShadow="0 1px 2px rgba(0,0,0,0.5)">
                  FAQ
                </Link>
              </Stack>
            </Box>

            <Box>
              <Text fontWeight="bold" mb={4} fontSize="lg" textShadow="0 1px 3px rgba(0,0,0,0.5)">
                About
              </Text>
              <Stack spacing={3}>
                <Link href="#" fontSize="sm" _hover={{ color: 'brand.300' }} textShadow="0 1px 2px rgba(0,0,0,0.5)">
                  Our Story
                </Link>
                <Link href="#" fontSize="sm" _hover={{ color: 'brand.300' }} textShadow="0 1px 2px rgba(0,0,0,0.5)">
                  Sustainability
                </Link>
                <Link href="#" fontSize="sm" _hover={{ color: 'brand.300' }} textShadow="0 1px 2px rgba(0,0,0,0.5)">
                  Careers
                </Link>
                <Link href="#" fontSize="sm" _hover={{ color: 'brand.300' }} textShadow="0 1px 2px rgba(0,0,0,0.5)">
                  Blog
                </Link>
              </Stack>
            </Box>
          </Stack>

          {/* Social Links */}
          <Box textAlign={{ base: 'center', md: 'right' }}>
            <Text fontWeight="bold" mb={4} fontSize="lg" textShadow="0 1px 3px rgba(0,0,0,0.5)">
              Follow Us
            </Text>
            <Stack direction="row" spacing={4} justify={{ base: 'center', md: 'flex-end' }}>
              <Link href="#" aria-label="Instagram">
                <Icon as={FaInstagram} boxSize={5} _hover={{ color: 'brand.300' }} />
              </Link>
              <Link href="#" aria-label="Twitter">
                <Icon as={FaTwitter} boxSize={5} _hover={{ color: 'brand.300' }} />
              </Link>
              <Link href="#" aria-label="Facebook">
                <Icon as={FaFacebook} boxSize={5} _hover={{ color: 'brand.300' }} />
              </Link>
              <Link href="#" aria-label="Pinterest">
                <Icon as={FaPinterest} boxSize={5} _hover={{ color: 'brand.300' }} />
              </Link>
            </Stack>
            <Text mt={4} fontSize="sm" textShadow="0 1px 2px rgba(0,0,0,0.5)">
              Sign up for our newsletter
            </Text>
          </Box>
        </Flex>

        {/* Copyright */}
        <Text
          textAlign="center"
          mt={12}
          fontSize="sm"
          opacity="0.9"
          textShadow="0 1px 2px rgba(0,0,0,0.5)"
        >
          &copy; {new Date().getFullYear()} Siki Yola Boutique. All rights reserved.
        </Text>
      </Box>
    </Box>
  );
};

export default Footer;

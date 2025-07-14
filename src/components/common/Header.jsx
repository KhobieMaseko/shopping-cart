import React from 'react';
import { Flex, Box, Image, Button, IconButton, Badge } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { MoonIcon, SunIcon } from '@chakra-ui/icons';
import { FiShoppingCart } from 'react-icons/fi';
import { useTheme } from '@context/ThemeContext';
import { useCart } from '@context/CartContext';
import logoImage from '@assets/images/sy-logo1.png';

const Header = () => {
  const { darkMode, toggleTheme } = useTheme();
  const { cartCount } = useCart();

  return (
    <Flex
      as="header"
      align="center"
      justify="space-between"
      p={4}
      bg={darkMode ? 'gray.800' : 'white'}
      color={darkMode ? 'white' : 'gray.800'}
      boxShadow="md"
      position="sticky"
      top="0"
      zIndex="sticky"
    >
      {/* Logo */}
      <Link to="/">
        <Image
          src={logoImage}
          alt="Siki Yola Boutique Logo"
          h="50px"
          w="auto"
        />
      </Link>

      {/* Navigation Links */}
      <Flex align="center" gap={4}>
        <Link to="/">
          <Button
            variant="ghost"
            _hover={{ bg: darkMode ? 'gray.700' : 'gray.100' }}
          >
            Home
          </Button>
        </Link>
        <Link to="/contact">
          <Button
            variant="ghost"
            _hover={{ bg: darkMode ? 'gray.700' : 'gray.100' }}
          >
            Contact
          </Button>
        </Link>
        <Link to="/shop">
          <Button
            variant="ghost"
            _hover={{ bg: darkMode ? 'gray.700' : 'gray.100' }}
          >
            Shop
          </Button>
        </Link>

        {/* Theme Toggle */}
        <IconButton
          icon={darkMode ? <SunIcon /> : <MoonIcon />}
          onClick={toggleTheme}
          aria-label="Toggle theme"
          variant="ghost"
          _hover={{ bg: darkMode ? 'gray.700' : 'gray.100' }}
        />

        {/* Cart Button with Count */}
        <Link to="/cart">
          <Button
            leftIcon={<FiShoppingCart />}
            position="relative"
            fontWeight="bold"
            bg="teal.400"
            color="white"
            _hover={{ bg: "teal.500", transform: 'translateY(-2px)' }}
            _dark={{
              bg: "teal.300",
              color: "black",
              _hover: { bg: "teal.400", transform: 'translateY(-2px)' }
            }}
            transition="transform 0.2s"
          >
            Cart
            {cartCount > 0 && (
              <Badge
                ml={2}
                colorScheme="red"
                borderRadius="full"
                position="absolute"
                top="-1"
                right="-1"
                transform="translate(25%, -25%)"
              >
                {cartCount}
              </Badge>
            )}
          </Button>

        </Link>
      </Flex>
    </Flex>
  );
};

export default Header;

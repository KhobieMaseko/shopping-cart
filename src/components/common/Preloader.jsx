import React, { useState, useEffect } from 'react';
import { Box, Flex, Image } from '@chakra-ui/react';
import girlGif from '/src/assets/images/Girl.gif';

const Preloader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <Flex
      position="fixed"
      top="0"
      left="0"
      right="0"
      bottom="0"
      bg="black"
      zIndex="modal"
      justify="center"
      align="center"
    >
      <Image
        src={girlGif}
        alt="Loading..."
        maxW="200px"
        maxH="200px"
      />
    </Flex>
  );
};

export default Preloader;

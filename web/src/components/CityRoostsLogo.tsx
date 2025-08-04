import React from 'react';
import { Box, Typography } from '@mui/material';
import { keyframes } from '@mui/system';

interface CityRoostsLogoProps {
  height?: number;
  width?: number;
  showText?: boolean;
  variant?: 'light' | 'dark';
  onClick?: () => void;
  animated?: boolean;
}

// Animation keyframes
const floatAnimation = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
`;

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const logoGlow = keyframes`
  0%, 100% { 
    filter: drop-shadow(0 0 8px rgba(74, 144, 226, 0.3));
  }
  50% { 
    filter: drop-shadow(0 0 16px rgba(74, 144, 226, 0.6));
  }
`;

const CityRoostsLogo: React.FC<CityRoostsLogoProps> = ({
  height = 40,
  width,
  showText = false,
  variant = 'light',
  onClick,
  animated = false,
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.3s ease-in-out',
        animation: animated ? `${fadeInUp} 0.8s ease-out` : 'none',
        '&:hover': onClick ? {
          transform: 'scale(1.05)',
        } : {},
      }}
      onClick={onClick}
    >
      <Box
        component="img"
        src="/logo.png"
        alt="CityRoosts - Premium House Rentals"
        sx={{
          height: width ? 'auto' : height,
          width: width || 'auto',
          maxWidth: '100%',
          objectFit: 'contain',
          animation: animated ? `${floatAnimation} 3s ease-in-out infinite, ${logoGlow} 2s ease-in-out infinite` : 'none',
          filter: variant === 'light' 
            ? 'brightness(0) invert(1) drop-shadow(0 2px 4px rgba(0,0,0,0.1))' 
            : 'drop-shadow(0 2px 8px rgba(74, 144, 226, 0.3))',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            filter: variant === 'light' 
              ? 'brightness(0) invert(1) drop-shadow(0 4px 8px rgba(0,0,0,0.2))' 
              : 'drop-shadow(0 4px 12px rgba(74, 144, 226, 0.5))',
          },
        }}
      />
      {showText && (
        <Typography
          variant="h6"
          component="span"
          sx={{
            ml: 1.5,
            fontWeight: 700,
            color: variant === 'light' ? 'white' : '#4A90E2',
            fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
            letterSpacing: '0.5px',
            textShadow: variant === 'light' 
              ? '0 1px 2px rgba(0,0,0,0.3)' 
              : '0 1px 3px rgba(74, 144, 226, 0.3)',
            background: variant === 'dark' 
              ? 'linear-gradient(45deg, #4A90E2 30%, #63A4FF 90%)'
              : 'transparent',
            backgroundClip: variant === 'dark' ? 'text' : 'unset',
            WebkitBackgroundClip: variant === 'dark' ? 'text' : 'unset',
            WebkitTextFillColor: variant === 'dark' ? 'transparent' : 'inherit',
            animation: animated ? `${fadeInUp} 1s ease-out 0.3s both` : 'none',
          }}
        >
          CityRoosts
        </Typography>
      )}
    </Box>
  );
};

export default CityRoostsLogo;

/**
 * Logo Component for Todo App
 * 
 * This file demonstrates different ways to add logos to your React Native app.
 * You can use either emoji/text logos or image-based logos.
 */

import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

// Logo options for your Todo app

/**
 * Simple Emoji Logo Component
 * Easy to implement, no external files needed
 */
export const EmojiLogo: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <Text style={[styles.emojiLogo, { fontSize: size }]}>📝</Text>
);

/**
 * Text-based Logo Component
 * Uses styled text to create a logo
 */
export const TextLogo: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <View style={styles.textLogoContainer}>
    <Text style={[styles.textLogo, { fontSize: size }]}>Todo</Text>
    <Text style={[styles.textLogoAccent, { fontSize: size * 0.8 }]}>App</Text>
  </View>
);

/**
 * Image Logo Component
 * For when you have a custom logo image
 * 
 * To use this:
 * 1. Add your logo image to src/assets/ folder
 * 2. Import it: import LogoImage from '../assets/logo.png'
 * 3. Use: <ImageLogo source={LogoImage} />
 */
interface ImageLogoProps {
  source: any; // Image source
  size?: number;
}

export const ImageLogo: React.FC<ImageLogoProps> = ({ source, size = 40 }) => (
  <Image 
    source={source} 
    style={[styles.imageLogo, { width: size, height: size }]}
    resizeMode="contain"
  />
);

/**
 * Combined Logo with Icon and Text
 * Professional looking logo combination
 */
export const CombinedLogo: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <View style={styles.combinedLogoContainer}>
    <Text style={[styles.logoIcon, { fontSize: size * 1.2 }]}>✓</Text>
    <View style={styles.logoTextContainer}>
      <Text style={[styles.logoMainText, { fontSize: size }]}>Todo</Text>
      <Text style={[styles.logoSubText, { fontSize: size * 0.6 }]}>Master</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  // Emoji Logo Styles
  emojiLogo: {
    textAlign: 'center',
  },

  // Text Logo Styles
  textLogoContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  textLogo: {
    fontWeight: 'bold',
    color: '#fff',
    fontFamily: 'System', // You can change this to custom fonts
  },
  textLogoAccent: {
    fontWeight: '300',
    color: '#fff',
    opacity: 0.8,
    marginLeft: 2,
  },

  // Image Logo Styles
  imageLogo: {
    // Image styling is handled by props
  },

  // Combined Logo Styles
  combinedLogoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    color: '#fff',
    marginRight: 8,
    fontWeight: 'bold',
  },
  logoTextContainer: {
    flexDirection: 'column',
  },
  logoMainText: {
    color: '#fff',
    fontWeight: 'bold',
    lineHeight: 24,
  },
  logoSubText: {
    color: '#fff',
    opacity: 0.7,
    fontWeight: '300',
    lineHeight: 12,
    marginTop: -4,
  },
});

// Export individual styles if you want to use them directly
export const logoStyles = styles;

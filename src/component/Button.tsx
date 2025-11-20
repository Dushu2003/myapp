import React from 'react';
import { StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';
import { colors } from '../constants/colors';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: 'contained' | 'outlined' | 'text';
}

const Button: React.FC<ButtonProps> = ({ label, onPress, variant = 'contained' }) => {
  const getButtonStyle = (): ViewStyle => {
    switch (variant) {
      case 'outlined':
        return {
          backgroundColor: 'transparent',
          borderWidth: 2,
          borderColor: colors.primary,
        };
      case 'text':
        return {
          backgroundColor: 'transparent',
          elevation: 0,
        };
      default:
        return {
          backgroundColor: colors.primary,
        };
    }
  };

  const getTextStyle = (): TextStyle => {
    switch (variant) {
      case 'outlined':
        return {
          color: colors.primary,
        };
      case 'text':
        return {
          color: colors.primary,
        };
      default:
        return {
          color: '#fff',
        };
    }
  };

  return (
    <TouchableOpacity style={[styles.container, getButtonStyle()]} onPress={onPress}>
      <Text style={[styles.text, getTextStyle()]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    height: 30,
    width: 80
  },
  text: {
    fontSize: 13,
    fontWeight: '600',
  },
});

export default Button;

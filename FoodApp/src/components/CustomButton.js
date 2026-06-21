import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, SHADOWS } from '../utils/colors';

export const CustomButton = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  size = 'large',
}) => {
  const getVariantStyle = () => {
    switch (variant) {
      case 'secondary':
        return styles.secondaryButton;
      case 'outlined':
        return styles.outlinedButton;
      default:
        return styles.primaryButton;
    }
  };

  const getVariantTextStyle = () => {
    switch (variant) {
      case 'secondary':
        return styles.secondaryButtonText;
      case 'outlined':
        return styles.outlinedButtonText;
      default:
        return styles.primaryButtonText;
    }
  };

  const getSizeStyle = () => {
    switch (size) {
      case 'small':
        return styles.smallButton;
      case 'medium':
        return styles.mediumButton;
      default:
        return styles.largeButton;
    }
  };

  return (
    <TouchableOpacity
      style={[
        getVariantStyle(),
        getSizeStyle(),
        SHADOWS.small,
        (disabled || loading) && styles.disabledButton,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={COLORS.white} />
      ) : (
        <Text style={[getVariantTextStyle(), getSizeStyle()]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    fontFamily: 'System',
  },
  secondaryButton: {
    backgroundColor: COLORS.secondary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    fontFamily: 'System',
  },
  outlinedButton: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  outlinedButtonText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontFamily: 'System',
  },
  largeButton: {
    height: 50,
    paddingHorizontal: 24,
    fontSize: 16,
  },
  mediumButton: {
    height: 44,
    paddingHorizontal: 20,
    fontSize: 14,
  },
  smallButton: {
    height: 36,
    paddingHorizontal: 16,
    fontSize: 12,
  },
  disabledButton: {
    opacity: 0.5,
  },
});

import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

/**
 * Simple SearchBar (JS-only).
 * - Optional left/right icons
 * - Optional icon press handlers
 * - Pass any TextInput props through
 */
export function SearchBar({
  containerStyle,
  inputStyle,
  leftIcon,
  onPressLeft,
  rightIcon,
  onPressRight,
  placeholder = 'Search',
  placeholderTextColor = '#9CA3AF',
  ...textInputProps
}) {
  const Left = leftIcon ? (
    onPressLeft ? (
      <Pressable onPress={onPressLeft} style={styles.iconLeft} hitSlop={8}>
        {leftIcon}
      </Pressable>
    ) : (
      <View style={styles.iconLeft}>{leftIcon}</View>
    )
  ) : null;

  const Right = rightIcon ? (
    onPressRight ? (
      <Pressable onPress={onPressRight} style={styles.iconRight} hitSlop={8}>
        {rightIcon}
      </Pressable>
    ) : (
      <View style={styles.iconRight}>{rightIcon}</View>
    )
  ) : null;

  return (
    <View style={[styles.container, containerStyle]}>
      {Left}
      <TextInput
        style={[styles.input, inputStyle]}
        placeholder={placeholder}
        placeholderTextColor={placeholderTextColor}
        autoCapitalize="none"
        {...textInputProps}
      />
      {Right}
    </View>
  );
}

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    color: '#111827',
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
});


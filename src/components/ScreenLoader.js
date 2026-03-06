import React from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import { colors } from '../styles/colors';

export function ScreenLoader({ visible, text, useImage, imageSource }) {
  if (!visible) return null;

  return (
    <View style={styles.overlay} pointerEvents="auto">
      <View style={styles.card}>
        {useImage && imageSource ? (
          <Image
            source={imageSource}
            style={styles.image}
            resizeMode="contain"
          />
        ) : (
          <ActivityIndicator size="large" color={'#000'} />
        )}
        {text ? <Text style={styles.text}>{text}</Text> : null}
      </View>
    </View>
  );
}

export default ScreenLoader;

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    minWidth: 140,
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  image: {
    width: 64,
    height: 64,
  },
  text: {
    color: colors.text,
    fontWeight: '600',
    textAlign: 'center',
  },
});

import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenLoader } from './ScreenLoader';
import { colors } from '../styles/colors';

export function WrapperContainer({
  children,
  fullBleedBackground,
  loading = false,
  loadingText,
  useImageLoader = false,
  loaderImageSource,
  style,
  contentContainerStyle,
  backgroundColor,
  useSafeArea = true,
  statusBarStyle = 'dark-content',
  hideStatusBar = false,
}) {
  const insets = useSafeAreaInsets();

  const rootStyle = [
    styles.root,
    {
      backgroundColor: fullBleedBackground
        ? colors.transparent
        : backgroundColor ?? colors.background,
    },
    useSafeArea && {
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    },
    style,
  ];

  const showImageLoader = useImageLoader && !!loaderImageSource;

  return (
    <View style={styles.outer}>
      {fullBleedBackground ? (
        <View style={styles.fullBleed}>{fullBleedBackground}</View>
      ) : null}

      <View style={rootStyle}>
        <StatusBar
          barStyle={statusBarStyle}
          translucent
          backgroundColor="transparent"
          hidden={hideStatusBar}
        />

        <View
          style={[styles.content, contentContainerStyle]}
          pointerEvents={loading ? 'none' : 'auto'}
        >
          {children}
        </View>

        <ScreenLoader
          visible={loading}
          text={loadingText}
          useImage={showImageLoader}
          imageSource={loaderImageSource}
        />
      </View>
    </View>
  );
}

export default WrapperContainer;

const styles = StyleSheet.create({
  outer: {
    flex: 1,
  },
  fullBleed: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  root: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});


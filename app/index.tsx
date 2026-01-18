import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export default function Page() {
  return (
    <SafeAreaView style={styles.container}>
      <WebView
        source={{ uri: 'https://dev-design-ui--shailenders690.replit.app' }}
        javaScriptEnabled
        domStorageEnabled
        startInLoadingState
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});

import { StatusBar, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <Text style={styles.eyebrow}>CAMERALENS</Text>
        <Text style={styles.title}>Your next idea, in focus.</Text>
        <Text style={styles.subtitle}>React Native app connected to a Go-powered project.</Text>
        <View style={styles.status}>
          <View style={styles.indicator} />
          <Text style={styles.statusText}>API endpoint ready at /healthz</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#f5f7f4',
    padding: 28,
  },
  content: {
    gap: 16,
  },
  eyebrow: {
    color: '#42745d',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.6,
  },
  title: {
    maxWidth: 340,
    color: '#1b2922',
    fontSize: 38,
    fontWeight: '700',
    lineHeight: 44,
  },
  subtitle: {
    maxWidth: 340,
    color: '#647168',
    fontSize: 16,
    lineHeight: 24,
  },
  status: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#d9e3dc',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4b9b70',
  },
  statusText: {
    color: '#35443a',
    fontSize: 13,
    fontWeight: '600',
  },
});
import { StyleSheet } from 'react-native';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';

import { Text as RNText, View as RNView } from 'react-native';

export default function TabOneScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab One</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

      {/* NativeWind Test Section */}
      <RNView className="bg-blue-500 p-6 rounded-2xl shadow-lg mt-4 items-center">
        <RNText className="text-white text-xl font-bold">
          NativeWind v5
        </RNText>
        <RNText className="text-blue-100 mt-2">
          Tailwind classes are ACTIVE!
        </RNText>
      </RNView>

      <EditScreenInfo path="app/(tabs)/index.tsx" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});

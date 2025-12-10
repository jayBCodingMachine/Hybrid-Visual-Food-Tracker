import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import { DatabaseProvider } from '@nozbe/watermelondb/DatabaseProvider';
import { database } from './src/database';
import Search from './src/components/Search';
import Component from './src/database/model/Component';

export default function App() {
  return (
    <DatabaseProvider database={database}>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Search onSelect={(item: Component) => console.log('Selected:', item.name)} />
        </View>
        <StatusBar style="auto" />
      </SafeAreaView>
    </DatabaseProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: 50,
  }
});

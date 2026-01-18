
import ThemedButton from '@/presentation/shared/ThemedButton';
import { Alert, Button } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const AlertsScreen = () => {

  const createAlert = () => {
    Alert.alert('Alerta', 'Mi Alerta', [{
      text: 'Cancel',
      onPress: () => console.log('Cancel Pressed'),
      style: 'cancel',
    },
     {text: 'OK', onPress: () => console.log('OK Pressed')},
  ])
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ThemedButton 
          onPress={createAlert}
        >
          Alert
        </ThemedButton>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};
export default AlertsScreen;

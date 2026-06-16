import type { Theme } from '@react-navigation/native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { AuthNavigator } from './AppNavigator';
import { TabNavigator } from './TabNavigator';
import CompanySetupScreen from '../screens/company/CompanySetupScreen';

const SetupStack = createNativeStackNavigator();

function SetupNavigator() {
  return (
    <SetupStack.Navigator screenOptions={{ headerShown: false }}>
      <SetupStack.Screen name="CompanySetup" component={CompanySetupScreen} />
    </SetupStack.Navigator>
  );
}

export function AppNavigator({ theme }: { theme?: Theme }) {
  const { state } = useApp();

  return (
    <NavigationContainer theme={theme}>
      {!state.isAuthenticated ? (
        <AuthNavigator />
      ) : !state.company ? (
        <SetupNavigator />
      ) : (
        <TabNavigator />
      )}
    </NavigationContainer>
  );
}

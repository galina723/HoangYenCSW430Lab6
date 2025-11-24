import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TransactionScreen from '../screens/transaction/TransactionScreen';
import DetailTransactionScreen from '../screens/transaction/DetailTransactionScreen';
const TransactionNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenOptions={{
        animation: 'none',
        headerShown: false,
      }}
      initialRouteName="TransactionScreen"
    >
      <Stack.Screen name="TransactionScreen" component={TransactionScreen} />
      <Stack.Screen
        name="DetailTransactionScreen"
        component={DetailTransactionScreen}
      />
    </Stack.Navigator>
  );
};

export default TransactionNavigator;

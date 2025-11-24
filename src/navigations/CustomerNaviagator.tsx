import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CustomerScreen from '../screens/customer/CustomerScreen';
import AddCustomerScreen from '../screens/customer/AddCustomerScreen';
const CustomerNavigator = () => {
  const Stack = createNativeStackNavigator();

  return (
    <Stack.Navigator
      screenOptions={{
        animation: 'none',
        headerShown: false,
      }}
      initialRouteName="CustomerScreen"
    >
      <Stack.Screen name="CustomerScreen" component={CustomerScreen} />
      <Stack.Screen name="AddCustomerScreen" component={AddCustomerScreen} />
    </Stack.Navigator>
  );
};

export default CustomerNavigator;

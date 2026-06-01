import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer} from '@react-navigation/native';
import Login from '../screens/login';
import Signup from '../screens/signup';
import VerifyOTP from '../screens/verifyOTP';
import { useSelector } from 'react-redux';
import Profile from '../screens/profile';

const Stack = createNativeStackNavigator();

const UserNavigation = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="Profile"
    >
      <Stack.Screen name="Profile" component={Profile} />
    </Stack.Navigator>
  );
};

const AuthNavigation = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="Login"
    >
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="VerifyOTP" component={VerifyOTP} />
    </Stack.Navigator>
  );
};

const RootStack = () => {
  const state = useSelector((state: any) => state.auth);

  console.log('state', state);
  return (
    <NavigationContainer>
        { state.loginUser ? <UserNavigation /> : <AuthNavigation /> }
    </NavigationContainer>
  );
};

export default RootStack;
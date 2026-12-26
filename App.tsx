import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, useEffect } from 'react-native';
import { checkAlarms } from './utils/alarmEngine'; // Import the engine

import ClockScreen from './screens/ClockScreen';
import AlarmScreen from './screens/AlarmScreen';
import StopwatchScreen from './screens/StopwatchScreen';
import TimerScreen from './screens/TimerScreen';
import AddAlarmScreen from './screens/AddAlarmScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  
  // Start the alarm engine when the app opens
  useEffect(() => {
    const interval = setInterval(checkAlarms, 60000); // Check every 60 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: { backgroundColor: '#000', borderTopColor: '#333' },
          tabBarActiveTintColor: '#FF9F0A',
          tabBarInactiveTintColor: '#8E8E93',
          headerShown: false,
        }}
      >
        <Tab.Screen name="World Clock" component={ClockScreen} />
        <Tab.Screen name="Alarm" component={AlarmScreen} />
        <Tab.Screen name="Stopwatch" component={StopwatchScreen} />
        <Tab.Screen name="Timer" component={TimerScreen} />
        <Tab.Screen name="AddAlarm" component={AddAlarmScreen} options={{ tabBarButton: () => null }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

import { View, Text } from 'react-native';
import { useEffect, useState } from 'react';

export default function ClockScreen() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <View className="flex-1 bg-black items-center justify-center">
      <Text className="text-white text-8xl font-thin tracking-tighter">
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </Text>
    </View>
  );
}

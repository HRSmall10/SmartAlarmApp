import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';

export default function StopwatchScreen() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (isRunning) {
      const startTime = Date.now() - time;
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTime);
      }, 10);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  const handleLap = () => {
    setLaps([time, ...laps]);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  return (
    <View className="flex-1 bg-black pt-12 px-4">
      {/* Timer Display */}
      <View className="items-center justify-center flex-1">
        <Text className="text-white text-7xl font-thin tracking-tighter">
          {formatTime(time)}
        </Text>
      </View>

      {/* Laps List */}
      <FlatList
        data={laps}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View className="flex-row justify-between py-2 border-b border-gray-800">
            <Text className="text-gray-400">Lap {laps.length - index}</Text>
            <Text className="text-white">{formatTime(item)}</Text>
          </View>
        )}
        className="mb-8"
      />

      {/* Controls */}
      <View className="flex-row justify-around mb-8">
        <TouchableOpacity 
          onPress={isRunning ? handleLap : handleReset}
          className={`w-20 h-20 rounded-full items-center justify-center ${isRunning ? 'bg-gray-800' : 'bg-gray-800'}`}
        >
          <Text className="text-white font-medium">{isRunning ? 'Lap' : 'Reset'}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => setIsRunning(!isRunning)}
          className={`w-20 h-20 rounded-full items-center justify-center ${isRunning ? 'bg-red-500' : 'bg-green-500'}`}
        >
          <Text className="text-white font-medium">{isRunning ? 'Stop' : 'Start'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

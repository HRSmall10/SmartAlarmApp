import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

export default function TimerScreen() {
  const [duration, setDuration] = useState(300); // Default 5 minutes in seconds
  const [timeLeft, setTimeLeft] = useState(300);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      alert("Time's up!");
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const circumference = 2 * Math.PI * 120; // Radius is 120
  const strokeDashoffset = circumference - (timeLeft / duration) * circumference;

  const setPreset = (mins: number) => {
    const seconds = mins * 60;
    setDuration(seconds);
    setTimeLeft(seconds);
    setIsRunning(false);
  };

  return (
    <View className="flex-1 bg-black pt-12 items-center">
      <Text className="text-white text-3xl font-bold mb-8">Timer</Text>

      {/* Circular Progress Ring */}
      <View className="items-center justify-center mb-8">
        <Svg height="280" width="280" viewBox="0 0 280 280">
          {/* Background Circle */}
          <Circle
            cx="140"
            cy="140"
            r="120"
            stroke="#333"
            strokeWidth="10"
            fill="transparent"
          />
          {/* Progress Circle */}
          <Circle
            cx="140"
            cy="140"
            r="120"
            stroke="#FF9F0A"
            strokeWidth="10"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            rotation="-90"
            origin="140, 140"
          />
        </Svg>
        <Text className="text-white text-6xl font-thin absolute">
          {formatTime(timeLeft)}
        </Text>
      </View>

      {/* Presets */}
      <View className="flex-row space-x-4 mb-8">
        {[5, 10, 15].map((min) => (
          <TouchableOpacity 
            key={min} 
            onPress={() => setPreset(min)}
            className="bg-gray-800 px-4 py-2 rounded-lg"
          >
            <Text className="text-white">{min}m</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Controls */}
      <View className="flex-row space-x-8">
        <TouchableOpacity 
          onPress={() => {
            setIsRunning(false);
            setTimeLeft(duration);
          }}
          className="w-16 h-16 bg-gray-800 rounded-full items-center justify-center"
        >
          <Text className="text-white font-medium">Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => setIsRunning(!isRunning)}
          className={`w-16 h-16 rounded-full items-center justify-center ${isRunning ? 'bg-yellow-500' : 'bg-green-500'}`}
        >
          <Text className="text-white font-medium">{isRunning ? 'Pause' : 'Start'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

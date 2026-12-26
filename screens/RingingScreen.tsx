import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import useAlarmStore from '../store/alarmStore';
import { stopAlarmSound, snoozeAlarm } from '../utils/alarmEngine';
export default function RingingScreen() {
  const { activeAlarm, setActiveAlarm } = useAlarmStore();

  const handleStop = () => {
    stopAlarmSound();
  };

  const handleSnooze = () => {
    if (activeAlarm) {
      snoozeAlarm(activeAlarm); // This triggers the 5-minute delay logic
    }
  };
  if (!activeAlarm) return null;

  return (
    <Modal visible={!!activeAlarm} animationType="slide" transparent={false}>
      <View className="flex-1 bg-black items-center justify-center">
        <Text className="text-white text-8xl font-thin mb-4">
          {activeAlarm?.time}
        </Text>
        <Text className="text-orange-500 text-3xl font-bold mb-12">
          {activeAlarm?.label}
        </Text>

        <View className="flex-row space-x-8">
          <TouchableOpacity 
            onPress={handleSnooze}
            className="w-32 h-32 bg-gray-800 rounded-full items-center justify-center"
          >
            <Text className="text-white text-lg font-medium">Snooze</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={handleStop}
            className="w-32 h-32 bg-orange-500 rounded-full items-center justify-center"
          >
            <Text className="text-white text-lg font-bold">Stop</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

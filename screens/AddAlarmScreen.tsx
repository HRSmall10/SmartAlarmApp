import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Switch } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useNavigation } from '@react-navigation/native';
import useAlarmStore from '../store/alarmStore';

export default function AddAlarmScreen() {
  const navigation = useNavigation();
  const addAlarm = useAlarmStore((state) => state.addAlarm);
  
  // State for the two types of dates
  const [selectedDates, setSelectedDates] = useState<{[key: string]: any}>({});
  const [exceptionDates, setExceptionDates] = useState<{[key: string]: any}>({});
  
  // Toggle to switch between "Setting Active Days" and "Skipping Holidays"
  const [isExceptionMode, setIsExceptionMode] = useState(false);

  const handleDayPress = (day: any) => {
    const dateKey = day.dateString;
    
    if (isExceptionMode) {
      // Logic for Exception Dates (Red)
      const updated = { ...exceptionDates };
      if (updated[dateKey]) {
        delete updated[dateKey];
      } else {
        updated[dateKey] = { selected: true, selectedColor: '#FF453A' }; // Apple Red
      }
      setExceptionDates(updated);
    } else {
      // Logic for Active Dates (Orange)
      const updated = { ...selectedDates };
      if (updated[dateKey]) {
        delete updated[dateKey];
      } else {
        updated[dateKey] = { selected: true, selectedColor: '#FF9F0A' }; // Apple Orange
      }
      setSelectedDates(updated);
    }
  };

  const handleSave = () => {
    addAlarm({
      time: '09:00', // Placeholder time for now
      label: 'Custom Alarm',
      isEnabled: true,
      skipToday: false,
      selectedDates: Object.keys(selectedDates),
      exceptionDates: Object.keys(exceptionDates),
    });
    navigation.goBack();
  };

  return (
    <View className="flex-1 bg-black pt-12 px-4">
      <Text className="text-white text-3xl font-bold mb-6">New Alarm</Text>
      
      {/* Mode Toggle UI */}
      <View className="flex-row items-center justify-between mb-4 bg-gray-900 p-3 rounded-xl">
        <Text className="text-white font-medium">
          {isExceptionMode ? 'Skipping Holidays (Red)' : 'Setting Active Days (Orange)'}
        </Text>
        <Switch
          value={isExceptionMode}
          onValueChange={setIsExceptionMode}
          trackColor={{ false: '#333', true: '#FF453A' }}
          thumbColor="#FFF"
        />
      </View>

      <Calendar
        onDayPress={handleDayPress}
        markedDates={{...selectedDates, ...exceptionDates}}
        theme={{
          backgroundColor: '#000',
          calendarBackground: '#000',
          textSectionTitleColor: '#fff',
          selectedDayBackgroundColor: isExceptionMode ? '#FF453A' : '#FF9F0A',
          selectedDayTextColor: '#000',
          todayTextColor: '#FF9F0A',
          dayTextColor: '#fff',
          textDisabledColor: '#333',
          arrowColor: '#FF9F0A',
        }}
      />

      <TouchableOpacity 
        onPress={handleSave}
        className="bg-orange-500 p-4 rounded-full mt-8 items-center"
      >
        <Text className="text-white font-bold text-lg">Save Alarm</Text>
      </TouchableOpacity>
    </View>
  );
}

import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useNavigation } from '@react-navigation/native';
import useAlarmStore from '../store/alarmStore';

export default function AddAlarmScreen() {
  const navigation = useNavigation();
  const addAlarm = useAlarmStore((state) => state.addAlarm);
  const [selectedDates, setSelectedDates] = useState<{[key: string]: any}>({});

  const handleDayPress = (day: any) => {
    const dateKey = day.dateString;
    const updatedDates = { ...selectedDates };
    
    if (updatedDates[dateKey]) {
      delete updatedDates[dateKey];
    } else {
      updatedDates[dateKey] = { selected: true, selectedColor: '#FF9F0A' };
    }
    setSelectedDates(updatedDates);
  };

  const handleSave = () => {
    // For now, we'll just save a placeholder alarm with the first selected date
    const firstDate = Object.keys(selectedDates)[0] || 'No date';
    addAlarm({
      time: '09:00', // Placeholder time
      label: `Alarm on ${firstDate}`,
      isEnabled: true,
      skipToday: false,
    });
    navigation.goBack();
  };

  return (
    <View className="flex-1 bg-black pt-12 px-4">
      <Text className="text-white text-3xl font-bold mb-6">New Alarm</Text>
      
      <Text className="text-gray-400 mb-2">Select Dates:</Text>
      <Calendar
        onDayPress={handleDayPress}
        markedDates={selectedDates}
        theme={{
          backgroundColor: '#000',
          calendarBackground: '#000',
          textSectionTitleColor: '#fff',
          selectedDayBackgroundColor: '#FF9F0A',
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
            {/* Floating Add Button */}
      <TouchableOpacity 
        onPress={() => navigation.navigate('AddAlarm')}
        className="absolute bottom-8 right-8 bg-orange-500 w-16 h-16 rounded-full items-center justify-center shadow-lg"
      >
        <Text className="text-white text-3xl font-bold">+</Text>
      </TouchableOpacity>
    </View>
  );
}
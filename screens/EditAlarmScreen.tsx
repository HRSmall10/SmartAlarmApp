import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Switch, TextInput } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useNavigation, useRoute } from '@react-navigation/native';
import useAlarmStore from '../store/alarmStore';

export default function EditAlarmScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { id } = route.params as { id: string }; // Get the ID of the alarm we are editing
  
  const { alarms, updateAlarm } = useAlarmStore();
  const alarm = alarms.find((a) => a.id === id);

  const [time, setTime] = useState(alarm?.time || '09:00');
  const [label, setLabel] = useState(alarm?.label || '');
  const [selectedDates, setSelectedDates] = useState<{[key: string]: any}>({});
  const [exceptionDates, setExceptionDates] = useState<{[key: string]: any}>({});
  const [isExceptionMode, setIsExceptionMode] = useState(false);

  // Pre-fill the calendar marked dates when the screen loads
  useEffect(() => {
    if (alarm) {
      const sel = {};
      alarm.selectedDates.forEach(d => sel[d] = { selected: true, selectedColor: '#FF9F0A' });
      setSelectedDates(sel);

      const exc = {};
      alarm.exceptionDates.forEach(d => exc[d] = { selected: true, selectedColor: '#FF453A' });
      setExceptionDates(exc);
    }
  }, [alarm]);

  const handleDayPress = (day: any) => {
    const dateKey = day.dateString;
    if (isExceptionMode) {
      const updated = { ...exceptionDates };
      if (updated[dateKey]) delete updated[dateKey];
      else updated[dateKey] = { selected: true, selectedColor: '#FF453A' };
      setExceptionDates(updated);
    } else {
      const updated = { ...selectedDates };
      if (updated[dateKey]) delete updated[dateKey];
      else updated[dateKey] = { selected: true, selectedColor: '#FF9F0A' };
      setSelectedDates(updated);
    }
  };

  const handleSave = () => {
    updateAlarm(id, {
      time,
      label,
      selectedDates: Object.keys(selectedDates),
      exceptionDates: Object.keys(exceptionDates),
    });
    navigation.goBack();
  };

  if (!alarm) return <View className="flex-1 bg-black items-center justify-center"><Text className="text-white">Alarm not found</Text></View>;

  return (
    <View className="flex-1 bg-black pt-12 px-4">
      <Text className="text-white text-3xl font-bold mb-6">Edit Alarm</Text>
      
      {/* Time Input */}
      <TextInput 
        value={time}
        onChangeText={setTime}
        className="bg-gray-900 text-white text-4xl p-4 rounded-xl mb-4 text-center"
        placeholder="00:00"
        keyboardType="numbers-and-punctuation"
      />

      {/* Label Input */}
      <TextInput 
        value={label}
        onChangeText={setLabel}
        className="bg-gray-900 text-white text-lg p-4 rounded-xl mb-6"
        placeholder="Label (e.g., Work)"
      />

      {/* Mode Toggle */}
      <View className="flex-row items-center justify-between mb-4 bg-gray-900 p-3 rounded-xl">
        <Text className="text-white font-medium">{isExceptionMode ? 'Skipping Holidays' : 'Setting Active Days'}</Text>
        <Switch value={isExceptionMode} onValueChange={setIsExceptionMode} trackColor={{ false: '#333', true: '#FF453A' }} />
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

      <TouchableOpacity onPress={handleSave} className="bg-orange-500 p-4 rounded-full mt-8 items-center">
        <Text className="text-white font-bold text-lg">Save Changes</Text>
      </TouchableOpacity>
    </View>
  );
}

import React from 'react';
import { View, Text, Switch, TouchableOpacity, FlatList } from 'react-native';
import useAlarmStore from '../store/alarmStore';
import { useNavigation } from '@react-navigation/native';

interface Alarm {
  id: string;
  time: string;
  label: string;
  isEnabled: boolean;
  skipToday: boolean;
  selectedDates: string[];
  exceptionDates: string[];
}

export default function AlarmScreen() {
  const navigation = useNavigation();
  const { alarms, toggleAlarm, skipToday } = useAlarmStore();

  const renderAlarm = ({ item }: { item: Alarm }) => (
    <View className="flex-row items-center justify-between p-4 border-b border-gray-800">
      <View className="flex-1">
        <Text className={`text-4xl font-light ${item.skipToday ? 'text-gray-500 line-through' : 'text-white'}`}>
          {item.time}
        </Text>
        <Text className="text-gray-400 text-sm">{item.label}</Text>
        
        {/* Show details about dates */}
        <View className="flex-row mt-1 space-x-2">
          {item.selectedDates.length > 0 && (
            <Text className="text-orange-500 text-xs">{item.selectedDates.length} active days</Text>
          )}
          {item.exceptionDates.length > 0 && (
            <Text className="text-red-500 text-xs">• {item.exceptionDates.length} skipped</Text>
          )}
        </View>

        {/* The "Spouse Saver" Toggle */}
        <TouchableOpacity onPress={() => skipToday(item.id)} className="mt-2 flex-row items-center">
          <Text className={`text-xs ${item.skipToday ? 'text-orange-500' : 'text-gray-600'}`}>
            {item.skipToday ? 'Skipped for today' : 'Skip today'}
          </Text>
        </TouchableOpacity>
      </View>
      
      <Switch
        value={item.isEnabled}
        onValueChange={() => toggleAlarm(item.id)}
        trackColor={{ false: '#333', true: '#FF9F0A' }}
        thumbColor={item.isEnabled ? '#FFF' : '#666'}
      />
    </View>
  );

  return (
    <View className="flex-1 bg-black pt-12">
      <Text className="text-white text-3xl font-bold px-4 mb-4">Alarms</Text>
      <FlatList
        data={alarms}
        renderItem={renderAlarm}
        keyExtractor={(item) => item.id}
      />
      
      {/* Floating Add Button */}
      <TouchableOpacity 
        onPress={() => navigation.navigate('AddAlarm' as never)}
        className="absolute bottom-8 right-8 bg-orange-500 w-16 h-16 rounded-full items-center justify-center shadow-lg"
      >
        <Text className="text-white text-3xl font-bold">+</Text>
      </TouchableOpacity>
    </View>
  );
}

import { Audio } from 'expo-av';
import useAlarmStore from '../store/alarmStore';

let currentSound: any = null; // Keeps track of the playing sound instance

// Make sure these filenames match exactly what you put in your assets folder!
const ALARM_SOUNDS = [
  require('../assets/alarm_1.mp3'), 
  require('../assets/alarm_2.mp3'),
  require('../assets/alarm_3.mp3'),
];

export const checkAlarms = async () => {
  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  const todayString = now.toISOString().split('T')[0];

  const { alarms, skipToday, setActiveAlarm } = useAlarmStore.getState();

  for (const alarm of alarms) {
    if (!alarm.isEnabled || alarm.skipToday) continue;

    if (alarm.time === currentTime) {
      // Check Exceptions (Holidays)
      if (alarm.exceptionDates.includes(todayString)) continue;
      
      // Check Specific Dates
      if (alarm.selectedDates.length > 0 && !alarm.selectedDates.includes(todayString)) continue;

      // Trigger the alarm
      await triggerAlarm(alarm);
      setActiveAlarm(alarm); // Tell the UI to show the Ringing Screen!
      break; // Only ring one at a time
    }
  }
};

const triggerAlarm = async (alarm: any) => {
  if (currentSound) return; // Don't start if already playing

  try {
    const randomIndex = Math.floor(Math.random() * ALARM_SOUNDS.length);
    const { sound } = await Audio.Sound.createAsync(
      ALARM_SOUNDS[randomIndex],
      { shouldPlay: true, isLooping: true, volume: 1.0 }
    );
    currentSound = sound;
  } catch (error) {
    console.error('Error playing sound:', error);
  }
};

// Exported function for the "Stop" button to call
export const stopAlarmSound = async () => {
  if (currentSound) {
    await currentSound.stopAsync();
    await currentSound.unloadAsync();
    currentSound = null;
  }
  useAlarmStore.getState().setActiveAlarm(null); // Hide the screen
// Function to handle snoozing
export const snoozeAlarm = async (originalAlarm: any) => {
  // Stop the current sound first
  if (currentSound) {
    await currentSound.stopAsync();
    await currentSound.unloadAsync();
    currentSound = null;
  }

  // Calculate snooze time (5 minutes from now)
  const now = new Date();
  const snoozeTime = new Date(now.getTime() + 5 * 60000); 
  const snoozeTimeString = `${snoozeTime.getHours().toString().padStart(2, '0')}:${snoozeTime.getMinutes().toString().padStart(2, '0')}`;
  
  console.log(`⏰ Snoozed until ${snoozeTimeString}`);

  // Create a temporary "Snoozed" alarm in the store
  const { addAlarm } = useAlarmStore.getState();
  
  addAlarm({
    time: snoozeTimeString,
    label: `${originalAlarm.label} (Snooze)`,
    isEnabled: true,
    skipToday: false,
    selectedDates: [], // Snooze only happens once today
    exceptionDates: [],
  });

  useAlarmStore.getState().setActiveAlarm(null);
};
};

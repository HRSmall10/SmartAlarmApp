import useAlarmStore from '../store/alarmStore';

export const checkAlarms = () => {
  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  const todayString = now.toISOString().split('T')[0]; // YYYY-MM-DD

  const { alarms, skipToday } = useAlarmStore.getState();

  alarms.forEach(alarm => {
    if (!alarm.isEnabled || alarm.skipToday) return;

    // Check if it's the right time
    if (alarm.time === currentTime) {
      // Check if today is an exception (Holiday)
      if (alarm.exceptionDates.includes(todayString)) {
        console.log(`Skipping alarm ${alarm.label} due to holiday exception.`);
        return;
      }

      // If using specific dates, check if today is one of them
      if (alarm.selectedDates.length > 0 && !alarm.selectedDates.includes(todayString)) {
        return;
      }

      // If all checks pass, trigger the alarm!
      triggerAlarm(alarm);
    }
  });
};

const triggerAlarm = (alarm: any) => {
  console.log(`🔔 ALARM RINGING: ${alarm.label}`);
  alert(`Time for: ${alarm.label}`);
  
  // Automatically skip today after it rings once to prevent looping
  skipToday(alarm.id);
};

import { create } from 'zustand';


interface Alarm {
  id: string;
  time: string;
  label: string;
  isEnabled: boolean;
  skipToday: boolean;
  selectedDates: string[]; // Dates the alarm should ring
  exceptionDates: string[]; // Dates to skip (e.g., holidays)
}

interface AlarmState {
  alarms: Alarm[];
  toggleAlarm: (id: string) => void;
  skipToday: (id: string) => void;
  addAlarm: (newAlarm: Omit<Alarm, 'id'>) => void;
activeAlarm: any | null; // Add this
setActiveAlarm: (alarm: any | null) => void; // Add this
}

const useAlarmStore = create<AlarmState>((set) => ({
  alarms: [activeAlarm: null,
setActiveAlarm: (alarm) => set({ activeAlarm: alarm }),
    { 
      id: '1', 
      time: '07:00', 
      label: 'Work', 
      isEnabled: true, 
      skipToday: false,
      selectedDates: [],
      exceptionDates: []
    },
    { 
      id: '2', 
      time: '08:30', 
      label: 'Gym', 
      isEnabled: false, 
      skipToday: false,
      selectedDates: [],
      exceptionDates: []
    },
  ],
  toggleAlarm: (id) => set((state) => ({
    alarms: state.alarms.map((alarm) =>
      alarm.id === id ? { ...alarm, isEnabled: !alarm.isEnabled } : alarm
    ),
  })),
  skipToday: (id) => set((state) => ({
    alarms: state.alarms.map((alarm) =>
      alarm.id === id ? { ...alarm, skipToday: !alarm.skipToday } : alarm
    ),
  })),
  addAlarm: (newAlarm) => set((state) => ({
    alarms: [...state.alarms, { ...newAlarm, id: Date.now().toString() }],
  })),
}));

export default useAlarmStore;

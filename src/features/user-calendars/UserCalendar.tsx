import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

interface CalendarEvent { id: string; title: string; date: string; time: string; description?: string; }
interface Calendar { id: string; name: string; color: string; events: CalendarEvent[]; }

export function UserCalendar() {
  const [calendars, setCalendars] = useState<Calendar[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const eventsForDate = calendars.flatMap(c => c.events.filter(e => e.date === selectedDate));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Calendars</Text>
      <FlatList
        data={eventsForDate}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.event}>
            <Text style={styles.eventTime}>{item.time}</Text>
            <Text style={styles.eventTitle}>{item.title}</Text>
            {item.description && <Text style={styles.eventDesc}>{item.description}</Text>}
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No events for this date</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  event: { padding: 12, backgroundColor: '#f0f7ff', borderRadius: 8, marginBottom: 8 },
  eventTime: { fontSize: 12, color: '#666' },
  eventTitle: { fontSize: 16, fontWeight: '600', marginTop: 4 },
  eventDesc: { fontSize: 14, color: '#888', marginTop: 4 },
  empty: { textAlign: 'center', color: '#999', marginTop: 40 },
});

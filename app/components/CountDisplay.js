import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function CountDisplay({ count, time }) {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.countSection}>
          <Icon name="counter" size={24} color="#4cc9f0" />
          <Text style={styles.countLabel}>Sit-Ups</Text>
          <Text style={styles.countValue}>{count}</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.timeSection}>
          <Icon name="timer" size={24} color="#4cc9f0" />
          <Text style={styles.timeLabel}>Time</Text>
          <Text style={styles.timeValue}>{formatTime(time)}</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.rateSection}>
          <Icon name="speedometer" size={24} color="#4cc9f0" />
          <Text style={styles.rateLabel}>Rate</Text>
          <Text style={styles.rateValue}>
            {time > 0 ? (count / (time / 60)).toFixed(1) : '0.0'}
          </Text>
          <Text style={styles.rateUnit}>/min</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  countSection: {
    alignItems: 'center',
    flex: 1,
  },
  timeSection: {
    alignItems: 'center',
    flex: 1,
  },
  rateSection: {
    alignItems: 'center',
    flex: 1,
  },
  countLabel: {
    color: '#b0b0d0',
    fontSize: 12,
    marginTop: 5,
  },
  timeLabel: {
    color: '#b0b0d0',
    fontSize: 12,
    marginTop: 5,
  },
  rateLabel: {
    color: '#b0b0d0',
    fontSize: 12,
    marginTop: 5,
  },
  countValue: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 5,
  },
  timeValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 5,
  },
  rateValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 5,
  },
  rateUnit: {
    color: '#b0b0d0',
    fontSize: 10,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
});
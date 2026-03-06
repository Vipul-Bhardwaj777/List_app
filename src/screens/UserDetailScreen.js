import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { WrapperContainer } from '../components';

export default function UserDetailScreen({ route, navigation }) {
  console.log('route', route);
  const user = route?.params?.user;

  if (!user) {
    return (
      <WrapperContainer>
        <View style={styles.container}>
          <Text style={styles.title}>User not found</Text>
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </Pressable>
        </View>
      </WrapperContainer>
    );
  }

  const { name, email, phone, address } = user;

  const addressLine = address
    ? [address.street, address.suite, address.city, address.zipcode]
        .filter(Boolean)
        .join(', ')
    : 'N/A';

  return (
    <WrapperContainer>
      <View style={styles.container}>
        <Text style={styles.title}>{name}</Text>

        <View style={styles.section}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{email}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Phone</Text>
          <Text style={styles.value}>{phone}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Address</Text>
          <Text style={styles.value}>{addressLine}</Text>
        </View>

        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>Back</Text>
        </Pressable>
      </View>
    </WrapperContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  section: {
    gap: 4,
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  backButton: {
    marginTop: 24,
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#111827',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

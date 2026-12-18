import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView
} from 'react-native';

// Reusable Button Component
function AppButton({ title, onPress, color = '#2563EB' }) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color }]}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

// Reusable Header Component
function Header({ title }) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>{title}</Text>
      <Text style={styles.headerSubtitle}>MEGSYRA INTERN COMPANION</Text>
    </View>
  );
}

// Reusable Card Component
function InfoCard({ title, description }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDescription}>{description}</Text>
    </View>
  );
}

// Main Application
export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {screen === 'welcome' && (
          <View style={styles.center}>
            <Text style={styles.logo}>MEGSYRA</Text>
            <Text style={styles.heading}>Welcome Intern!</Text>
            <Text style={styles.description}>
              Manage your internship tasks, projects and updates
              in one place.
            </Text>
            <AppButton
              title="Get Started"
              onPress={() => setScreen('login')}
            />
          </View>
        )}

        {screen === 'login' && (
          <View style={styles.content}>
            <Header title="Login" />
            <Text style={styles.label}>Your Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              value={name}
              onChangeText={setName}
            />
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <AppButton
              title="Continue"
              onPress={() => {
                if (name.trim() && email.trim()) {
                  setScreen('dashboard');
                }
              }}
            />
            <AppButton
              title="Back"
              color="#64748B"
              onPress={() => setScreen('welcome')}
            />
          </View>
        )}

        {screen === 'dashboard' && (
          <View style={styles.content}>
            <Header title="Dashboard" />
            <Text style={styles.heading}>Hello, {name}!</Text>
            <Text style={styles.description}>
              Welcome to your internship dashboard.
            </Text>
            <InfoCard
              title="My Tasks"
              description="View and manage your assigned tasks."
            />
            <InfoCard
              title="My Projects"
              description="Track your internship projects."
            />
            <InfoCard
              title="Announcements"
              description="Stay updated with important news."
            />
            <AppButton
              title="View Tasks"
              onPress={() => setScreen('tasks')}
            />
            <AppButton
              title="My Profile"
              color="#0F766E"
              onPress={() => setScreen('profile')}
            />
            <AppButton
              title="Logout"
              color="#DC2626"
              onPress={() => setScreen('welcome')}
            />
          </View>
        )}

        {screen === 'tasks' && (
          <View style={styles.content}>
            <Header title="My Tasks" />
            <InfoCard
              title="Task 1"
              description="Complete app architecture."
            />
            <InfoCard
              title="Task 2"
              description="Design reusable components."
            />
            <InfoCard
              title="Task 3"
              description="Test application screens."
            />
            <AppButton
              title="Back to Dashboard"
              onPress={() => setScreen('dashboard')}
            />
          </View>
        )}

        {screen === 'profile' && (
          <View style={styles.content}>
            <Header title="My Profile" />
            <InfoCard title="Name" description={name} />
            <InfoCard title="Email" description={email} />
            <InfoCard
              title="Role"
              description="Intern"
            />
            <AppButton
              title="Back to Dashboard"
              onPress={() => setScreen('dashboard')}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9'
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
    minHeight: 650
  },
  content: {
    padding: 22
  },
  logo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 25
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0F172A',
    marginVertical: 15
  },
  description: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 25
  },
  header: {
    backgroundColor: '#1E3A8A',
    padding: 22,
    borderRadius: 14,
    marginBottom: 25
  },
  headerTitle: {
    color: 'white',
    fontSize: 25,
    fontWeight: 'bold'
  },
  headerSubtitle: {
    color: '#BFDBFE',
    fontSize: 11,
    marginTop: 8
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#334155'
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    padding: 14,
    borderRadius: 10,
    marginBottom: 18,
    fontSize: 16
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 8
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  card: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E3A8A'
  },
  cardDescription: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 8
  }
});

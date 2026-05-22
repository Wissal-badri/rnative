import React from 'react'
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  SafeAreaView
} from 'react-native'
import { Colors, Spacing, BorderRadius } from './Theme'
import { LogIn, User, Lock, Settings } from 'lucide-react-native'

export default class UiExample extends React.Component {
  state = {
    email: '',
    password: ''
  }

  handleEmail = (text) => {
    this.setState({ email: text })
  }

  handlePass = (text) => {
    this.setState({ password: text })
  }

  afficheAlert = (email, pass) => {
    Alert.alert(
      "Access Granted",
      "Welcome Badri Wissal\nIdentity verified.",
      [{ text: "Continue", style: "default" }]
    )
  }

  render() {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Settings color={Colors.primary} size={40} />
            </View>
            <Text style={styles.title}>Secure Login</Text>
            <Text style={styles.subtitle}>Premium access for Badri Wissal</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <User color={Colors.textSecondary} size={20} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="E-mail address"
                placeholderTextColor={Colors.textSecondary}
                onChangeText={this.handleEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputContainer}>
              <Lock color={Colors.textSecondary} size={20} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Secure password"
                placeholderTextColor={Colors.textSecondary}
                secureTextEntry={true}
                onChangeText={this.handlePass}
              />
            </View>

            <TouchableOpacity
              style={styles.button}
              onPress={() => this.afficheAlert(this.state.email, this.state.password)}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Authenticate</Text>
              <LogIn color={Colors.background} size={20} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.forgot}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Secure Environment • v2.0</Text>
          </View>
        </View>
      </SafeAreaView>
    )
  }
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    padding: Spacing.xl,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  form: {
    marginTop: Spacing.lg,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
  },
  inputIcon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    height: 55,
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '500',
  },
  button: {
    backgroundColor: Colors.primary,
    height: 55,
    borderRadius: BorderRadius.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.md,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  buttonText: {
    color: Colors.background,
    fontSize: 18,
    fontWeight: '800',
    marginRight: Spacing.sm,
  },
  forgot: {
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  forgotText: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: Spacing.xl,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  footerText: {
    color: Colors.textSecondary,
    fontSize: 12,
    opacity: 0.5,
  },
})
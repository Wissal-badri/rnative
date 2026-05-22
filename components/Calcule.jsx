import React, { Component } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView
} from 'react-native'
import { Colors, BorderRadius, Spacing } from './Theme'
import { RefreshCcw } from 'lucide-react-native'

export default class Calcule extends Component {
  state = {
    num1: '',
    num2: '',
    result: ''
  }

  calculate = (operation) => {
    const n1 = parseFloat(this.state.num1)
    const n2 = parseFloat(this.state.num2)

    if (isNaN(n1) || isNaN(n2)) {
      this.setState({ result: 'Invalid input' })
      return
    }

    let res = 0

    if (operation === '+') res = n1 + n2
    if (operation === '-') res = n1 - n2
    if (operation === '*') res = n1 * n2
    if (operation === '/') res = n2 !== 0 ? n1 / n2 : 'Error'

    this.setState({ result: res })
  }

  reset = () => {
    this.setState({
      num1: '',
      num2: '',
      result: ''
    })
  }

  render() {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.title}>Premium Calculator</Text>
          <Text style={styles.subtitle}>By Badri Wissal</Text>

          <View style={styles.card}>
            <Text style={styles.label}>First Number</Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              placeholderTextColor={Colors.textSecondary}
              keyboardType="numeric"
              value={this.state.num1}
              onChangeText={(text) => this.setState({ num1: text })}
            />

            <Text style={styles.label}>Second Number</Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              placeholderTextColor={Colors.textSecondary}
              keyboardType="numeric"
              value={this.state.num2}
              onChangeText={(text) => this.setState({ num2: text })}
            />

            <View style={styles.buttonsContainer}>
              {['+', '-', '*', '/'].map((op) => (
                <TouchableOpacity 
                  key={op}
                  style={styles.button} 
                  onPress={() => this.calculate(op)}
                >
                  <Text style={styles.buttonText}>{op === '*' ? '×' : op === '/' ? '÷' : op}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.resetButton} onPress={this.reset}>
                <RefreshCcw color={Colors.error} size={18} />
                <Text style={styles.resetText}>RESET CALCULATOR</Text>
            </TouchableOpacity>
          </View>

          {this.state.result !== '' && (
            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>Total Result</Text>
              <Text style={styles.resultValue}>{this.state.result}</Text>
            </View>
          )}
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
    padding: Spacing.lg,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 32,
    fontWeight: '900',
    marginTop: Spacing.lg,
    letterSpacing: -1,
  },
  subtitle: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: Spacing.xl,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: 10,
    fontWeight: '900',
    textTransform: 'uppercase',
    marginBottom: Spacing.md,
    letterSpacing: 1,
  },
  input: {
    backgroundColor: Colors.background,
    color: Colors.textPrimary,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
    fontSize: 22,
    fontWeight: '800',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.md,
    marginBottom: Spacing.xl,
  },
  button: {
    backgroundColor: Colors.primary,
    height: 60,
    width: '22%',
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.background,
    fontSize: 28,
    fontWeight: '900',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.error + '10',
    borderWidth: 1,
    borderColor: Colors.error + '30',
  },
  resetText: {
    color: Colors.error,
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 10,
    letterSpacing: 1,
  },
  resultCard: {
    marginTop: Spacing.xxl,
    backgroundColor: Colors.success + '20',
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.success + '40',
  },
  resultLabel: {
    color: Colors.success,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 8,
  },
  resultValue: {
    color: Colors.textPrimary,
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: -1,
  },
})
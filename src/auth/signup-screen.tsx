import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Button from '../component/Button';
import RhfInput from '../component/rhf-input';
import { colors } from '../constants/colors';

const SignupScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <View >
        <RhfInput label="First Name" />
        <RhfInput label="Last Name" />
        <RhfInput label="Contact Number" />
        <RhfInput label="Password" secureTextEntry />
        <RhfInput label="Confirm Password" secureTextEntry />
        <Button label="OTP Verify" />
        <View style={styles.socialMediaStyle}>
          <TouchableOpacity style={styles.iconButton}>
            <MaterialCommunityIcons
              name="facebook"
              style={styles.iconStyle}
              size={40}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <MaterialCommunityIcons
              name="google"
              style={styles.iconStyle}
              size={40}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <MaterialCommunityIcons
              name="twitter"
              style={styles.iconStyle}
              size={40}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <MaterialCommunityIcons
              name="apple"
              style={styles.iconStyle}
              size={40}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.white

  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 10,
  },

  iconStyle: {
    color: colors.primary,
    marginHorizontal: 10,
  },
  socialMediaStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,


  },
  iconButton: {

    backgroundColor: colors.primaryLight,
    padding: 1

  },
});

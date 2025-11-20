import BottomNavigation from "@/src/auth/navigation/bottom-navigation";
import { NavigationIndependentTree } from "@react-navigation/native";
import * as NavigationBar from 'expo-navigation-bar';
import React, { useEffect } from "react";
import { Platform, StatusBar, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Layout() {

  useEffect(() => {
    if (Platform.OS === 'android') {
      NavigationBar.setBackgroundColorAsync('#ffffff');
      NavigationBar.setButtonStyleAsync('dark');
    }
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <SafeAreaProvider>
        <StatusBar
          translucent={false}
          barStyle="dark-content"
          backgroundColor="#ffffff"
        />
        <SafeAreaView style={{ flex: 1 }}>
          <NavigationIndependentTree>
            <BottomNavigation />
          </NavigationIndependentTree>
        </SafeAreaView>
      </SafeAreaProvider>
    </View>
  );
}

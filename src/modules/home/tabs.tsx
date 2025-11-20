import { colors } from '@/src/constants/colors';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { Text, View } from 'react-native';
import OpdRecord from './opd/opdRecord';


const OPDScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>OPD Content</Text>
  </View>
);

const IPDScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>IPD Content</Text>
  </View>
);

const LabScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Lab Content</Text>
  </View>
);

const Tab = createMaterialTopTabNavigator();

function HospitalTabs() {
  return (
    <Tab.Navigator
      initialRouteName="OPD"
      screenOptions={{
        tabBarScrollEnabled: true,
        tabBarIndicatorStyle: { backgroundColor:colors.primary, height: 2 },
        tabBarActiveTintColor: colors.primary ,
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { backgroundColor: 'white', elevation: 0 },
        tabBarItemStyle: { width: 'auto', paddingHorizontal: 20 },
        tabBarLabelStyle: { fontSize: 13, fontWeight: '600' },
      }}
    >
      <Tab.Screen name="OPD" component={OpdRecord} />
      <Tab.Screen name="IPD" component={IPDScreen} />
      <Tab.Screen name="Lab" component={LabScreen} />
      <Tab.Screen name="X-Ray" component={LabScreen} />
      <Tab.Screen name="EDOSC" component={LabScreen} />
      <Tab.Screen name="OTHER" component={LabScreen} />
    </Tab.Navigator>
  );
}

export default HospitalTabs;   // ← ONLY export

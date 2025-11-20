import { createDrawerNavigator } from '@react-navigation/drawer';
import React from 'react';

import Department from '../continue-as-master/department/department';
import Doctor from '../continue-as-master/doctor/doctor';
import Home from '../home/home';
import Ipd from '../service-panel/ipd/ipd';
import Opd from '../service-panel/opd/opd';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    
    <Drawer.Navigator
      initialRouteName="Home"
      screenOptions={{ headerShown: true }}
    >
      <Drawer.Screen name="Home" component={Home} />
      <Drawer.Screen name="OPD" component={Opd} />
      <Drawer.Screen name="IPD" component={Ipd} />
      <Drawer.Screen name="Doctor" component={Doctor} />
      <Drawer.Screen name="Department" component={Department} />
    </Drawer.Navigator>
  );
}

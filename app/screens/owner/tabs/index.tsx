import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';
import Colors from '../../../../src/constants/colors';
import Dashboard from '../Dashboard';
import Inquiries from '../Inquiries';
import Profile from '../Profile';

const Tab = createBottomTabNavigator();

export default function OwnerTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.grey,
        tabBarStyle: { backgroundColor: Colors.white, height: 60 },
        tabBarIcon: ({ color, size }) => {
          let name: string;
          if (route.name === 'Dashboard') name = 'dashboard';
          else if (route.name === 'Inquiries') name = 'question-answer';
          else name = 'person';

          return <MaterialIcons name={name} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Dashboard" component={Dashboard} />
      <Tab.Screen name="Inquiries" component={Inquiries} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}



// // app/screens/owner/(tabs).tsx
// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { MaterialIcons } from '@expo/vector-icons';
// import Colors from '../../../../src/constants/colors';
// import OwnerDashboard from '../Dashboard';
// import OwnerInquiries from '../Inquiries';
// import OwnerProfile from '../Profile';

// const Tab = createBottomTabNavigator();

// export default function OwnerTabs() {
//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         headerShown: false,
//         tabBarActiveTintColor: Colors.primary,
//         tabBarInactiveTintColor: Colors.grey,
//         tabBarStyle: { backgroundColor: Colors.white, height: 60 },
//         tabBarIcon: ({ color, size }) => {
//           let name: string;
//           if (route.name === 'Dashboard') name = 'dashboard';
//           else if (route.name === 'Inquiries') name = 'question-answer';
//           else name = 'person';

//           return <MaterialIcons name={name} size={size} color={color} />;
//         }
//       })}
//     >
//       <Tab.Screen name="Dashboard" component={OwnerDashboard} />
//       <Tab.Screen name="Inquiries" component={OwnerInquiries} />
//       <Tab.Screen name="Profile" component={OwnerProfile} />
//     </Tab.Navigator>
//   );
// }

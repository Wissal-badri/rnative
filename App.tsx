import React from 'react';
import Home from './components/Home';
import UiExample from './components/Ui1';
import Calcule from './components/Calcule';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import FlatListBasics from './components/ListComponent';
import ImageComponent from './components/MediaComponent';
import WidgetUI from './components/WidgetUI';
import WeatherScreen from './components/WeatherScreen';
import MovieScreen from './components/MovieScreen';
import CaptureMedia from './components/CaptureMedia';
import QRCodeScanner from './components/QRCodeScanner';
import { Colors } from './components/Theme';
import CommunicationHub from './components/CommunicationHub';
import LocationHub from './components/LocationHub';

const Stack = createNativeStackNavigator();

export default class App extends React.Component {
  render(): React.ReactNode {
    return (
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="home"
          screenOptions={{
            headerStyle: {
              backgroundColor: Colors.background,
            },
            headerTintColor: Colors.primary,
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            contentStyle: {
              backgroundColor: Colors.background,
            }
          }}
        >
          <Stack.Screen 
            name="home" 
            component={Home} 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="widget" 
            component={WidgetUI} 
            options={{ title: 'Widget Ecosystem' }}
          />
          <Stack.Screen 
            name="weather" 
            component={WeatherScreen} 
            options={{ title: 'Weather Hub' }}
          />
          <Stack.Screen 
            name="movie" 
            component={MovieScreen} 
            options={{ title: 'Cine Pulse' }}
          />
          <Stack.Screen 
            name="calculs" 
            component={Calcule} 
            options={{ title: 'Calculator' }}
          />
          <Stack.Screen 
            name="ui1" 
            component={UiExample} 
            options={{ title: 'Settings' }}
          />
          <Stack.Screen 
            name="list" 
            component={FlatListBasics} 
            options={{ title: 'Data List' }}
          />
          <Stack.Screen 
            name="media" 
            component={ImageComponent} 
            options={{ title: 'Media Gallery' }}
          />
          <Stack.Screen 
            name="capture" 
            component={CaptureMedia} 
            options={{ title: 'Capture Studio', headerShown: false }}
          />
          <Stack.Screen 
            name="qr" 
            component={QRCodeScanner} 
            options={{ title: 'QR Scanner', headerShown: false }}
          />
          <Stack.Screen 
            name="connect" 
            component={CommunicationHub} 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="location" 
            component={LocationHub} 
            options={{ headerShown: false }} 
          />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }
}
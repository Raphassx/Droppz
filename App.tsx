import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Telas
import Home from './src/pages/Home/Home';
import Inicio from './src/pages/Home/Inicio';
import Login from './src/pages/Login/Login';
import LoginRegistrarnumber from './src/pages/Login/LoginRegistrarNumber';
import LoginVerificarNumber from './src/pages/Login/LoginVerificarNumber';
import StoryHome from './src/pages/Home/StoryHome';
import Favoritos from './src/pages/componentes/Favoritos';
import Notificacoes from './src/pages/componentes/Notificacoes';
import Perfil from './src/pages/componentes/Perfil';
import Produto from './src/pages/componentes/Produtos/Produto';
import Categorias from './src/pages/componentes/Categorias/categorias';
import CategoriaSub from './src/pages/componentes/Categorias/CategoriaSub';
import Termos from './src/pages/componentes/termos';
import Marcas from './src/pages/componentes/Marcas/Marcas';
import Explorar from './src/pages/componentes/Explore/Explorar';
import Alerts from './src/pages/componentes/Alerts/Alerts';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Inicio" component={Inicio} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="LoginRegistrarnumber" component={LoginRegistrarnumber} />
        <Stack.Screen name="LoginVerificarNumber" component={LoginVerificarNumber} />
        <Stack.Screen name="StoryHome" component={StoryHome} />
        <Stack.Screen name="Favoritos" component={Favoritos}/>
        <Stack.Screen name="Notificacoes" component={Notificacoes} />
        <Stack.Screen name="Perfil" component={Perfil} />
        <Stack.Screen name="Produto" component={Produto} />
        <Stack.Screen name="Categorias" component={Categorias} />
        <Stack.Screen name="CategoriaSub" component={CategoriaSub} /> 
        <Stack.Screen name="Termos" component={Termos} />
        <Stack.Screen name="Marcas" component={Marcas} />
        <Stack.Screen name="Explorar" component={Explorar} />
        <Stack.Screen name="Alerts" component={Alerts} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

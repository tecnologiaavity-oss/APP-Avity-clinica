import 'react-native-gesture-handler'; // 🔥 OBRIGATÓRIO PARA O NAVIGATION

import { registerRootComponent } from 'expo';
import App from './App';

// Registro principal do app
registerRootComponent(App);
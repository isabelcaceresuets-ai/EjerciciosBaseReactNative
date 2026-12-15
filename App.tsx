import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>UNIDAD EDUCATIVA TECNICO SALESIANO</Text>
      <Text>Menú principal</Text>
      <Button title="CONTACTO"
        onPress={() => Alert.alert('Contactanos', 'Aquí estarán tus cursos')} />
      <Button title="OFERTA ACADEMICA"
        onPress={() => Alert.alert('OFERTA ACADEMICA', 'Aquí estarán tus tareas')} />
      <Button title="HORARIOS"
        onPress={() => Alert.alert('CONTACTO', 'Aquí estará tu perfil')} />
    </View>
  );
}
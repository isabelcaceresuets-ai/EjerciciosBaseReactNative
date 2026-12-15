import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>MI AGENDA</Text>
      <Text>Menú principal</Text>
      <Button title="CLASES"
        onPress={() => Alert.alert('Mis clases', 'Me encanta programa')} />
      <Button title="ACTIVIDADES"
        onPress={() => Alert.alert('Actividades', 'Escuchar musica')} />
      <Button title="RECORDATORIOS"
        onPress={() => Alert.alert('Recordatorios', 'Realizar las tareas')} />
    </View>
  );
}
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from "react-native";

export default function App() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState(null);
  const [loading, setLoading] = useState(false);

  async function buscarCep() {
    if (cep.length !== 8) {
      Alert.alert("CEP inválido", "Digite exatamente 8 números.");
      return;
    }

    setEndereco(null);
    setLoading(true);

    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const dados = await resposta.json();

      if (dados.erro) {
        Alert.alert("CEP não encontrado");
        return;
      }

      setEndereco(dados);
    } catch (erro) {
      Alert.alert("Erro", "Não foi possível conectar. Verifique sua internet.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📍 Busca CEP</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o CEP (apenas números)"
        value={cep}
        onChangeText={setCep}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.botao} onPress={buscarCep}>
        <Text style={styles.botaoTexto}>Buscar</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#00ff99" />}

      {endereco && (
        <View style={styles.card}>
          <Text style={styles.texto}>CEP: {endereco.cep}</Text>
          <Text style={styles.texto}>Rua: {endereco.logradouro}</Text>
          <Text style={styles.texto}>Bairro: {endereco.bairro}</Text>
          <Text style={styles.texto}>Cidade: {endereco.localidade}</Text>
          <Text style={styles.texto}>Estado: {endereco.uf}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    backgroundColor: "#080d1a",
  },
  titulo: {
    fontSize: 32,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 36,
    color: "#e8eeff",
    letterSpacing: -0.5,
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#1e2a4a",
    borderRadius: 12,
    padding: 14,
    fontSize: 18,
    backgroundColor: "#0f1630",
    marginBottom: 12,
    color: "#e8eeff",
    letterSpacing: 2,
  },
  botao: {
    backgroundColor: "#4d7cff",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  card: {
    marginTop: 32,
    backgroundColor: "#0f1630",
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#4d7cff",
    gap: 10,
    borderWidth: 1,
    borderColor: "#1e2a4a",
  },
  texto: {
    fontSize: 15,
    color: "#c8d4f0",
    fontWeight: "500",
  },
});
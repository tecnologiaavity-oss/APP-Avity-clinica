import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
  Switch,
  Alert,
  ActivityIndicator,
} from "react-native";
import Icon from "react-native-vector-icons/Feather";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Svg, {
  Path,
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Circle,
} from "react-native-svg";

const AVITY_GREEN = "#16A34A";
const AVITY_GREEN_DEEP = "#064E3B";
const AVITY_GREEN_SOFT = "#22C55E";

const COUNTRIES = [
  { flag: "🇧🇷", name: "Brasil" },
  { flag: "🇺🇸", name: "Estados Unidos" },
  { flag: "🇵🇹", name: "Portugal" },
  { flag: "🇬🇧", name: "Reino Unido" },
  { flag: "🇪🇸", name: "Espanha" },
  { flag: "🇦🇷", name: "Argentina" },
];

function FingerprintIcon({ size = 64 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 72 72" fill="none">
      <Defs>
        <SvgLinearGradient id="fingerGradient" x1="10" y1="10" x2="60" y2="60">
          <Stop offset="0" stopColor={AVITY_GREEN_SOFT} />
          <Stop offset="1" stopColor={AVITY_GREEN} />
        </SvgLinearGradient>
      </Defs>
      <Circle cx="36" cy="36" r="28" stroke="url(#fingerGradient)" strokeWidth="2" opacity="0.25" />
      <Path d="M24 28C27 22 33 20 38 22C44 24 48 30 47 36" stroke="url(#fingerGradient)" strokeWidth="3" strokeLinecap="round" />
      <Path d="M21 36C21 28 27 23 34 22" stroke="url(#fingerGradient)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      <Path d="M49 38C48 47 42 53 34 55" stroke="url(#fingerGradient)" strokeWidth="3" strokeLinecap="round" />
      <Path d="M26 40C26 33 30 29 35 29C40 29 43 33 42 39C41 45 38 49 33 51" stroke="url(#fingerGradient)" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  );
}

export default function LoginProviderScreen({ navigation }) {
  const [showPassword, setShowPassword] = useState(false);
  const [enableBiometrics, setEnableBiometrics] = useState(false);
  const [countryModalVisible, setCountryModalVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!telefone || !email || !senha) {
      Alert.alert("Atenção", "Preencha todos os campos");
      return;
    }
    setLoading(true);
    setTimeout(async () => {
      setLoading(false);
      let tipo = await AsyncStorage.getItem("@AvityProvider:tipo");
      if (!tipo) {
        Alert.alert("Cadastro incompleto", "Por favor, cadastre sua empresa primeiro");
        navigation.navigate("CadastroProvider");
        return;
      }
      await AsyncStorage.setItem("@AvityProvider:isLogged", "true");
      if (tipo === "clinic") {
        navigation.replace("HomeClinic");
      } else if (tipo === "gym") {
        navigation.replace("HomeGym");
      } else {
        navigation.replace("HomeLab");
      }
    }, 1500);
  };

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={["#022C22", AVITY_GREEN_DEEP, AVITY_GREEN]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        <View style={styles.lightTop} />
        <View style={styles.lightSide} />
        <View style={styles.premiumLineOne} />
        <View style={styles.premiumLineTwo} />

        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={styles.headerText}>
              <Text style={styles.title}>Bem-vindo</Text>
              <Text style={styles.subtitle}>Acesse sua conta com segurança</Text>
            </View>
            <FingerprintIcon size={56} />
          </View>

          <Text style={styles.label}>Telefone</Text>
          <View style={styles.phoneContainer}>
            <TouchableOpacity
              style={styles.countryButton}
              activeOpacity={0.75}
              onPress={() => setCountryModalVisible(true)}
            >
              <Text style={styles.flag}>{selectedCountry?.flag || "🇧🇷"}</Text>
              <Icon name="chevron-down" size={16} color="#64748B" />
            </TouchableOpacity>
            <TextInput
              placeholder="(00) 00000-0000"
              placeholderTextColor="#94A3B8"
              keyboardType="phone-pad"
              style={styles.phoneInput}
              value={telefone}
              onChangeText={setTelefone}
            />
          </View>

          <Text style={styles.label}>E-mail</Text>
          <View style={styles.inputContainer}>
            <Icon name="mail" size={18} color="#64748B" />
            <TextInput
              placeholder="Seu email"
              placeholderTextColor="#94A3B8"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.passwordHeader}>
            <Text style={styles.label}>Senha</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.forgot}>Esqueceu sua senha?</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <Icon name="lock" size={18} color="#64748B" />
            <TextInput
              placeholder="Sua senha"
              placeholderTextColor="#94A3B8"
              secureTextEntry={!showPassword}
              style={styles.input}
              value={senha}
              onChangeText={setSenha}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Icon name={showPassword ? "eye-off" : "eye"} size={18} color="#64748B" />
            </TouchableOpacity>
          </View>

          <View style={styles.bioBox}>
            <FingerprintIcon size={32} />
            <View style={styles.bioTextArea}>
              <Text style={styles.bioTitle}>Ativar biometria</Text>
              <Text style={styles.bioSubtitle}>Login rápido no próximo acesso</Text>
            </View>
            <Switch
              value={enableBiometrics}
              onValueChange={setEnableBiometrics}
              trackColor={{ false: "#CBD5E1", true: "#86EFAC" }}
              thumbColor={enableBiometrics ? AVITY_GREEN : "#F8FAFC"}
            />
          </View>

          <TouchableOpacity style={styles.button} activeOpacity={0.9} onPress={handleLogin} disabled={loading}>
            {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.buttonText}>Entrar</Text>}
          </TouchableOpacity>

          {/* Botão de TESTE com três opções */}
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#6B7280", marginTop: 12 }]}
            onPress={() => {
              Alert.alert(
                "Acesso Rápido",
                "Escolha o tipo de conta para teste:",
                [
                  {
                    text: "Clínica",
                    onPress: async () => {
                      await AsyncStorage.setItem("@AvityProvider:tipo", "clinic");
                      navigation.replace("HomeClinic");
                    }
                  },
                  {
                    text: "Academia",
                    onPress: async () => {
                      await AsyncStorage.setItem("@AvityProvider:tipo", "gym");
                      navigation.replace("HomeGym");
                    }
                  },
                  {
                    text: "Laboratório",
                    onPress: async () => {
                      await AsyncStorage.setItem("@AvityProvider:tipo", "lab");
                      navigation.replace("HomeLab");
                    }
                  },
                  { text: "Cancelar", style: "cancel" }
                ]
              );
            }}
          >
            <Text style={styles.buttonText}>TESTE</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <Modal visible={countryModalVisible} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setCountryModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Selecionar país</Text>
            <FlatList
              data={COUNTRIES}
              keyExtractor={(item) => item.name}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.countryItem}
                  activeOpacity={0.75}
                  onPress={() => {
                    setSelectedCountry(item);
                    setCountryModalVisible(false);
                  }}
                >
                  <Text style={styles.countryFlag}>{item.flag}</Text>
                  <Text style={styles.countryName}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    overflow: "hidden",
  },
  lightTop: {
    position: "absolute",
    top: -120,
    left: -80,
    width: 320,
    height: 320,
    borderRadius: 200,
    backgroundColor: "rgba(134,239,172,0.22)",
  },
  lightSide: {
    position: "absolute",
    bottom: -110,
    right: -90,
    width: 280,
    height: 280,
    borderRadius: 200,
    backgroundColor: "rgba(34,197,94,0.20)",
  },
  premiumLineOne: {
    position: "absolute",
    top: 130,
    right: -30,
    width: 220,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.20)",
    transform: [{ rotate: "-32deg" }],
  },
  premiumLineTwo: {
    position: "absolute",
    bottom: 160,
    left: -40,
    width: 240,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.14)",
    transform: [{ rotate: "-32deg" }],
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    shadowColor: AVITY_GREEN_SOFT,
    shadowOpacity: 0.9,
    shadowRadius: 42,
    shadowOffset: { width: 0, height: 22 },
    elevation: 16,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  headerText: { flex: 1, paddingRight: 10 },
  title: { fontSize: 26, fontWeight: "800", color: "#0F172A" },
  subtitle: { color: "#64748B", marginTop: 4 },
  label: { marginTop: 10, marginBottom: 6, fontWeight: "700", color: "#0F172A" },
  phoneContainer: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#F8FAFC",
  },
  countryButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    borderRightWidth: 1,
    borderColor: "#E2E8F0",
    gap: 6,
    backgroundColor: "#FFFFFF",
  },
  flag: { fontSize: 20 },
  phoneInput: { flex: 1, padding: 12, color: "#0F172A" },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 10,
    backgroundColor: "#F8FAFC",
  },
  input: { flex: 1, padding: 12, color: "#0F172A" },
  passwordHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  forgot: { color: AVITY_GREEN, fontSize: 12, fontWeight: "700", marginBottom: 6 },
  bioBox: { flexDirection: "row", alignItems: "center", marginTop: 14 },
  bioTextArea: { flex: 1, marginLeft: 10 },
  bioTitle: { fontWeight: "700", color: "#0F172A" },
  bioSubtitle: { fontSize: 12, color: "#64748B" },
  button: { backgroundColor: AVITY_GREEN, padding: 15, borderRadius: 12, marginTop: 20 },
  buttonText: { textAlign: "center", color: "#FFFFFF", fontWeight: "800" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", padding: 24 },
  modalCard: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 18, maxHeight: "70%" },
  modalTitle: { fontSize: 18, fontWeight: "800", color: "#0F172A", marginBottom: 10 },
  countryItem: { flexDirection: "row", alignItems: "center", paddingVertical: 15, borderBottomWidth: 1, borderColor: "#EEF2F7" },
  countryFlag: { fontSize: 22, marginRight: 12 },
  countryName: { color: "#0F172A", fontSize: 15 },
});
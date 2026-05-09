import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import {
  useFonts,
  LeagueSpartan_400Regular,
  LeagueSpartan_500Medium,
  LeagueSpartan_700Bold,
} from "@expo-google-fonts/league-spartan";

const themes = {
  dark: {
    name: "Escuro",
    bg: "#080C0B",
    card: "#151A18",
    menu: "#0E1311",
    text: "#F8F3EA",
    muted: "#96A19B",
    accent: "#3A7B70",
    gold: "#D8B96F",
    border: "rgba(248,243,234,0.09)",
  },
  light: {
    name: "Claro",
    bg: "#F4EFE6",
    card: "#FFFFFF",
    menu: "#FFFDF8",
    text: "#111816",
    muted: "#766F64",
    accent: "#2F6F64",
    gold: "#9B793E",
    border: "rgba(17,24,22,0.1)",
  },
  energy: {
    name: "Energy",
    bg: "#070A12",
    card: "#111827",
    menu: "#0B1020",
    text: "#F8FAFC",
    muted: "#A8B3C7",
    accent: "#7CFF6B",
    gold: "#FACC15",
    border: "rgba(248,250,252,0.1)",
  },
};

const planOptions = ["39,90", "69,90", "99,90", "129,90", "169,90"];

export default function HomeGymScreen() {
  const [activeTab, setActiveTab] = useState("home");
  const [themeKey, setThemeKey] = useState("dark");
  const [online, setOnline] = useState(true);
  const [checkinEnabled, setCheckinEnabled] = useState(true);
  const [acceptAllPlans, setAcceptAllPlans] = useState(false);
  const [selectedPlans, setSelectedPlans] = useState(["69,90", "99,90", "129,90"]);
  const [walletValue] = useState("3.860,40");
  const [withdrawValue, setWithdrawValue] = useState("");
  const [scannerOpen, setScannerOpen] = useState(false);
  const [manualCode, setManualCode] = useState("");
  const [toast, setToast] = useState(null);

  const [bank, setBank] = useState({
    holder: "",
    cnpj: "",
    bankName: "",
    agency: "",
    account: "",
    accountType: "",
    pixCnpj: "",
  });

  const theme = themes[themeKey];

  const [fontsLoaded] = useFonts({
    LeagueSpartan_400Regular,
    LeagueSpartan_500Medium,
    LeagueSpartan_700Bold,
  });

  if (!fontsLoaded) return null;

  const notify = (title, message) => {
    setToast({ title, message });
    setTimeout(() => setToast(null), 2800);
  };

  const togglePlan = (plan) => {
    if (acceptAllPlans) setAcceptAllPlans(false);

    if (selectedPlans.includes(plan)) {
      setSelectedPlans(selectedPlans.filter((p) => p !== plan));
    } else {
      setSelectedPlans([...selectedPlans, plan]);
    }
  };

  const enableAllPlans = () => {
    setAcceptAllPlans(true);
    setSelectedPlans(planOptions);
  };

  const confirmCheckin = () => {
    if (!manualCode) {
      notify("Código obrigatório", "Digite ou leia o código de check-in do aluno.");
      return;
    }

    notify("Check-in confirmado", `Código ${manualCode} validado com sucesso.`);
    setManualCode("");
    setScannerOpen(false);
  };

  const requestWithdraw = () => {
    if (!withdrawValue || Number(withdrawValue) <= 0) {
      notify("Valor obrigatório", "Informe o valor que deseja sacar.");
      return;
    }

    if (!bank.holder || !bank.cnpj || !bank.pixCnpj) {
      notify("Dados bancários incompletos", "Preencha titular, CNPJ e Pix CNPJ.");
      return;
    }

    notify("Saque solicitado", `Pedido de saque de R$ ${withdrawValue} enviado.`);
    setWithdrawValue("");
  };

  return (
    <KeyboardAvoidingView
      style={[styles.app, { backgroundColor: theme.bg }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {toast && (
        <View style={[styles.toast, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.toastTitle, { color: theme.text }]}>{toast.title}</Text>
          <Text style={[styles.toastMessage, { color: theme.muted }]}>{toast.message}</Text>
        </View>
      )}

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {activeTab === "home" && (
          <HomeTab
            theme={theme}
            online={online}
            setOnline={setOnline}
            checkinEnabled={checkinEnabled}
            setCheckinEnabled={setCheckinEnabled}
            selectedPlans={selectedPlans}
            acceptAllPlans={acceptAllPlans}
            setActiveTab={setActiveTab}
            setScannerOpen={setScannerOpen}
          />
        )}

        {activeTab === "checkin" && (
          <CheckinTab
            theme={theme}
            setScannerOpen={setScannerOpen}
            checkinEnabled={checkinEnabled}
            setCheckinEnabled={setCheckinEnabled}
          />
        )}

        {activeTab === "planos" && (
          <PlansTab
            theme={theme}
            selectedPlans={selectedPlans}
            togglePlan={togglePlan}
            acceptAllPlans={acceptAllPlans}
            enableAllPlans={enableAllPlans}
          />
        )}

        {activeTab === "aulas" && <ClassesTab theme={theme} />}

        {activeTab === "carteira" && (
          <WalletTab
            theme={theme}
            walletValue={walletValue}
            withdrawValue={withdrawValue}
            setWithdrawValue={setWithdrawValue}
            bank={bank}
            setBank={setBank}
            requestWithdraw={requestWithdraw}
          />
        )}

        {activeTab === "ajustes" && (
          <SettingsTab
            theme={theme}
            themeKey={themeKey}
            setThemeKey={setThemeKey}
            online={online}
            setOnline={setOnline}
            checkinEnabled={checkinEnabled}
            setCheckinEnabled={setCheckinEnabled}
          />
        )}
      </ScrollView>

      <BottomMenu theme={theme} activeTab={activeTab} setActiveTab={setActiveTab} />

      <Modal visible={scannerOpen} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: theme.card }]}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Leitor de check-in</Text>
            <Text style={[styles.smallText, { color: theme.muted }]}>
              O aluno gera o código no app Avity. Escaneie ou digite manualmente.
            </Text>

            <View style={[styles.fakeScanner, { borderColor: theme.accent }]}>
              <Text style={styles.scannerIcon}>▣</Text>
              <Text style={[styles.scannerText, { color: theme.muted }]}>Área do leitor QR Code</Text>
            </View>

            <TextInput
              value={manualCode}
              onChangeText={setManualCode}
              placeholder="Código do aluno"
              placeholderTextColor={theme.muted}
              style={[styles.input, { color: theme.text, borderColor: theme.border }]}
            />

            <TouchableOpacity style={[styles.fullButton, { backgroundColor: theme.accent }]} onPress={confirmCheckin}>
              <Text style={styles.fullButtonText}>Confirmar check-in</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setScannerOpen(false)}>
              <Text style={[styles.cancelText, { color: theme.muted }]}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

function HomeTab({
  theme,
  online,
  setOnline,
  checkinEnabled,
  setCheckinEnabled,
  selectedPlans,
  acceptAllPlans,
  setActiveTab,
  setScannerOpen,
}) {
  return (
    <>
      <Header theme={theme} title="Academia" subtitle="Painel parceiro Avity" />

      <View style={[styles.onlineCard, { backgroundColor: online ? theme.accent : theme.card }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.onlineLabel, { color: online ? "#03120A" : theme.muted }]}>STATUS</Text>
          <Text style={[styles.onlineText, { color: online ? "#03120A" : theme.text }]}>
            {online ? "Online" : "Offline"}
          </Text>
          <Text style={[styles.onlineDesc, { color: online ? "#062515" : theme.muted }]}>
            {online ? "Aparecendo para alunos próximos" : "Oculta para novos alunos"}
          </Text>
        </View>
        <Switch value={online} onValueChange={setOnline} thumbColor="#FFF" />
      </View>

      <TouchableOpacity
        style={[styles.checkinHero, { backgroundColor: theme.card, borderColor: theme.border }]}
        onPress={() => setScannerOpen(true)}
      >
        <Text style={[styles.heroEmoji, { color: theme.accent }]}>▣</Text>
        <View style={{ flex: 1 }}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Leitor de check-in</Text>
          <Text style={[styles.smallText, { color: theme.muted }]}>
            Validar entrada pelo código gerado no app do aluno.
          </Text>
        </View>
      </TouchableOpacity>

      <View style={styles.grid}>
        <MiniCard theme={theme} value="47" label="Check-ins hoje" />
        <MiniCard theme={theme} value="312" label="Alunos ativos" />
        <MiniCard theme={theme} value="8" label="Aulas hoje" />
        <MiniCard theme={theme} value="R$ 6.420" label="Previsto" />
      </View>

      <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Check-in ativo</Text>
            <Text style={[styles.smallText, { color: theme.muted }]}>
              Permite validar alunos Avity na recepção.
            </Text>
          </View>
          <Switch value={checkinEnabled} onValueChange={setCheckinEnabled} thumbColor="#FFF" />
        </View>
      </View>

      <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Planos aceitos</Text>
        <Text style={[styles.smallText, { color: theme.muted }]}>
          {acceptAllPlans ? "Todos os planos Avity" : selectedPlans.map((p) => `R$ ${p}`).join(" · ")}
        </Text>

        <TouchableOpacity
          style={[styles.fullButton, { backgroundColor: theme.accent }]}
          onPress={() => setActiveTab("planos")}
        >
          <Text style={styles.fullButtonText}>Configurar planos</Text>
        </TouchableOpacity>
      </View>

      <Section title="Próximas aulas" theme={theme} />

      <ClassCard
        theme={theme}
        time="18:00 - 19:00"
        name="Pilates"
        room="Studio A"
        instructor="Carla Mendes"
        spots="8 vagas restantes"
      />

      <ClassCard
        theme={theme}
        time="19:30 - 20:30"
        name="Funcional"
        room="Área externa"
        instructor="Rafael Lima"
        spots="5 vagas restantes"
      />
    </>
  );
}

function CheckinTab({ theme, setScannerOpen, checkinEnabled, setCheckinEnabled }) {
  return (
    <>
      <Header theme={theme} title="Check-in" subtitle="Entrada dos alunos Avity" />

      <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Leitor ativo</Text>
            <Text style={[styles.smallText, { color: theme.muted }]}>
              Use para liberar acesso na recepção.
            </Text>
          </View>
          <Switch value={checkinEnabled} onValueChange={setCheckinEnabled} thumbColor="#FFF" />
        </View>

        <TouchableOpacity style={[styles.fullButton, { backgroundColor: theme.accent }]} onPress={() => setScannerOpen(true)}>
          <Text style={styles.fullButtonText}>Abrir leitor</Text>
        </TouchableOpacity>
      </View>

      <Section title="Últimos check-ins" theme={theme} />

      {[
        ["08:12", "Mariana S.", "Plano R$ 99,90"],
        ["08:24", "Carlos A.", "Plano R$ 69,90"],
        ["09:02", "Fernanda L.", "Plano R$ 129,90"],
        ["10:15", "João M.", "Plano R$ 169,90"],
      ].map((item, index) => (
        <View key={index} style={[styles.listCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.listTime, { color: theme.accent }]}>{item[0]}</Text>
          <Text style={[styles.listTitle, { color: theme.text }]}>{item[1]}</Text>
          <Text style={[styles.listSub, { color: theme.muted }]}>{item[2]}</Text>
        </View>
      ))}
    </>
  );
}

function PlansTab({ theme, selectedPlans, togglePlan, acceptAllPlans, enableAllPlans }) {
  return (
    <>
      <Header theme={theme} title="Planos" subtitle="Escolha onde sua academia aparece" />

      <TouchableOpacity
        style={[
          styles.planCard,
          {
            backgroundColor: acceptAllPlans ? theme.accent : theme.card,
            borderColor: acceptAllPlans ? theme.accent : theme.border,
          },
        ]}
        onPress={enableAllPlans}
      >
        <Text style={[styles.planValue, { color: acceptAllPlans ? "#080C0B" : theme.text }]}>
          Todos os planos
        </Text>
        <Text style={[styles.smallText, { color: acceptAllPlans ? "#112018" : theme.muted }]}>
          Sua academia aparece para todos os alunos Avity.
        </Text>
      </TouchableOpacity>

      <Section title="Planos individuais" theme={theme} />

      {planOptions.map((plan) => {
        const active = selectedPlans.includes(plan);

        return (
          <TouchableOpacity
            key={plan}
            style={[
              styles.planCard,
              {
                backgroundColor: active ? theme.accent : theme.card,
                borderColor: active ? theme.accent : theme.border,
              },
            ]}
            onPress={() => togglePlan(plan)}
          >
            <Text style={[styles.planValue, { color: active ? "#080C0B" : theme.text }]}>
              R$ {plan}
            </Text>
            <Text style={[styles.smallText, { color: active ? "#112018" : theme.muted }]}>
              {active ? "Incluído no app dos alunos" : "Não aparecerá neste plano"}
            </Text>
          </TouchableOpacity>
        );
      })}
    </>
  );
}

function ClassesTab({ theme }) {
  return (
    <>
      <Header theme={theme} title="Aulas" subtitle="Agenda da academia" />

      <ClassCard theme={theme} time="07:00 - 08:00" name="Musculação assistida" room="Sala principal" instructor="Bruno Alves" spots="12 vagas restantes" />
      <ClassCard theme={theme} time="18:00 - 19:00" name="Pilates" room="Studio A" instructor="Carla Mendes" spots="8 vagas restantes" />
      <ClassCard theme={theme} time="19:30 - 20:30" name="Funcional" room="Área externa" instructor="Rafael Lima" spots="5 vagas restantes" />
      <ClassCard theme={theme} time="20:45 - 21:30" name="Bike indoor" room="Studio B" instructor="Ana Paula" spots="3 vagas restantes" />
    </>
  );
}

function WalletTab({ theme, walletValue, withdrawValue, setWithdrawValue, bank, setBank, requestWithdraw }) {
  const updateBank = (key, value) => setBank({ ...bank, [key]: value });

  return (
    <>
      <Header theme={theme} title="Carteira" subtitle="Repasses e saques da academia" />

      <View style={[styles.walletBig, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.cardLabel, { color: theme.muted }]}>SALDO DISPONÍVEL</Text>
        <Text style={[styles.walletValue, { color: theme.text }]}>R$ {walletValue}</Text>
        <Text style={[styles.smallText, { color: theme.muted }]}>
          Baseado nos check-ins válidos e repasses Avity.
        </Text>
      </View>

      <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Dados bancários</Text>
        <Text style={[styles.warningText, { color: theme.gold }]}>
          A conta deve ser da mesma titularidade e CNPJ do cadastro. Pix obrigatório em CNPJ.
        </Text>

        <BankInput theme={theme} label="Titular da conta" value={bank.holder} onChangeText={(v) => updateBank("holder", v)} />
        <BankInput theme={theme} label="CNPJ do cadastro" value={bank.cnpj} onChangeText={(v) => updateBank("cnpj", v)} />
        <BankInput theme={theme} label="Banco" value={bank.bankName} onChangeText={(v) => updateBank("bankName", v)} />
        <BankInput theme={theme} label="Agência" value={bank.agency} onChangeText={(v) => updateBank("agency", v)} />
        <BankInput theme={theme} label="Conta com dígito" value={bank.account} onChangeText={(v) => updateBank("account", v)} />
        <BankInput theme={theme} label="Tipo de conta" value={bank.accountType} onChangeText={(v) => updateBank("accountType", v)} />
        <BankInput theme={theme} label="Pix CNPJ obrigatório" value={bank.pixCnpj} onChangeText={(v) => updateBank("pixCnpj", v)} />
      </View>

      <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Solicitar saque</Text>

        <TextInput
          value={withdrawValue}
          onChangeText={setWithdrawValue}
          placeholder="Valor do saque"
          placeholderTextColor={theme.muted}
          keyboardType="numeric"
          style={[styles.input, { color: theme.text, borderColor: theme.border }]}
        />

        <TouchableOpacity style={[styles.fullButton, { backgroundColor: theme.accent }]} onPress={requestWithdraw}>
          <Text style={styles.fullButtonText}>Solicitar saque</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

function SettingsTab({ theme, themeKey, setThemeKey, online, setOnline, checkinEnabled, setCheckinEnabled }) {
  return (
    <>
      <Header theme={theme} title="Ajustes" subtitle="Configurações da academia" />

      <Section title="Tema do app" theme={theme} />

      <View style={styles.themeGrid}>
        {Object.keys(themes).map((key) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.themeButton,
              {
                backgroundColor: themes[key].card,
                borderColor: themeKey === key ? theme.accent : theme.border,
              },
            ]}
            onPress={() => setThemeKey(key)}
          >
            <Text style={[styles.themeButtonText, { color: themes[key].text }]}>
              {themes[key].name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <ConfigRow theme={theme} title="Academia online" value={online} setValue={setOnline} />
        <ConfigRow theme={theme} title="Check-in ativo" value={checkinEnabled} setValue={setCheckinEnabled} />
      </View>

      <LocationBox theme={theme} />

      <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Perfil público</Text>
        <InfoRow theme={theme} label="Nome" value="Avity Fitness Prime" />
        <InfoRow theme={theme} label="Modalidades" value="Musculação · Pilates · Funcional · Bike" />
        <InfoRow theme={theme} label="Horário" value="Seg a Sex · 06:00 às 23:00" />
        <InfoRow theme={theme} label="Estrutura" value="Estacionamento · Vestiário · Personal" />
      </View>
    </>
  );
}

function LocationBox({ theme }) {
  return (
    <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.cardTitle, { color: theme.text }]}>Localização da academia</Text>
      <Text style={[styles.smallText, { color: theme.muted }]}>
        Usada para aparecer para alunos próximos por bairro, cidade ou região.
      </Text>

      <View style={[styles.locationPill, { borderColor: theme.border }]}>
        <Text style={[styles.locationText, { color: theme.text }]}>
          📍 Av. Paulista, São Paulo · SP
        </Text>
      </View>

      <TouchableOpacity style={[styles.fullButton, { backgroundColor: theme.accent }]}>
        <Text style={styles.fullButtonText}>Ativar localização</Text>
      </TouchableOpacity>
    </View>
  );
}

function ClassCard({ theme, time, name, room, instructor, spots }) {
  return (
    <View style={[styles.classCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.classTime, { color: theme.accent }]}>{time}</Text>
      <Text style={[styles.className, { color: theme.text }]}>{name} · {room}</Text>
      <Text style={[styles.classSub, { color: theme.muted }]}>Instrutor: {instructor}</Text>
      <Text style={[styles.classSpots, { color: theme.accent }]}>{spots}</Text>
    </View>
  );
}

function BottomMenu({ theme, activeTab, setActiveTab }) {
  const items = [
    ["home", "🏠", "Início"],
    ["checkin", "▣", "Check-in"],
    ["planos", "💳", "Planos"],
    ["aulas", "🏋️", "Aulas"],
    ["carteira", "💰", "Carteira"],
    ["ajustes", "⚙️", "Ajustes"],
  ];

  return (
    <View style={[styles.bottomMenu, { backgroundColor: theme.menu, borderTopColor: theme.border }]}>
      {items.map(([key, icon, label]) => (
        <TouchableOpacity key={key} style={styles.menuItem} onPress={() => setActiveTab(key)}>
          <Text style={[styles.menuIcon, { color: activeTab === key ? theme.accent : theme.muted }]}>
            {icon}
          </Text>
          <Text style={[styles.menuText, { color: activeTab === key ? theme.accent : theme.muted }]}>
            {label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function Header({ theme, title, subtitle }) {
  return (
    <View style={styles.header}>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: theme.muted }]}>{subtitle}</Text>
    </View>
  );
}

function MiniCard({ theme, value, label }) {
  return (
    <View style={[styles.miniCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.miniValue, { color: theme.accent }]}>{value}</Text>
      <Text style={[styles.miniLabel, { color: theme.muted }]}>{label}</Text>
    </View>
  );
}

function Section({ title, theme }) {
  return <Text style={[styles.sectionTitle, { color: theme.text }]}>{title}</Text>;
}

function BankInput({ theme, label, value, onChangeText }) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={label}
      placeholderTextColor={theme.muted}
      style={[styles.bankInput, { color: theme.text, borderColor: theme.border }]}
    />
  );
}

function ConfigRow({ theme, title, value, setValue }) {
  return (
    <View style={styles.configRow}>
      <Text style={[styles.configText, { color: theme.text }]}>{title}</Text>
      <Switch value={value} onValueChange={setValue} thumbColor="#FFF" />
    </View>
  );
}

function InfoRow({ theme, label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={[styles.infoLabel, { color: theme.muted }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 20 },
  scrollContent: { paddingTop: 58, paddingBottom: 170 },

  toast: {
    position: "absolute",
    top: Platform.OS === "ios" ? 58 : 34,
    left: 20,
    right: 20,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    zIndex: 99,
  },
  toastTitle: { fontFamily: "LeagueSpartan_700Bold", fontSize: 19 },
  toastMessage: { fontFamily: "LeagueSpartan_400Regular", fontSize: 14, marginTop: 4 },

  header: { marginBottom: 24 },
  title: { fontFamily: "LeagueSpartan_700Bold", fontSize: 34 },
  subtitle: { fontFamily: "LeagueSpartan_400Regular", fontSize: 16, marginTop: 4 },

  onlineCard: {
    borderRadius: 30,
    padding: 26,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  onlineLabel: { fontFamily: "LeagueSpartan_700Bold", fontSize: 13, letterSpacing: 1.5 },
  onlineText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 52, marginTop: 4 },
  onlineDesc: { fontFamily: "LeagueSpartan_400Regular", fontSize: 15, marginTop: 2 },

  checkinHero: {
    borderRadius: 28,
    padding: 22,
    marginBottom: 16,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  heroEmoji: { fontSize: 42, fontFamily: "LeagueSpartan_700Bold" },

  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 16 },
  miniCard: { width: "48%", borderRadius: 22, padding: 18, borderWidth: 1 },
  miniValue: { fontFamily: "LeagueSpartan_700Bold", fontSize: 28 },
  miniLabel: { fontFamily: "LeagueSpartan_400Regular", fontSize: 14, marginTop: 5 },

  box: { borderRadius: 26, padding: 22, marginBottom: 24, borderWidth: 1 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardTitle: { fontFamily: "LeagueSpartan_700Bold", fontSize: 24 },
  smallText: { fontFamily: "LeagueSpartan_400Regular", fontSize: 14, marginTop: 4 },

  sectionTitle: { fontFamily: "LeagueSpartan_700Bold", fontSize: 24, marginBottom: 12, marginTop: 4 },

  classCard: { borderRadius: 24, padding: 20, borderWidth: 1, marginBottom: 12 },
  classTime: { fontFamily: "LeagueSpartan_700Bold", fontSize: 16 },
  className: { fontFamily: "LeagueSpartan_700Bold", fontSize: 22, marginTop: 5 },
  classSub: { fontFamily: "LeagueSpartan_400Regular", fontSize: 15, marginTop: 4 },
  classSpots: { fontFamily: "LeagueSpartan_700Bold", fontSize: 15, marginTop: 10 },

  listCard: { borderRadius: 22, padding: 20, borderWidth: 1, marginBottom: 12 },
  listTime: { fontFamily: "LeagueSpartan_700Bold", fontSize: 16 },
  listTitle: { fontFamily: "LeagueSpartan_700Bold", fontSize: 21, marginTop: 4 },
  listSub: { fontFamily: "LeagueSpartan_400Regular", fontSize: 15, marginTop: 3 },

  planCard: { borderRadius: 24, padding: 22, borderWidth: 1, marginBottom: 12 },
  planValue: { fontFamily: "LeagueSpartan_700Bold", fontSize: 28 },

  walletBig: { borderRadius: 30, padding: 26, borderWidth: 1, marginBottom: 18 },
  cardLabel: { fontFamily: "LeagueSpartan_700Bold", fontSize: 13, letterSpacing: 1.5 },
  walletValue: { fontFamily: "LeagueSpartan_700Bold", fontSize: 42, marginTop: 8 },
  warningText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 14, lineHeight: 20, marginTop: 10, marginBottom: 14 },

  bankInput: {
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 15,
    marginTop: 10,
    fontFamily: "LeagueSpartan_500Medium",
    fontSize: 16,
  },

  input: {
    height: 54,
    borderRadius: 18,
    borderWidth: 1,
    marginTop: 16,
    marginBottom: 14,
    paddingHorizontal: 16,
    fontFamily: "LeagueSpartan_700Bold",
    fontSize: 22,
  },

  fullButton: {
    height: 56,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 14,
    marginBottom: 8,
  },
  fullButtonText: { fontFamily: "LeagueSpartan_700Bold", color: "#080C0B", fontSize: 15 },

  themeGrid: { flexDirection: "row", gap: 10, marginBottom: 22 },
  themeButton: {
    flex: 1,
    height: 58,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  themeButtonText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 14 },

  configRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8 },
  configText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 19 },

  locationPill: { borderWidth: 1, borderRadius: 18, padding: 16, marginTop: 18 },
  locationText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 16 },

  infoRow: { marginTop: 16 },
  infoLabel: { fontFamily: "LeagueSpartan_400Regular", fontSize: 13 },
  infoValue: { fontFamily: "LeagueSpartan_700Bold", fontSize: 18, marginTop: 4 },

  bottomMenu: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 96,
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 10,
    paddingBottom: 16,
  },
  menuItem: { alignItems: "center", justifyContent: "center", minWidth: 48 },
  menuIcon: { fontSize: 21, marginBottom: 4 },
  menuText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 11 },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.58)",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  modalBox: { borderRadius: 28, padding: 24 },
  fakeScanner: {
    height: 190,
    borderRadius: 24,
    borderWidth: 2,
    borderStyle: "dashed",
    marginTop: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  scannerIcon: { fontSize: 54, color: "#F8F3EA" },
  scannerText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 15, marginTop: 8 },
  cancelText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 15, textAlign: "center", marginTop: 8 },
});
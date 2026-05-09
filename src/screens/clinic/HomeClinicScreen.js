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
  Platform,
  KeyboardAvoidingView,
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
    gold: "#D8B96F",
    success: "#23C46E",
    border: "rgba(248,243,234,0.09)",
  },
  light: {
    name: "Claro",
    bg: "#F4EFE6",
    card: "#FFFFFF",
    menu: "#FFFDF8",
    text: "#111816",
    muted: "#766F64",
    gold: "#9B793E",
    success: "#159957",
    border: "rgba(17,24,22,0.1)",
  },
  emerald: {
    name: "Esmeralda",
    bg: "#061F1A",
    card: "#0D2B25",
    menu: "#08241F",
    text: "#FFFFFF",
    muted: "#D3ECE3",
    gold: "#D8B96F",
    success: "#38E88E",
    border: "rgba(255,255,255,0.12)",
  },
};

export default function HomeClinicScreen() {
  const [activeTab, setActiveTab] = useState("home");
  const [themeKey, setThemeKey] = useState("dark");
  const [online, setOnline] = useState(true);
  const [urgent, setUrgent] = useState(true);
  const [autoAccept, setAutoAccept] = useState(true);
  const [minAutoValue, setMinAutoValue] = useState("150");
  const [urgentValue, setUrgentValue] = useState("280");
  const [withdrawValue, setWithdrawValue] = useState("");
  const [counterValue, setCounterValue] = useState("");
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [toast, setToast] = useState(null);

  const [bank, setBank] = useState({
    bankName: "",
    agency: "",
    account: "",
    accountType: "",
    pixCnpj: "",
    holder: "",
    cnpj: "",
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

  const increaseValue = () => {
    setMinAutoValue(String(Number(minAutoValue || 0) + 10));
  };

  const decreaseValue = () => {
    setMinAutoValue(String(Math.max(0, Number(minAutoValue || 0) - 10)));
  };

  const requestWithdraw = () => {
    if (!withdrawValue || Number(withdrawValue) <= 0) {
      notify("Valor obrigatório", "Informe o valor que deseja sacar.");
      return;
    }

    if (!bank.pixCnpj || !bank.cnpj || !bank.holder) {
      notify("Dados bancários incompletos", "Preencha CNPJ, titularidade e chave Pix CNPJ.");
      return;
    }

    notify("Saque solicitado", `Pedido de saque de R$ ${withdrawValue} enviado para análise.`);
    setWithdrawValue("");
  };

  const acceptProposal = (name) => {
    notify("Proposta aceita", `A confirmação foi enviada para ${name}.`);
  };

  const sendCounterOffer = () => {
    if (!counterValue || Number(counterValue) <= 0) {
      notify("Informe um valor", "Digite o valor da contraproposta.");
      return;
    }

    notify("Contraproposta enviada", `Valor de R$ ${counterValue} enviado ao paciente.`);
    setCounterValue("");
    setSelectedProposal(null);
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
            urgent={urgent}
            setUrgent={setUrgent}
            urgentValue={urgentValue}
            setUrgentValue={setUrgentValue}
            autoAccept={autoAccept}
            setAutoAccept={setAutoAccept}
            minAutoValue={minAutoValue}
            setMinAutoValue={setMinAutoValue}
            increaseValue={increaseValue}
            decreaseValue={decreaseValue}
            setActiveTab={setActiveTab}
            acceptProposal={acceptProposal}
            setSelectedProposal={setSelectedProposal}
          />
        )}

        {activeTab === "negocia" && (
          <NegociaTab
            theme={theme}
            acceptProposal={acceptProposal}
            setSelectedProposal={setSelectedProposal}
          />
        )}

        {activeTab === "agenda" && <AgendaTab theme={theme} />}

        {activeTab === "carteira" && (
          <CarteiraTab
            theme={theme}
            withdrawValue={withdrawValue}
            setWithdrawValue={setWithdrawValue}
            requestWithdraw={requestWithdraw}
            bank={bank}
            setBank={setBank}
          />
        )}

        {activeTab === "ajustes" && (
          <AjustesTab
            theme={theme}
            themeKey={themeKey}
            setThemeKey={setThemeKey}
            online={online}
            setOnline={setOnline}
            urgent={urgent}
            setUrgent={setUrgent}
            urgentValue={urgentValue}
            setUrgentValue={setUrgentValue}
            autoAccept={autoAccept}
            setAutoAccept={setAutoAccept}
            minAutoValue={minAutoValue}
            setMinAutoValue={setMinAutoValue}
            increaseValue={increaseValue}
            decreaseValue={decreaseValue}
          />
        )}
      </ScrollView>

      <BottomMenu theme={theme} activeTab={activeTab} setActiveTab={setActiveTab} />

      <Modal visible={!!selectedProposal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: theme.card }]}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Contraproposta</Text>
            <Text style={[styles.smallText, { color: theme.muted }]}>
              Envie um novo valor para o paciente analisar.
            </Text>

            <TextInput
              value={counterValue}
              onChangeText={setCounterValue}
              keyboardType="numeric"
              placeholder="Ex: 180"
              placeholderTextColor={theme.muted}
              style={[styles.input, { color: theme.text, borderColor: theme.border }]}
            />

            <TouchableOpacity style={[styles.fullButton, { backgroundColor: theme.gold }]} onPress={sendCounterOffer}>
              <Text style={styles.fullButtonText}>Enviar contraproposta</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setSelectedProposal(null)}>
              <Text style={[styles.cancelText, { color: theme.muted }]}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

function HomeTab(props) {
  const { theme, online, setOnline, urgent, setUrgent, urgentValue, setUrgentValue } = props;

  return (
    <>
      <Header theme={theme} title="Clínica Avity" subtitle="Painel operacional" />

      <View style={[styles.onlineCard, { backgroundColor: online ? theme.success : theme.card }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.onlineLabel, { color: online ? "#04120B" : theme.muted }]}>STATUS</Text>
          <Text style={[styles.onlineText, { color: online ? "#04120B" : theme.text }]}>
            {online ? "Online" : "Offline"}
          </Text>
          <Text style={[styles.onlineDesc, { color: online ? "#062515" : theme.muted }]}>
            {online ? "Aparecendo para pacientes agora" : "Oculta para novos pacientes"}
          </Text>
        </View>
        <Switch value={online} onValueChange={setOnline} thumbColor="#FFF" />
      </View>

      <View style={styles.grid}>
        <MiniCard theme={theme} value="8" label="Propostas" />
        <MiniCard theme={theme} value="12" label="Hoje" />
        <MiniCard theme={theme} value="R$ 4.820" label="Previsto" />
        <MiniCard theme={theme} value="96%" label="Aceitação" />
      </View>

      <AutoAcceptBox {...props} />

      <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Atende urgência?</Text>
            <Text style={[styles.smallText, { color: theme.muted }]}>
              Essa opção aparece para pacientes que buscam atendimento urgente.
            </Text>
          </View>
          <Switch value={urgent} onValueChange={setUrgent} thumbColor="#FFF" />
        </View>

        <View style={styles.moneyLine}>
          <Text style={[styles.currency, { color: theme.gold }]}>R$</Text>
          <TextInput
            value={urgentValue}
            onChangeText={setUrgentValue}
            keyboardType="numeric"
            style={[styles.moneyInput, { color: theme.text, borderColor: theme.border }]}
          />
        </View>
      </View>

      <LocationBox theme={theme} />

      <Section title="Propostas recentes" theme={theme} />

      <ProposalCard
        theme={theme}
        name="Mariana S."
        type="Clínico geral"
        value="R$ 180"
        status="Aceita automaticamente"
        automatic
        onAccept={() => props.acceptProposal("Mariana S.")}
        onCounter={() => props.setSelectedProposal("Mariana S.")}
      />

      <ProposalCard
        theme={theme}
        name="Carlos A."
        type="Avaliação inicial"
        value="R$ 120"
        status="Aguardando resposta"
        onAccept={() => props.acceptProposal("Carlos A.")}
        onCounter={() => props.setSelectedProposal("Carlos A.")}
      />

      <TouchableOpacity
        style={[styles.fullButton, { backgroundColor: theme.gold }]}
        onPress={() => props.setActiveTab("negocia")}
      >
        <Text style={styles.fullButtonText}>Abrir Avity Negocia</Text>
      </TouchableOpacity>
    </>
  );
}

function AutoAcceptBox({
  theme,
  autoAccept,
  setAutoAccept,
  minAutoValue,
  setMinAutoValue,
  increaseValue,
  decreaseValue,
}) {
  return (
    <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <View style={styles.rowBetween}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Aceite automático</Text>
          <Text style={[styles.smallText, { color: theme.muted }]}>
            Aceita propostas a partir deste valor.
          </Text>
        </View>

        <Switch value={autoAccept} onValueChange={setAutoAccept} thumbColor="#FFF" />
      </View>

      <View style={styles.autoMoneyRow}>
        <TouchableOpacity style={[styles.roundButton, { borderColor: theme.border }]} onPress={decreaseValue}>
          <Text style={[styles.roundText, { color: theme.text }]}>−</Text>
        </TouchableOpacity>

        <View style={[styles.moneyInputBox, { borderColor: theme.border }]}>
          <Text style={[styles.currency, { color: theme.gold }]}>R$</Text>
          <TextInput
            value={minAutoValue}
            onChangeText={setMinAutoValue}
            keyboardType="numeric"
            style={[styles.inlineMoneyInput, { color: theme.text }]}
          />
        </View>

        <TouchableOpacity style={[styles.roundButton, { borderColor: theme.border }]} onPress={increaseValue}>
          <Text style={[styles.roundText, { color: theme.text }]}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function AgendaTab({ theme }) {
  const agenda = [
    {
      day: "Hoje",
      date: "06 Mai",
      time: "09:00",
      patient: "Maria Silva",
      type: "Consulta clínica",
      phone: "(11) 99922-1020",
      status: "Confirmado",
    },
    {
      day: "Hoje",
      date: "06 Mai",
      time: "10:30",
      patient: "Carlos Augusto",
      type: "Retorno",
      phone: "(11) 98810-3044",
      status: "Aguardando chegada",
    },
    {
      day: "Amanhã",
      date: "07 Mai",
      time: "14:00",
      patient: "Fernanda Lima",
      type: "Avaliação inicial",
      phone: "(11) 97740-8122",
      status: "Confirmado",
    },
  ];

  return (
    <>
      <Header theme={theme} title="Agenda" subtitle="Atendimentos organizados por dia" />

      {agenda.map((item, index) => (
        <View key={index} style={[styles.agendaCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={styles.agendaTop}>
            <View>
              <Text style={[styles.agendaDay, { color: theme.gold }]}>{item.day} · {item.date}</Text>
              <Text style={[styles.agendaTime, { color: theme.text }]}>{item.time}</Text>
            </View>

            <View style={[styles.statusPill, { backgroundColor: theme.gold }]}>
              <Text style={styles.statusPillText}>{item.status}</Text>
            </View>
          </View>

          <Text style={[styles.patient, { color: theme.text }]}>{item.patient}</Text>
          <Text style={[styles.listSub, { color: theme.muted }]}>{item.type}</Text>
          <Text style={[styles.listSub, { color: theme.muted }]}>Contato: {item.phone}</Text>
        </View>
      ))}
    </>
  );
}

function CarteiraTab({ theme, withdrawValue, setWithdrawValue, requestWithdraw, bank, setBank }) {
  const updateBank = (key, value) => setBank({ ...bank, [key]: value });

  return (
    <>
      <Header theme={theme} title="Carteira" subtitle="Saldo, saque e dados bancários" />

      <View style={[styles.walletBig, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.cardLabel, { color: theme.muted }]}>SALDO DISPONÍVEL</Text>
        <Text style={[styles.walletValue, { color: theme.text }]}>R$ 2.430,80</Text>
        <Text style={[styles.smallText, { color: theme.muted }]}>Valor liberado para saque</Text>
      </View>

      <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Dados bancários</Text>
        <Text style={[styles.warningText, { color: theme.gold }]}>
          A conta deve ser da mesma titularidade e CNPJ do cadastro. A chave Pix obrigatoriamente deve ser CNPJ.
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

        <TouchableOpacity style={[styles.fullButton, { backgroundColor: theme.gold }]} onPress={requestWithdraw}>
          <Text style={styles.fullButtonText}>Solicitar saque</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

function NegociaTab({ theme, acceptProposal, setSelectedProposal }) {
  return (
    <>
      <Header theme={theme} title="Avity Negocia" subtitle="Propostas e contrapropostas" />

      {[
        ["Fernanda L.", "Consulta dermatologia", "R$ 230", "Nova proposta"],
        ["João M.", "Clínico geral", "R$ 160", "Dentro do aceite automático"],
        ["Patrícia R.", "Avaliação inicial", "R$ 90", "Abaixo do mínimo"],
      ].map((p, index) => (
        <ProposalCard
          key={index}
          theme={theme}
          name={p[0]}
          type={p[1]}
          value={p[2]}
          status={p[3]}
          automatic={p[3].includes("automático")}
          onAccept={() => acceptProposal(p[0])}
          onCounter={() => setSelectedProposal(p[0])}
        />
      ))}
    </>
  );
}

function AjustesTab(props) {
  const { theme, themeKey, setThemeKey, online, setOnline, urgent, setUrgent } = props;

  return (
    <>
      <Header theme={theme} title="Ajustes" subtitle="Configurações da clínica" />

      <Section title="Tema do app" theme={theme} />

      <View style={styles.themeGrid}>
        {Object.keys(themes).map((key) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.themeButton,
              {
                backgroundColor: themes[key].card,
                borderColor: themeKey === key ? theme.gold : theme.border,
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
        <ConfigRow theme={theme} title="Clínica online" value={online} setValue={setOnline} />
        <ConfigRow theme={theme} title="Atende urgência" value={urgent} setValue={setUrgent} />
      </View>

      <AutoAcceptBox {...props} />

      <LocationBox theme={theme} />
    </>
  );
}

function LocationBox({ theme }) {
  return (
    <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.cardTitle, { color: theme.text }]}>Localização da clínica</Text>
      <Text style={[styles.smallText, { color: theme.muted }]}>
        Usada para aparecer para pacientes próximos, por bairro, cidade ou região.
      </Text>

      <View style={[styles.locationPill, { borderColor: theme.border }]}>
        <Text style={[styles.locationText, { color: theme.text }]}>📍 Av. Paulista, São Paulo · SP</Text>
      </View>

      <TouchableOpacity style={[styles.fullButton, { backgroundColor: theme.gold }]}>
        <Text style={styles.fullButtonText}>Ativar localização</Text>
      </TouchableOpacity>
    </View>
  );
}

function BottomMenu({ theme, activeTab, setActiveTab }) {
  const items = [
    ["home", "🏠", "Início"],
    ["negocia", "🤝", "Negocia"],
    ["agenda", "📅", "Agenda"],
    ["carteira", "💰", "Carteira"],
    ["ajustes", "⚙️", "Ajustes"],
  ];

  return (
    <View style={[styles.bottomMenu, { backgroundColor: theme.menu, borderTopColor: theme.border }]}>
      {items.map(([key, icon, label]) => (
        <TouchableOpacity key={key} style={styles.menuItem} onPress={() => setActiveTab(key)}>
          <Text style={styles.menuIcon}>{icon}</Text>
          <Text style={[styles.menuText, { color: activeTab === key ? theme.gold : theme.muted }]}>
            {label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function ProposalCard({ theme, name, type, value, status, automatic, onAccept, onCounter }) {
  return (
    <View style={[styles.proposalCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <View style={styles.rowBetween}>
        <View>
          <Text style={[styles.patient, { color: theme.text }]}>{name}</Text>
          <Text style={[styles.smallText, { color: theme.muted }]}>{type}</Text>
        </View>
        <Text style={[styles.proposalValue, { color: theme.gold }]}>{value}</Text>
      </View>

      <Text style={[styles.status, { color: automatic ? theme.success : theme.muted }]}>
        {status}
      </Text>

      {!automatic && (
        <View style={styles.proposalActions}>
          <TouchableOpacity style={[styles.outlineButton, { borderColor: theme.border }]} onPress={onCounter}>
            <Text style={[styles.outlineText, { color: theme.text }]}>Contraproposta</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.goldSmallButton, { backgroundColor: theme.gold }]} onPress={onAccept}>
            <Text style={styles.fullButtonText}>Aceitar</Text>
          </TouchableOpacity>
        </View>
      )}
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
      <Text style={[styles.miniValue, { color: theme.gold }]}>{value}</Text>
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

const styles = StyleSheet.create({
  app: { flex: 1 },
  container: { flex: 1, paddingHorizontal: 20 },
  scrollContent: { paddingTop: 58, paddingBottom: 160 },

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

  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 16 },
  miniCard: { width: "48%", borderRadius: 22, padding: 18, borderWidth: 1 },
  miniValue: { fontFamily: "LeagueSpartan_700Bold", fontSize: 28 },
  miniLabel: { fontFamily: "LeagueSpartan_400Regular", fontSize: 14, marginTop: 5 },

  box: { borderRadius: 26, padding: 22, marginBottom: 24, borderWidth: 1 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardTitle: { fontFamily: "LeagueSpartan_700Bold", fontSize: 24 },
  smallText: { fontFamily: "LeagueSpartan_400Regular", fontSize: 14, marginTop: 4 },

  autoMoneyRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 20 },
  roundButton: {
    width: 48,
    height: 48,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  roundText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 26 },
  moneyInputBox: {
    flex: 1,
    height: 52,
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  currency: { fontFamily: "LeagueSpartan_700Bold", fontSize: 21, marginRight: 8 },
  inlineMoneyInput: { flex: 1, fontFamily: "LeagueSpartan_700Bold", fontSize: 24, padding: 0 },

  moneyLine: { flexDirection: "row", alignItems: "center", marginTop: 18 },
  moneyInput: {
    flex: 1,
    height: 52,
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontFamily: "LeagueSpartan_700Bold",
    fontSize: 22,
  },

  locationPill: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginTop: 18,
  },
  locationText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 16 },

  sectionTitle: { fontFamily: "LeagueSpartan_700Bold", fontSize: 24, marginBottom: 12, marginTop: 4 },

  proposalCard: { borderRadius: 24, padding: 20, borderWidth: 1, marginBottom: 12 },
  patient: { fontFamily: "LeagueSpartan_700Bold", fontSize: 22 },
  proposalValue: { fontFamily: "LeagueSpartan_700Bold", fontSize: 25 },
  status: { fontFamily: "LeagueSpartan_700Bold", fontSize: 14, marginTop: 16 },
  proposalActions: { flexDirection: "row", gap: 10, marginTop: 16 },
  outlineButton: {
    flex: 1,
    height: 44,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  outlineText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 14 },
  goldSmallButton: { flex: 1, height: 44, borderRadius: 15, alignItems: "center", justifyContent: "center" },

  agendaCard: { borderRadius: 24, padding: 20, borderWidth: 1, marginBottom: 12 },
  agendaTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 },
  agendaDay: { fontFamily: "LeagueSpartan_700Bold", fontSize: 15 },
  agendaTime: { fontFamily: "LeagueSpartan_700Bold", fontSize: 34, marginTop: 2 },
  statusPill: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 14 },
  statusPillText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 12, color: "#080C0B" },
  listSub: { fontFamily: "LeagueSpartan_400Regular", fontSize: 15, marginTop: 3 },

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

  fullButton: {
    height: 56,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 14,
    marginBottom: 8,
  },
  fullButtonText: { fontFamily: "LeagueSpartan_700Bold", color: "#080C0B", fontSize: 15 },

  bottomMenu: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 92,
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 10,
    paddingBottom: 16,
  },
  menuItem: { alignItems: "center", justifyContent: "center", minWidth: 58 },
  menuIcon: { fontSize: 22, marginBottom: 4 },
  menuText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 12 },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.58)",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  modalBox: { borderRadius: 28, padding: 24 },
  cancelText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 15, textAlign: "center", marginTop: 8 },
});
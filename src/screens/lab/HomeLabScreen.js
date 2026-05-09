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
    accent: "#16A34A",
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
    accent: "#159957",
    gold: "#9B793E",
    border: "rgba(17,24,22,0.1)",
  },
  blue: {
    name: "Lab Blue",
    bg: "#07111F",
    card: "#101C2E",
    menu: "#0B1728",
    text: "#F3F8FF",
    muted: "#AFC2D8",
    accent: "#5DB7FF",
    gold: "#D8B96F",
    border: "rgba(243,248,255,0.1)",
  },
};

export default function HomeLabScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState("home");
  const [themeKey, setThemeKey] = useState("dark");
  const [online, setOnline] = useState(true);
  const [homeCollection, setHomeCollection] = useState(true);
  const [urgentCollection, setUrgentCollection] = useState(true);
  const [autoAccept, setAutoAccept] = useState(true);
  const [minAutoValue, setMinAutoValue] = useState("120");
  const [homeFee, setHomeFee] = useState("35");
  const [urgentFee, setUrgentFee] = useState("80");
  const [withdrawValue, setWithdrawValue] = useState("");
  const [toast, setToast] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [counterValue, setCounterValue] = useState("");

  const [bank, setBank] = useState({
    holder: "",
    cnpj: "",
    bankName: "",
    agency: "",
    account: "",
    accountType: "",
    pixCnpj: "",
  });

  const [exams, setExams] = useState([
    { name: "Hemograma completo", price: "45", time: "24h", active: true },
    { name: "Glicemia em jejum", price: "28", time: "12h", active: true },
    { name: "Colesterol total", price: "38", time: "24h", active: true },
    { name: "TSH", price: "55", time: "48h", active: false },
  ]);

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

  const updateExam = (index, key, value) => {
    const copy = [...exams];
    copy[index][key] = value;
    setExams(copy);
  };

  const addExam = () => {
    setExams([...exams, { name: "", price: "", time: "", active: true }]);
  };

  const acceptOrder = (patient) => {
    notify("Pedido aceito", `O paciente ${patient} recebeu a confirmação.`);
  };

  const sendCounterOffer = () => {
    if (!counterValue || Number(counterValue) <= 0) {
      notify("Valor obrigatório", "Digite o valor da contraproposta.");
      return;
    }

    notify("Contraproposta enviada", `Novo valor de R$ ${counterValue} enviado ao paciente.`);
    setCounterValue("");
    setSelectedOrder(null);
  };

  const requestWithdraw = () => {
    if (!withdrawValue || Number(withdrawValue) <= 0) {
      notify("Valor obrigatório", "Informe o valor do saque.");
      return;
    }

    if (!bank.holder || !bank.cnpj || !bank.pixCnpj) {
      notify("Dados bancários incompletos", "Preencha titular, CNPJ e Pix CNPJ.");
      return;
    }

    notify("Saque solicitado", `Solicitação de R$ ${withdrawValue} enviada para análise.`);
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
            homeCollection={homeCollection}
            setHomeCollection={setHomeCollection}
            urgentCollection={urgentCollection}
            setUrgentCollection={setUrgentCollection}
            homeFee={homeFee}
            setHomeFee={setHomeFee}
            urgentFee={urgentFee}
            setUrgentFee={setUrgentFee}
            autoAccept={autoAccept}
            setAutoAccept={setAutoAccept}
            minAutoValue={minAutoValue}
            setMinAutoValue={setMinAutoValue}
            setActiveTab={setActiveTab}
            acceptOrder={acceptOrder}
            setSelectedOrder={setSelectedOrder}
          />
        )}

        {activeTab === "pedidos" && (
          <PedidosTab
            theme={theme}
            acceptOrder={acceptOrder}
            setSelectedOrder={setSelectedOrder}
          />
        )}

        {activeTab === "exames" && (
          <ExamesTab
            theme={theme}
            exams={exams}
            updateExam={updateExam}
            addExam={addExam}
          />
        )}

        {activeTab === "agenda" && <AgendaTab theme={theme} />}

        {activeTab === "carteira" && (
          <CarteiraTab
            theme={theme}
            bank={bank}
            setBank={setBank}
            withdrawValue={withdrawValue}
            setWithdrawValue={setWithdrawValue}
            requestWithdraw={requestWithdraw}
          />
        )}

        {activeTab === "ajustes" && (
          <AjustesTab
            theme={theme}
            themeKey={themeKey}
            setThemeKey={setThemeKey}
            online={online}
            setOnline={setOnline}
            homeCollection={homeCollection}
            setHomeCollection={setHomeCollection}
            urgentCollection={urgentCollection}
            setUrgentCollection={setUrgentCollection}
            autoAccept={autoAccept}
            setAutoAccept={setAutoAccept}
            minAutoValue={minAutoValue}
            setMinAutoValue={setMinAutoValue}
            homeFee={homeFee}
            setHomeFee={setHomeFee}
            urgentFee={urgentFee}
            setUrgentFee={setUrgentFee}
          />
        )}
      </ScrollView>

      <BottomMenu theme={theme} activeTab={activeTab} setActiveTab={setActiveTab} />

      <Modal visible={!!selectedOrder} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: theme.card }]}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Contraproposta</Text>
            <Text style={[styles.smallText, { color: theme.muted }]}>
              Envie outro valor para o paciente analisar.
            </Text>

            <TextInput
              value={counterValue}
              onChangeText={setCounterValue}
              keyboardType="numeric"
              placeholder="Ex: 160"
              placeholderTextColor={theme.muted}
              style={[styles.input, { color: theme.text, borderColor: theme.border }]}
            />

            <TouchableOpacity
              style={[styles.fullButton, { backgroundColor: theme.accent }]}
              onPress={sendCounterOffer}
            >
              <Text style={styles.fullButtonText}>Enviar contraproposta</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setSelectedOrder(null)}>
              <Text style={[styles.cancelText, { color: theme.muted }]}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

function HomeTab(props) {
  const {
    theme,
    online,
    setOnline,
    homeCollection,
    setHomeCollection,
    urgentCollection,
    setUrgentCollection,
    homeFee,
    setHomeFee,
    urgentFee,
    setUrgentFee,
    autoAccept,
    setAutoAccept,
    minAutoValue,
    setMinAutoValue,
    setActiveTab,
    acceptOrder,
    setSelectedOrder,
  } = props;

  return (
    <>
      <Header theme={theme} title="Laboratório" subtitle="Painel operacional" />

      <View style={[styles.onlineCard, { backgroundColor: online ? theme.accent : theme.card }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.onlineLabel, { color: online ? "#03120A" : theme.muted }]}>STATUS</Text>
          <Text style={[styles.onlineText, { color: online ? "#03120A" : theme.text }]}>
            {online ? "Online" : "Offline"}
          </Text>
          <Text style={[styles.onlineDesc, { color: online ? "#062515" : theme.muted }]}>
            {online ? "Aparecendo para pacientes agora" : "Oculto para novos pedidos"}
          </Text>
        </View>
        <Switch value={online} onValueChange={setOnline} thumbColor="#FFF" />
      </View>

      <View style={styles.grid}>
        <MiniCard theme={theme} value="24" label="Exames hoje" />
        <MiniCard theme={theme} value="8" label="Resultados" />
        <MiniCard theme={theme} value="15" label="Pedidos" />
        <MiniCard theme={theme} value="R$ 3.280" label="Previsto" />
      </View>

      <ConfigBox
        theme={theme}
        title="Coleta domiciliar"
        desc="Permite que pacientes solicitem coleta em casa."
        enabled={homeCollection}
        setEnabled={setHomeCollection}
        value={homeFee}
        setValue={setHomeFee}
        label="Taxa da coleta"
      />

      <ConfigBox
        theme={theme}
        title="Atende urgência?"
        desc="Aparece para pacientes que precisam de exames urgentes."
        enabled={urgentCollection}
        setEnabled={setUrgentCollection}
        value={urgentFee}
        setValue={setUrgentFee}
        label="Taxa de urgência"
      />

      <AutoAcceptBox
        theme={theme}
        autoAccept={autoAccept}
        setAutoAccept={setAutoAccept}
        minAutoValue={minAutoValue}
        setMinAutoValue={setMinAutoValue}
      />

      <LocationBox theme={theme} />

      <Section title="Pedidos recentes" theme={theme} />

      <OrderCard
        theme={theme}
        patient="Mariana S."
        exams="Hemograma + Glicemia"
        value="R$ 118"
        type="Coleta domiciliar"
        status="Aceito automaticamente"
        automatic
        onAccept={() => acceptOrder("Mariana S.")}
        onCounter={() => setSelectedOrder("Mariana S.")}
      />

      <OrderCard
        theme={theme}
        patient="Carlos A."
        exams="TSH + Colesterol"
        value="R$ 92"
        type="Retirada no laboratório"
        status="Aguardando resposta"
        onAccept={() => acceptOrder("Carlos A.")}
        onCounter={() => setSelectedOrder("Carlos A.")}
      />

      <TouchableOpacity
        style={[styles.fullButton, { backgroundColor: theme.accent }]}
        onPress={() => setActiveTab("pedidos")}
      >
        <Text style={styles.fullButtonText}>Ver todos os pedidos</Text>
      </TouchableOpacity>
    </>
  );
}

function ExamesTab({ theme, exams, updateExam, addExam }) {
  return (
    <>
      <Header theme={theme} title="Exames" subtitle="Catálogo visível no app do paciente" />

      {exams.map((exam, index) => (
        <View key={index} style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={styles.rowBetween}>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Exame {index + 1}</Text>
            <Switch
              value={exam.active}
              onValueChange={(v) => updateExam(index, "active", v)}
              thumbColor="#FFF"
            />
          </View>

          <TextInput
            value={exam.name}
            onChangeText={(v) => updateExam(index, "name", v)}
            placeholder="Nome do exame"
            placeholderTextColor={theme.muted}
            style={[styles.input, { color: theme.text, borderColor: theme.border }]}
          />

          <View style={styles.inlineFields}>
            <MoneyInput
              theme={theme}
              value={exam.price}
              setValue={(v) => updateExam(index, "price", v)}
              label="Valor"
            />

            <TextInput
              value={exam.time}
              onChangeText={(v) => updateExam(index, "time", v)}
              placeholder="Prazo"
              placeholderTextColor={theme.muted}
              style={[styles.smallInput, { color: theme.text, borderColor: theme.border }]}
            />
          </View>
        </View>
      ))}

      <TouchableOpacity style={[styles.fullButton, { backgroundColor: theme.accent }]} onPress={addExam}>
        <Text style={styles.fullButtonText}>Adicionar exame</Text>
      </TouchableOpacity>
    </>
  );
}

function PedidosTab({ theme, acceptOrder, setSelectedOrder }) {
  const orders = [
    ["Fernanda L.", "Hemograma completo", "R$ 45", "Retirada no laboratório", "Novo pedido"],
    ["João M.", "Hemograma + Glicemia", "R$ 125", "Coleta domiciliar", "Dentro do aceite automático"],
    ["Patrícia R.", "TSH + Colesterol", "R$ 88", "Urgência", "Abaixo do mínimo"],
  ];

  return (
    <>
      <Header theme={theme} title="Pedidos" subtitle="Solicitações de exames dos pacientes" />

      {orders.map((o, index) => (
        <OrderCard
          key={index}
          theme={theme}
          patient={o[0]}
          exams={o[1]}
          value={o[2]}
          type={o[3]}
          status={o[4]}
          automatic={o[4].includes("automático")}
          onAccept={() => acceptOrder(o[0])}
          onCounter={() => setSelectedOrder(o[0])}
        />
      ))}
    </>
  );
}

function AgendaTab({ theme }) {
  const agenda = [
    {
      day: "Hoje",
      date: "06 Mai",
      time: "08:30",
      patient: "Carlos Souza",
      exams: "Hemograma completo",
      type: "Coleta no laboratório",
      status: "Confirmado",
    },
    {
      day: "Hoje",
      date: "06 Mai",
      time: "10:00",
      patient: "Marina Lopes",
      exams: "Glicemia + Colesterol",
      type: "Coleta domiciliar",
      status: "Coletador a caminho",
    },
    {
      day: "Amanhã",
      date: "07 Mai",
      time: "07:45",
      patient: "Fernanda Lima",
      exams: "TSH",
      type: "Urgência",
      status: "Prioritário",
    },
  ];

  return (
    <>
      <Header theme={theme} title="Agenda" subtitle="Coletas e atendimentos" />

      {agenda.map((item, index) => (
        <View key={index} style={[styles.agendaCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={styles.agendaTop}>
            <View>
              <Text style={[styles.agendaDay, { color: theme.accent }]}>
                {item.day} · {item.date}
              </Text>
              <Text style={[styles.agendaTime, { color: theme.text }]}>{item.time}</Text>
            </View>

            <View style={[styles.statusPill, { backgroundColor: theme.accent }]}>
              <Text style={styles.statusPillText}>{item.status}</Text>
            </View>
          </View>

          <Text style={[styles.patient, { color: theme.text }]}>{item.patient}</Text>
          <Text style={[styles.listSub, { color: theme.muted }]}>{item.exams}</Text>
          <Text style={[styles.listSub, { color: theme.muted }]}>{item.type}</Text>
        </View>
      ))}
    </>
  );
}

function CarteiraTab({ theme, bank, setBank, withdrawValue, setWithdrawValue, requestWithdraw }) {
  const updateBank = (key, value) => setBank({ ...bank, [key]: value });

  return (
    <>
      <Header theme={theme} title="Carteira" subtitle="Repasses e dados bancários" />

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

        <TouchableOpacity style={[styles.fullButton, { backgroundColor: theme.accent }]} onPress={requestWithdraw}>
          <Text style={styles.fullButtonText}>Solicitar saque</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

function AjustesTab(props) {
  const {
    theme,
    themeKey,
    setThemeKey,
    online,
    setOnline,
    homeCollection,
    setHomeCollection,
    urgentCollection,
    setUrgentCollection,
    autoAccept,
    setAutoAccept,
    minAutoValue,
    setMinAutoValue,
    homeFee,
    setHomeFee,
    urgentFee,
    setUrgentFee,
  } = props;

  return (
    <>
      <Header theme={theme} title="Ajustes" subtitle="Configurações do laboratório" />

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
        <ConfigRow theme={theme} title="Laboratório online" value={online} setValue={setOnline} />
        <ConfigRow theme={theme} title="Coleta domiciliar" value={homeCollection} setValue={setHomeCollection} />
        <ConfigRow theme={theme} title="Atende urgência" value={urgentCollection} setValue={setUrgentCollection} />
        <ConfigRow theme={theme} title="Aceite automático" value={autoAccept} setValue={setAutoAccept} />
      </View>

      <AutoAcceptBox theme={theme} autoAccept={autoAccept} setAutoAccept={setAutoAccept} minAutoValue={minAutoValue} setMinAutoValue={setMinAutoValue} />

      <ConfigBox theme={theme} title="Taxa de coleta" desc="Valor exibido ao paciente para coleta domiciliar." enabled={homeCollection} setEnabled={setHomeCollection} value={homeFee} setValue={setHomeFee} label="Taxa" />

      <ConfigBox theme={theme} title="Taxa de urgência" desc="Valor adicional para atendimento urgente." enabled={urgentCollection} setEnabled={setUrgentCollection} value={urgentFee} setValue={setUrgentFee} label="Urgência" />

      <LocationBox theme={theme} />
    </>
  );
}

function AutoAcceptBox({ theme, autoAccept, setAutoAccept, minAutoValue, setMinAutoValue }) {
  return (
    <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <View style={styles.rowBetween}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Aceite automático</Text>
          <Text style={[styles.smallText, { color: theme.muted }]}>
            Aceita pedidos a partir deste valor.
          </Text>
        </View>
        <Switch value={autoAccept} onValueChange={setAutoAccept} thumbColor="#FFF" />
      </View>

      <View style={styles.moneyRow}>
        <TouchableOpacity
          style={[styles.roundButton, { borderColor: theme.border }]}
          onPress={() => setMinAutoValue(String(Math.max(0, Number(minAutoValue || 0) - 10)))}
        >
          <Text style={[styles.roundText, { color: theme.text }]}>−</Text>
        </TouchableOpacity>

        <View style={[styles.moneyInputBox, { borderColor: theme.border }]}>
          <Text style={[styles.currency, { color: theme.accent }]}>R$</Text>
          <TextInput
            value={minAutoValue}
            onChangeText={setMinAutoValue}
            keyboardType="numeric"
            style={[styles.inlineMoneyInput, { color: theme.text }]}
          />
        </View>

        <TouchableOpacity
          style={[styles.roundButton, { borderColor: theme.border }]}
          onPress={() => setMinAutoValue(String(Number(minAutoValue || 0) + 10))}
        >
          <Text style={[styles.roundText, { color: theme.text }]}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function ConfigBox({ theme, title, desc, enabled, setEnabled, value, setValue, label }) {
  return (
    <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <View style={styles.rowBetween}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>{title}</Text>
          <Text style={[styles.smallText, { color: theme.muted }]}>{desc}</Text>
        </View>
        <Switch value={enabled} onValueChange={setEnabled} thumbColor="#FFF" />
      </View>

      <View style={styles.moneyLine}>
        <Text style={[styles.currency, { color: theme.accent }]}>R$</Text>
        <TextInput
          value={value}
          onChangeText={setValue}
          keyboardType="numeric"
          placeholder={label}
          placeholderTextColor={theme.muted}
          style={[styles.moneyInput, { color: theme.text, borderColor: theme.border }]}
        />
      </View>
    </View>
  );
}

function LocationBox({ theme }) {
  return (
    <View style={[styles.box, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <Text style={[styles.cardTitle, { color: theme.text }]}>Localização do laboratório</Text>
      <Text style={[styles.smallText, { color: theme.muted }]}>
        Usada para aparecer para pacientes próximos, por bairro, cidade ou região.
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

function OrderCard({ theme, patient, exams, value, type, status, automatic, onAccept, onCounter }) {
  return (
    <View style={[styles.proposalCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <View style={styles.rowBetween}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.patient, { color: theme.text }]}>{patient}</Text>
          <Text style={[styles.smallText, { color: theme.muted }]}>{exams}</Text>
          <Text style={[styles.smallText, { color: theme.muted }]}>{type}</Text>
        </View>

        <Text style={[styles.proposalValue, { color: theme.accent }]}>{value}</Text>
      </View>

      <Text style={[styles.status, { color: automatic ? theme.accent : theme.muted }]}>
        {status}
      </Text>

      {!automatic && (
        <View style={styles.proposalActions}>
          <TouchableOpacity style={[styles.outlineButton, { borderColor: theme.border }]} onPress={onCounter}>
            <Text style={[styles.outlineText, { color: theme.text }]}>Contraproposta</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.goldSmallButton, { backgroundColor: theme.accent }]} onPress={onAccept}>
            <Text style={styles.fullButtonText}>Aceitar</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

function BottomMenu({ theme, activeTab, setActiveTab }) {
  const items = [
    ["home", "🏠", "Início"],
    ["pedidos", "🧾", "Pedidos"],
    ["exames", "🔬", "Exames"],
    ["agenda", "📅", "Agenda"],
    ["carteira", "💰", "Carteira"],
    ["ajustes", "⚙️", "Ajustes"],
  ];

  return (
    <View style={[styles.bottomMenu, { backgroundColor: theme.menu, borderTopColor: theme.border }]}>
      {items.map(([key, icon, label]) => (
        <TouchableOpacity key={key} style={styles.menuItem} onPress={() => setActiveTab(key)}>
          <Text style={styles.menuIcon}>{icon}</Text>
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

function MoneyInput({ theme, value, setValue }) {
  return (
    <View style={[styles.smallMoneyBox, { borderColor: theme.border }]}>
      <Text style={[styles.currency, { color: theme.accent }]}>R$</Text>
      <TextInput
        value={value}
        onChangeText={setValue}
        keyboardType="numeric"
        style={[styles.smallMoneyInput, { color: theme.text }]}
      />
    </View>
  );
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

  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 16 },
  miniCard: { width: "48%", borderRadius: 22, padding: 18, borderWidth: 1 },
  miniValue: { fontFamily: "LeagueSpartan_700Bold", fontSize: 28 },
  miniLabel: { fontFamily: "LeagueSpartan_400Regular", fontSize: 14, marginTop: 5 },

  box: { borderRadius: 26, padding: 22, marginBottom: 24, borderWidth: 1 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardTitle: { fontFamily: "LeagueSpartan_700Bold", fontSize: 24 },
  smallText: { fontFamily: "LeagueSpartan_400Regular", fontSize: 14, marginTop: 4 },

  moneyLine: { flexDirection: "row", alignItems: "center", marginTop: 18 },
  currency: { fontFamily: "LeagueSpartan_700Bold", fontSize: 21, marginRight: 8 },
  moneyInput: {
    flex: 1,
    height: 52,
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontFamily: "LeagueSpartan_700Bold",
    fontSize: 22,
  },

  moneyRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 20 },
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
  inlineMoneyInput: { flex: 1, fontFamily: "LeagueSpartan_700Bold", fontSize: 24, padding: 0 },

  locationPill: { borderWidth: 1, borderRadius: 18, padding: 16, marginTop: 18 },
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

  inlineFields: { flexDirection: "row", gap: 10 },
  smallMoneyBox: {
    flex: 1,
    height: 52,
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  smallMoneyInput: { flex: 1, fontFamily: "LeagueSpartan_700Bold", fontSize: 20, padding: 0 },
  smallInput: {
    flex: 1,
    height: 52,
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontFamily: "LeagueSpartan_700Bold",
    fontSize: 18,
  },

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
  cancelText: { fontFamily: "LeagueSpartan_700Bold", fontSize: 15, textAlign: "center", marginTop: 8 },
});
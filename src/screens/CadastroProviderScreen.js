import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  ActivityIndicator,
  Linking,
} from 'react-native';

const GREEN = '#02A66A';
const BLACK = '#050505';
const MUTED = '#5F6368';
const DARK_GREEN = '#063D2D';

export default function CadastroProviderScreen({ navigation }) {
  const [step, setStep] = useState('tipo');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedType, setSelectedType] = useState(null);
  const [finishMode, setFinishMode] = useState(null);
  const [loading, setLoading] = useState(false);

  const [notice, setNotice] = useState(null);
  const [registerModal, setRegisterModal] = useState(false);
  const [optionModal, setOptionModal] = useState(false);
  const [ufModal, setUfModal] = useState(false);
  const [currentOptionField, setCurrentOptionField] = useState(null);
  const [currentOptions, setCurrentOptions] = useState([]);

  const [form, setForm] = useState({
    nomeResponsavel: '',
    nomeExibicao: '',
    cidade: '',
    uf: '',
    whatsapp: '',
    email: '',
    cpf: '',
    cnpj: '',
    especialidade: '',
    modalidade: '',
    registroTipo: '',
    registroNumero: '',
    cep: '',
    rua: '',
    numero: '',
    bairro: '',
  });

  const [docs, setDocs] = useState({
    fotoPerfil: false,
    documentoResponsavel: false,
    documentoProfissional: false,
    comprovanteEndereco: false,
    fotosUnidade: false,
    termos: false,
  });

  const partnerTypes = [
    {
      id: 'clinica_medica',
      tag: 'Saúde',
      title: 'Clínica médica',
      description: 'Para clínicas, consultórios e centros médicos.',
      requirements: 'CNPJ, responsável técnico, CRM e endereço.',
      icon: '✚',
    },
    {
      id: 'clinica_odontologica',
      tag: 'Odonto',
      title: 'Clínica odontológica',
      description: 'Para clínicas odontológicas e consultórios dentários.',
      requirements: 'CNPJ, responsável técnico, CRO e endereço.',
      icon: '🦷',
    },
    {
      id: 'profissional_saude',
      tag: 'Particular',
      title: 'Médico, dentista ou profissional particular',
      description: 'Para profissionais que atendem de forma independente.',
      requirements: 'CPF, registro profissional e local de atendimento.',
      icon: '👨‍⚕️',
    },
    {
      id: 'academia',
      tag: 'Fitness',
      title: 'Academia ou studio',
      description: 'Academias, studios, pilates, funcional e bem-estar.',
      requirements: 'CNPJ, responsável pela unidade e endereço.',
      icon: '🏋️',
    },
    {
      id: 'personal',
      tag: 'Treino',
      title: 'Personal trainer particular',
      description: 'Para treino, performance e acompanhamento individual.',
      requirements: 'CPF, CREF se aplicável e cidade de atendimento.',
      icon: '💪',
    },
  ];

  const estadosBrasil = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO',
    'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI',
    'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
  ];

  const registers = [
    'CRM - Medicina',
    'CRO - Odontologia',
    'CRP - Psicologia',
    'CRN - Nutrição',
    'CREFITO - Fisioterapia',
    'CREF - Educação Física',
    'COREN - Enfermagem',
    'CRBM - Biomedicina',
    'CRF - Farmácia',
    'CRFA - Fonoaudiologia',
    'Não se aplica',
  ];

  const medicalOptions = [
    'Clínico geral',
    'Cardiologia',
    'Dermatologia',
    'Pediatria',
    'Ginecologia',
    'Ortopedia',
    'Psiquiatria',
    'Oftalmologia',
    'Otorrinolaringologia',
    'Endocrinologia',
    'Neurologia',
    'Outro',
  ];

  const dentalOptions = [
    'Clínica geral odontológica',
    'Ortodontia',
    'Implantodontia',
    'Endodontia',
    'Periodontia',
    'Prótese dentária',
    'Odontopediatria',
    'Harmonização orofacial',
    'Clareamento dental',
    'Outro',
  ];

  const healthProfessionalOptions = [
    'Médico particular',
    'Dentista particular',
    'Psicologia',
    'Nutrição',
    'Fisioterapia',
    'Fonoaudiologia',
    'Enfermagem',
    'Biomedicina',
    'Terapia ocupacional',
    'Outro',
  ];

  const academyOptions = [
    'Musculação',
    'Pilates',
    'Funcional',
    'Cross training',
    'Lutas',
    'Yoga',
    'Dança',
    'Estética corporal',
    'Bem-estar',
    'Outro',
  ];

  const personalOptions = [
    'Hipertrofia',
    'Emagrecimento',
    'Condicionamento físico',
    'Treino funcional',
    'Reabilitação',
    'Performance',
    'Treino para idosos',
    'Treino feminino',
    'Outro',
  ];

  const selectedPartner = partnerTypes.find(item => item.id === selectedType);

  const onlyNumbers = value => value.replace(/\D/g, '');

  const showNotice = (title, message) => {
    setNotice({ title, message });
  };

  const openOptionSelector = (field, options) => {
    setCurrentOptionField(field);
    setCurrentOptions(options);
    setOptionModal(true);
  };

  const maskPhone = value => {
    const v = onlyNumbers(value).slice(0, 11);
    return v
      .replace(/^(\d{2})(\d)/g, '($1) $2')
      .replace(/(\d{5})(\d{1,4})$/, '$1-$2');
  };

  const maskCPF = value => {
    const v = onlyNumbers(value).slice(0, 11);
    return v
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  };

  const maskCNPJ = value => {
    const v = onlyNumbers(value).slice(0, 14);
    return v
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  };

  const maskCEP = value => {
    const v = onlyNumbers(value).slice(0, 8);
    return v.replace(/^(\d{5})(\d)/, '$1-$2');
  };

  const buscarCep = async cepValue => {
    const cepLimpo = onlyNumbers(cepValue);

    if (cepLimpo.length !== 8) return;

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await response.json();

      if (data.erro) {
        showNotice('CEP não encontrado', 'Verifique o CEP informado e tente novamente.');
        return;
      }

      setForm(prev => ({
        ...prev,
        cep: maskCEP(cepLimpo),
        rua: data.logradouro || prev.rua,
        bairro: data.bairro || prev.bairro,
        cidade: data.localidade || prev.cidade,
        uf: data.uf || prev.uf,
      }));
    } catch (error) {
      showNotice('Erro ao buscar CEP', 'Não foi possível preencher o endereço automaticamente.');
    }
  };

  const update = (field, value) => {
    if (field === 'uf') {
      setForm({ ...form, [field]: value.toUpperCase() });
      return;
    }

    if (field === 'whatsapp') {
      setForm({ ...form, [field]: maskPhone(value) });
      return;
    }

    if (field === 'cpf') {
      setForm({ ...form, [field]: maskCPF(value) });
      return;
    }

    if (field === 'cnpj') {
      setForm({ ...form, [field]: maskCNPJ(value) });
      return;
    }

    if (field === 'cep') {
      const cepFormatado = maskCEP(value);
      setForm({ ...form, cep: cepFormatado });

      if (onlyNumbers(cepFormatado).length === 8) {
        buscarCep(cepFormatado);
      }

      return;
    }

    setForm({ ...form, [field]: value });
  };

  const addressQuestions = [
    {
      key: 'enderecoCompleto',
      title: 'Qual é o endereço do atendimento?',
      subtitle: 'Digite o CEP e confirme os dados do local.',
      type: 'addressGroup',
    },
  ];

  const getQuestionsByType = () => {
    const baseContact = [
      {
        key: 'cidade',
        title: 'Em qual cidade você atende?',
        subtitle: 'Se o CEP já preencheu, apenas confira se está correto.',
        placeholder: 'Ex: Curitiba',
      },
      {
        key: 'uf',
        title: 'Qual é o estado?',
        subtitle: 'Selecione a UF do atendimento.',
        type: 'ufSelect',
      },
      {
        key: 'whatsapp',
        title: 'Qual é o WhatsApp de contato?',
        subtitle: 'A equipe Avity usará esse número para falar com você.',
        placeholder: '(41) 99999-9999',
        keyboardType: 'phone-pad',
      },
      {
        key: 'email',
        title: 'Qual é o e-mail de contato?',
        subtitle: 'Use um e-mail acessado com frequência.',
        placeholder: 'contato@empresa.com',
        keyboardType: 'email-address',
      },
    ];

    if (selectedType === 'clinica_medica') {
      return [
        { key: 'nomeResponsavel', title: 'Qual é o nome completo do responsável?', subtitle: 'Informe o responsável pelo cadastro da clínica.', placeholder: 'Ex: Lucas Almeida' },
        { key: 'nomeExibicao', title: 'Qual é o nome da clínica?', subtitle: 'Esse nome aparecerá para os pacientes no app.', placeholder: 'Ex: Clínica Avity Saúde' },
        { key: 'especialidade', title: 'Qual é a principal área da clínica?', subtitle: 'Selecione o foco principal de atendimento.', type: 'optionSelect', options: medicalOptions },
        { key: 'cnpj', title: 'Informe o CNPJ da clínica', subtitle: 'Obrigatório para análise inicial.', placeholder: '00.000.000/0000-00', keyboardType: 'numeric' },
        { key: 'cpf', title: 'Informe o CPF do responsável', subtitle: 'Usado apenas para validação do cadastro.', placeholder: '000.000.000-00', keyboardType: 'numeric' },
        { key: 'registroTipo', title: 'Qual é o conselho do responsável técnico?', subtitle: 'Selecione o conselho profissional.', type: 'registerSelect' },
        { key: 'registroNumero', title: 'Informe o número do registro', subtitle: 'Digite o número com UF, se houver.', placeholder: 'Ex: CRM-PR 12345' },
        ...addressQuestions,
        ...baseContact,
      ];
    }

    if (selectedType === 'clinica_odontologica') {
      return [
        { key: 'nomeResponsavel', title: 'Qual é o nome completo do responsável?', subtitle: 'Informe o responsável pelo cadastro da clínica odontológica.', placeholder: 'Ex: Lucas Almeida' },
        { key: 'nomeExibicao', title: 'Qual é o nome da clínica odontológica?', subtitle: 'Esse nome aparecerá para os pacientes no app.', placeholder: 'Ex: Sorriso Premium Odontologia' },
        { key: 'especialidade', title: 'Qual é o principal serviço odontológico?', subtitle: 'Selecione o principal foco da clínica.', type: 'optionSelect', options: dentalOptions },
        { key: 'cnpj', title: 'Informe o CNPJ da clínica', subtitle: 'Obrigatório para análise inicial.', placeholder: '00.000.000/0000-00', keyboardType: 'numeric' },
        { key: 'cpf', title: 'Informe o CPF do responsável', subtitle: 'Usado apenas para validação do cadastro.', placeholder: '000.000.000-00', keyboardType: 'numeric' },
        { key: 'registroTipo', title: 'Qual é o conselho do responsável técnico?', subtitle: 'Selecione o conselho profissional.', type: 'registerSelect' },
        { key: 'registroNumero', title: 'Informe o número do registro', subtitle: 'Digite o número com UF, se houver.', placeholder: 'Ex: CRO-PR 12345' },
        ...addressQuestions,
        ...baseContact,
      ];
    }

    if (selectedType === 'profissional_saude') {
      return [
        { key: 'nomeResponsavel', title: 'Qual é seu nome completo?', subtitle: 'Informe nome e sobrenome do profissional.', placeholder: 'Ex: Lucas Almeida' },
        { key: 'nomeExibicao', title: 'Como seu nome deve aparecer no app?', subtitle: 'Esse será o nome exibido para os pacientes.', placeholder: 'Ex: Dr. Lucas Almeida' },
        { key: 'especialidade', title: 'Qual é sua área profissional?', subtitle: 'Selecione sua principal área de atendimento.', type: 'optionSelect', options: healthProfessionalOptions },
        { key: 'cpf', title: 'Informe seu CPF', subtitle: 'Obrigatório para validação inicial.', placeholder: '000.000.000-00', keyboardType: 'numeric' },
        { key: 'cnpj', title: 'Informe seu CNPJ', subtitle: 'Caso não tenha, digite 00.000.000/0000-00 por enquanto.', placeholder: '00.000.000/0000-00', keyboardType: 'numeric' },
        { key: 'registroTipo', title: 'Qual é seu conselho profissional?', subtitle: 'Selecione o conselho correspondente à sua área.', type: 'registerSelect' },
        { key: 'registroNumero', title: 'Informe o número do registro', subtitle: 'Digite o número com UF, se houver.', placeholder: 'Ex: CRM-PR 12345' },
        ...addressQuestions,
        ...baseContact,
      ];
    }

    if (selectedType === 'academia') {
      return [
        { key: 'nomeResponsavel', title: 'Qual é o nome completo do responsável?', subtitle: 'Informe quem representa a academia ou studio.', placeholder: 'Ex: Lucas Almeida' },
        { key: 'nomeExibicao', title: 'Qual é o nome da academia ou studio?', subtitle: 'Esse nome aparecerá para os usuários no app.', placeholder: 'Ex: Studio Avity Performance' },
        { key: 'modalidade', title: 'Qual é a principal modalidade oferecida?', subtitle: 'Selecione o foco principal do espaço.', type: 'optionSelect', options: academyOptions },
        { key: 'cnpj', title: 'Informe o CNPJ da academia', subtitle: 'Obrigatório para análise inicial.', placeholder: '00.000.000/0000-00', keyboardType: 'numeric' },
        { key: 'cpf', title: 'Informe o CPF do responsável', subtitle: 'Usado apenas para validação do cadastro.', placeholder: '000.000.000-00', keyboardType: 'numeric' },
        ...addressQuestions,
        ...baseContact,
      ];
    }

    if (selectedType === 'personal') {
      return [
        { key: 'nomeResponsavel', title: 'Qual é seu nome completo?', subtitle: 'Informe nome e sobrenome.', placeholder: 'Ex: Lucas Almeida' },
        { key: 'nomeExibicao', title: 'Como seu nome deve aparecer no app?', subtitle: 'Esse nome será exibido para os usuários.', placeholder: 'Ex: Lucas Almeida Personal Trainer' },
        { key: 'modalidade', title: 'Qual é seu foco de treino?', subtitle: 'Selecione sua principal modalidade.', type: 'optionSelect', options: personalOptions },
        { key: 'cpf', title: 'Informe seu CPF', subtitle: 'Obrigatório para validação inicial.', placeholder: '000.000.000-00', keyboardType: 'numeric' },
        { key: 'cnpj', title: 'Informe seu CNPJ', subtitle: 'Caso não tenha, digite 00.000.000/0000-00 por enquanto.', placeholder: '00.000.000/0000-00', keyboardType: 'numeric' },
        { key: 'registroTipo', title: 'Você possui conselho ou registro profissional?', subtitle: 'Selecione CREF ou outra opção aplicável.', type: 'registerSelect' },
        { key: 'registroNumero', title: 'Informe o número do registro', subtitle: 'Digite o número com UF, se houver.', placeholder: 'Ex: CREF-PR 12345' },
        ...addressQuestions,
        ...baseContact,
      ];
    }

    return [];
  };

  const questions = getQuestionsByType();
  const currentQuestion = questions[questionIndex];

  const validateCurrentQuestion = () => {
    if (currentQuestion.type === 'addressGroup') {
      if (onlyNumbers(form.cep).length !== 8) {
        showNotice('CEP inválido', 'Informe um CEP válido com 8 números.');
        return false;
      }

      if (!form.rua.trim()) {
        showNotice('Rua obrigatória', 'Informe a rua do local de atendimento.');
        return false;
      }

      if (!form.numero.trim()) {
        showNotice('Número obrigatório', 'Informe o número do local de atendimento.');
        return false;
      }

      if (!form.bairro.trim()) {
        showNotice('Bairro obrigatório', 'Informe o bairro do local de atendimento.');
        return false;
      }

      return true;
    }

    const value = form[currentQuestion.key];

    if (!value || !String(value).trim()) {
      showNotice('Campo obrigatório', 'Preencha essa informação para continuar.');
      return false;
    }

    if (currentQuestion.key === 'nomeResponsavel') {
      const parts = value.trim().split(' ');
      if (parts.length < 2) {
        showNotice('Nome incompleto', 'Informe nome e sobrenome.');
        return false;
      }
    }

    if (currentQuestion.key === 'uf' && value.length !== 2) {
      showNotice('UF inválida', 'Selecione o estado corretamente.');
      return false;
    }

    if (currentQuestion.key === 'whatsapp' && onlyNumbers(value).length !== 11) {
      showNotice('WhatsApp inválido', 'Digite DDD + número. Exemplo: (41) 99999-9999.');
      return false;
    }

    if (currentQuestion.key === 'email' && !value.includes('@')) {
      showNotice('E-mail inválido', 'Digite um e-mail válido.');
      return false;
    }

    if (currentQuestion.key === 'cpf' && onlyNumbers(value).length !== 11) {
      showNotice('CPF inválido', 'O CPF precisa conter 11 números.');
      return false;
    }

    if (currentQuestion.key === 'cnpj' && onlyNumbers(value).length !== 14) {
      showNotice('CNPJ inválido', 'O CNPJ precisa conter 14 números.');
      return false;
    }

    return true;
  };

  const goNextQuestion = () => {
    if (!validateCurrentQuestion()) return;

    if (questionIndex < questions.length - 1) {
      setQuestionIndex(questionIndex + 1);
      return;
    }

    setStep('modo');
  };

  const goBack = () => {
    if (step === 'tipo') {
      navigation.goBack();
      return;
    }

    if (step === 'perguntas') {
      if (questionIndex > 0) {
        setQuestionIndex(questionIndex - 1);
      } else {
        setStep('tipo');
      }
      return;
    }

    if (step === 'modo') {
      setStep('perguntas');
      return;
    }

    if (step === 'documentos') {
      setStep('modo');
      return;
    }

    if (step === 'resumo') {
      setStep(finishMode === 'app' ? 'documentos' : 'modo');
    }
  };

  const getEnderecoCompleto = () => {
    return `${form.rua}, ${form.numero} - ${form.bairro}`;
  };

  const openWhatsApp = () => {
    const message = `
Olá, quero finalizar meu cadastro como parceiro Avity.

Tipo: ${selectedPartner?.title}
Nome: ${form.nomeResponsavel}
Nome exibido: ${form.nomeExibicao}
Especialidade/Modalidade: ${form.especialidade || form.modalidade}
CEP: ${form.cep}
Endereço: ${getEnderecoCompleto()}
Cidade: ${form.cidade}/${form.uf}
WhatsApp: ${form.whatsapp}
E-mail: ${form.email}
CPF: ${form.cpf}
CNPJ: ${form.cnpj}
Registro: ${form.registroTipo} - ${form.registroNumero}
    `;

    Linking.openURL(`https://wa.me/5541998385528?text=${encodeURIComponent(message)}`);
  };

  const requiredDocs = [
    { key: 'fotoPerfil', title: 'Foto do perfil', subtitle: 'Foto profissional, fachada ou imagem principal.' },
    { key: 'documentoResponsavel', title: 'Documento do responsável', subtitle: 'RG, CNH ou documento oficial.' },
    { key: 'documentoProfissional', title: 'Documento profissional', subtitle: 'CRM, CRO, CREF, CRP ou equivalente.' },
    { key: 'comprovanteEndereco', title: 'Comprovante de endereço', subtitle: 'Unidade, consultório ou local de atendimento.' },
    { key: 'fotosUnidade', title: 'Fotos do local ou estrutura', subtitle: 'Fachada, recepção, consultório, sala ou ambiente.' },
    { key: 'termos', title: 'Termos e condições', subtitle: 'Aceite obrigatório para envio da análise.' },
  ];

  const completedDocs = requiredDocs.filter(item => docs[item.key]).length;

  const addFile = key => {
    setDocs({ ...docs, [key]: true });

    if (key === 'termos') {
      showNotice(
        'Termos aceitos',
        'Você declarou que as informações enviadas são verdadeiras e autorizou a análise do cadastro pela Avity.'
      );
      return;
    }

    showNotice(
      'Arquivo anexado',
      'Por enquanto o anexo está simulado. Depois vamos conectar com câmera, galeria e envio real para o backend.'
    );
  };

  const submitLead = () => {
    setLoading(true);

    const payload = {
      tipoParceiro: selectedPartner?.title,
      finalizarPor: finishMode,
      ...form,
      enderecoCompleto: getEnderecoCompleto(),
      documentos: docs,
      status: finishMode === 'app' ? 'documentos_enviados' : 'aguardando_whatsapp',
      origem: 'app_parceiro',
      createdAt: new Date().toISOString(),
    };

    console.log('CADASTRO AVITY:', payload);

    setTimeout(() => {
      setLoading(false);

      if (finishMode === 'whatsapp') {
        openWhatsApp();
      }

      showNotice(
        'Cadastro recebido',
        finishMode === 'app'
          ? 'Como você enviou os documentos pelo app, sua análise será realizada em até 3 dias úteis.'
          : 'Como você escolheu finalizar pelo WhatsApp, nossa equipe entrará em contato o mais breve possível.'
      );

      setTimeout(() => navigation.navigate('LoginProvider'), 1800);
    }, 1200);
  };

  const handleBottomAction = () => {
    if (step === 'tipo') {
      if (!selectedType) {
        showNotice('Escolha uma opção', 'Selecione como deseja entrar na Avity.');
        return;
      }

      setQuestionIndex(0);
      setStep('perguntas');
      return;
    }

    if (step === 'perguntas') {
      goNextQuestion();
      return;
    }

    if (step === 'modo') {
      if (!finishMode) {
        showNotice('Escolha uma opção', 'Selecione como deseja finalizar o cadastro.');
        return;
      }

      if (finishMode === 'app') {
        setStep('documentos');
      } else {
        setStep('resumo');
      }

      return;
    }

    if (step === 'documentos') {
      if (completedDocs < requiredDocs.length) {
        showNotice('Itens pendentes', 'Conclua todos os documentos obrigatórios.');
        return;
      }

      setStep('resumo');
      return;
    }

    if (step === 'resumo') {
      submitLead();
    }
  };

  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={goBack}>
            <Text style={styles.close}>×</Text>
          </TouchableOpacity>

          <View />

          <TouchableOpacity onPress={openWhatsApp}>
            <Text style={styles.help}>Ajuda</Text>
          </TouchableOpacity>
        </View>

        {step === 'tipo' && (
          <>
            <Text style={styles.title}>Agora, escolha como quer crescer com a Avity</Text>
            <Text style={styles.subtitle}>
              Selecione o perfil que melhor representa sua atuação.
            </Text>

            <View style={styles.cards}>
              {partnerTypes.map(item => {
                const active = selectedType === item.id;

                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[styles.partnerCard, active && styles.partnerCardActive]}
                    onPress={() => setSelectedType(item.id)}
                    activeOpacity={0.9}
                  >
                    <View style={styles.partnerLeft}>
                      <View style={styles.tag}>
                        <Text style={styles.tagText}>{item.tag}</Text>
                      </View>

                      <Text style={styles.cardTitle}>{item.title}</Text>
                      <Text style={styles.cardDescription}>{item.description}</Text>
                      <Text style={styles.requirement}>Exigência: {item.requirements}</Text>
                    </View>

                    <Text style={styles.icon}>{item.icon}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {step === 'perguntas' && currentQuestion && (
          <>
            <Text style={styles.smallText}>Cadastro para</Text>
            <Text style={styles.locationText}>{selectedPartner?.title}</Text>

            <View style={styles.progressRow}>
              {questions.map((_, index) => (
                <View
                  key={index}
                  style={[styles.progressItem, index <= questionIndex && styles.progressItemActive]}
                />
              ))}
            </View>

            <Text style={styles.title}>{currentQuestion.title}</Text>
            <Text style={styles.subtitle}>{currentQuestion.subtitle}</Text>

            {currentQuestion.type === 'addressGroup' ? (
              <View style={styles.addressBox}>
                <TextInput
                  style={styles.addressInput}
                  placeholder="CEP"
                  placeholderTextColor="#9CA3AF"
                  value={form.cep}
                  keyboardType="numeric"
                  onChangeText={value => update('cep', value)}
                />

                <TextInput
                  style={styles.addressInput}
                  placeholder="Rua"
                  placeholderTextColor="#9CA3AF"
                  value={form.rua}
                  onChangeText={value => update('rua', value)}
                />

                <View style={styles.addressRow}>
                  <TextInput
                    style={[styles.addressInput, styles.addressNumber]}
                    placeholder="Número"
                    placeholderTextColor="#9CA3AF"
                    value={form.numero}
                    keyboardType="numeric"
                    onChangeText={value => update('numero', value)}
                  />

                  <TextInput
                    style={[styles.addressInput, styles.addressBairro]}
                    placeholder="Bairro"
                    placeholderTextColor="#9CA3AF"
                    value={form.bairro}
                    onChangeText={value => update('bairro', value)}
                  />
                </View>
              </View>
            ) : currentQuestion.type === 'registerSelect' ? (
              <TouchableOpacity style={styles.selectInput} onPress={() => setRegisterModal(true)}>
                <Text style={form.registroTipo ? styles.selectText : styles.selectPlaceholder}>
                  {form.registroTipo || 'Selecionar conselho profissional'}
                </Text>
                <Text style={styles.selectArrow}>⌄</Text>
              </TouchableOpacity>
            ) : currentQuestion.type === 'optionSelect' ? (
              <TouchableOpacity
                style={styles.selectInput}
                onPress={() => openOptionSelector(currentQuestion.key, currentQuestion.options)}
              >
                <Text style={form[currentQuestion.key] ? styles.selectText : styles.selectPlaceholder}>
                  {form[currentQuestion.key] || 'Selecionar opção'}
                </Text>
                <Text style={styles.selectArrow}>⌄</Text>
              </TouchableOpacity>
            ) : currentQuestion.type === 'ufSelect' ? (
              <TouchableOpacity style={styles.selectInput} onPress={() => setUfModal(true)}>
                <Text style={form.uf ? styles.selectText : styles.selectPlaceholder}>
                  {form.uf || 'Selecionar estado'}
                </Text>
                <Text style={styles.selectArrow}>⌄</Text>
              </TouchableOpacity>
            ) : (
              <TextInput
                style={styles.questionInput}
                placeholder={currentQuestion.placeholder}
                placeholderTextColor="#9CA3AF"
                value={form[currentQuestion.key]}
                onChangeText={value => update(currentQuestion.key, value)}
                keyboardType={currentQuestion.keyboardType || 'default'}
                maxLength={currentQuestion.maxLength}
                autoCapitalize={currentQuestion.key === 'email' ? 'none' : 'sentences'}
              />
            )}
          </>
        )}

        {step === 'modo' && (
          <>
            <Text style={styles.title}>Como deseja finalizar seu cadastro?</Text>
            <Text style={styles.subtitle}>
              Escolha se prefere continuar pelo app ou receber ajuda da equipe Avity.
            </Text>

            <TouchableOpacity
              style={[styles.modeCard, finishMode === 'app' && styles.partnerCardActive]}
              onPress={() => setFinishMode('app')}
            >
              <Text style={styles.modeBadge}>Mais rápido</Text>
              <Text style={styles.cardTitle}>Continuar pelo app</Text>
              <Text style={styles.cardDescription}>
                Envie fotos, documentos e aceite os termos pelo aplicativo.
              </Text>
              <Text style={styles.requirement}>Análise em até 3 dias úteis após o envio.</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modeCard, finishMode === 'whatsapp' && styles.partnerCardActive]}
              onPress={() => setFinishMode('whatsapp')}
            >
              <Text style={styles.modeBadgeSecondary}>Com suporte</Text>
              <Text style={styles.cardTitle}>Finalizar pelo WhatsApp</Text>
              <Text style={styles.cardDescription}>
                Nossa equipe ajuda você a concluir o cadastro.
              </Text>
              <Text style={styles.requirement}>Entraremos em contato o mais breve possível.</Text>
            </TouchableOpacity>
          </>
        )}

        {step === 'documentos' && (
          <>
            <Text style={styles.smallText}>Olá, {form.nomeResponsavel.split(' ')[0]}</Text>
            <Text style={styles.title}>Conclua mais {requiredDocs.length - completedDocs} etapas</Text>

            <View style={styles.docProgressRow}>
              {requiredDocs.map(item => (
                <View
                  key={item.key}
                  style={[styles.docProgressItem, docs[item.key] && styles.docProgressActive]}
                />
              ))}
            </View>

            {requiredDocs.map(item => (
              <TouchableOpacity key={item.key} style={styles.docItem} onPress={() => addFile(item.key)}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.docTitle, docs[item.key] && styles.docDone]}>
                    {item.title}
                  </Text>

                  <Text style={styles.docSubtitle}>
                    {item.key === 'termos'
                      ? 'Declaro que as informações enviadas são verdadeiras e autorizo a Avity a analisar meu cadastro.'
                      : docs[item.key]
                      ? 'Concluído'
                      : item.subtitle}
                  </Text>
                </View>

                <Text style={styles.arrow}>{docs[item.key] ? '✓' : '›'}</Text>
              </TouchableOpacity>
            ))}
          </>
        )}

        {step === 'resumo' && (
          <>
            <Text style={styles.title}>Confirme seus dados</Text>
            <Text style={styles.subtitle}>Veja se está tudo certo antes de enviar.</Text>

            <View style={styles.reviewHero}>
              <Text style={styles.reviewHeroTitle}>{form.nomeExibicao}</Text>
              <Text style={styles.reviewHeroSubtitle}>
                {selectedPartner?.title} • {form.cidade}/{form.uf}
              </Text>
            </View>

            <View style={styles.reviewBox}>
              <Review label="Responsável" value={form.nomeResponsavel} />
              <Review label="Especialidade/Modalidade" value={form.especialidade || form.modalidade} />
              <Review label="WhatsApp" value={form.whatsapp} />
              <Review label="E-mail" value={form.email} />
              <Review label="CPF" value={form.cpf} />
              <Review label="CNPJ" value={form.cnpj} />
              <Review label="Conselho" value={form.registroTipo || 'Não informado'} />
              <Review label="Número do registro" value={form.registroNumero || 'Não informado'} />
              <Review label="CEP" value={form.cep} />
              <Review label="Endereço" value={getEnderecoCompleto()} />
              <Review label="Cidade/UF" value={`${form.cidade}/${form.uf}`} />
              <Review label="Finalização" value={finishMode === 'app' ? 'Pelo app' : 'Pelo WhatsApp'} />
            </View>

            <View style={styles.finalNotice}>
              <Text style={styles.finalNoticeTitle}>Próximo passo</Text>
              <Text style={styles.finalNoticeText}>
                {finishMode === 'app'
                  ? 'Como você enviou os documentos pelo app, a análise será realizada em até 3 dias úteis.'
                  : 'Como você escolheu finalizar pelo WhatsApp, nossa equipe entrará em contato o mais breve possível.'}
              </Text>
            </View>
          </>
        )}
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.continueButton} onPress={handleBottomAction}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.continueText}>
              {step === 'resumo' ? 'Confirmar e enviar' : 'Continuar'}
            </Text>
          )}
        </TouchableOpacity>
      </View>

      <Modal visible={registerModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Selecione o conselho profissional</Text>

            {registers.map(item => (
              <TouchableOpacity
                key={item}
                style={styles.modalOption}
                onPress={() => {
                  update('registroTipo', item);
                  setRegisterModal(false);
                }}
              >
                <Text style={styles.modalOptionText}>{item}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity style={styles.modalCancel} onPress={() => setRegisterModal(false)}>
              <Text style={styles.modalCancelText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={optionModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Selecione uma opção</Text>

            {currentOptions.map(item => (
              <TouchableOpacity
                key={item}
                style={styles.modalOption}
                onPress={() => {
                  update(currentOptionField, item);
                  setOptionModal(false);
                }}
              >
                <Text style={styles.modalOptionText}>{item}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity style={styles.modalCancel} onPress={() => setOptionModal(false)}>
              <Text style={styles.modalCancelText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={ufModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Selecione o estado</Text>

            {estadosBrasil.map(item => (
              <TouchableOpacity
                key={item}
                style={styles.modalOption}
                onPress={() => {
                  update('uf', item);
                  setUfModal(false);
                }}
              >
                <Text style={styles.modalOptionText}>{item}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity style={styles.modalCancel} onPress={() => setUfModal(false)}>
              <Text style={styles.modalCancelText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={!!notice} transparent animationType="fade">
        <View style={styles.noticeOverlay}>
          <View style={styles.noticeBox}>
            <View style={styles.noticeIcon}>
              <Text style={styles.noticeIconText}>!</Text>
            </View>

            <Text style={styles.noticeTitle}>{notice?.title}</Text>
            <Text style={styles.noticeMessage}>{notice?.message}</Text>

            <TouchableOpacity style={styles.noticeButton} onPress={() => setNotice(null)}>
              <Text style={styles.noticeButtonText}>Entendi</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function Review({ label, value }) {
  return (
    <View style={styles.reviewItem}>
      <Text style={styles.reviewLabel}>{label}</Text>
      <Text style={styles.reviewValue}>{value || '-'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  content: { paddingHorizontal: 28, paddingTop: 54, paddingBottom: 132 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 34 },
  close: { fontSize: 42, color: BLACK, fontWeight: '300', lineHeight: 42 },
  help: { backgroundColor: '#F4F4F4', color: BLACK, fontSize: 16, fontWeight: '800', paddingHorizontal: 18, paddingVertical: 12, borderRadius: 22 },
  title: { color: BLACK, fontSize: 35, lineHeight: 41, fontWeight: '900', letterSpacing: -1.2, marginBottom: 14 },
  subtitle: { color: MUTED, fontSize: 17, lineHeight: 25, marginBottom: 28 },
  smallText: { color: '#6B7280', fontSize: 17, marginBottom: 8 },
  locationText: { color: BLACK, fontSize: 20, fontWeight: '900', marginBottom: 34 },
  cards: { gap: 16 },
  partnerCard: { minHeight: 160, borderWidth: 1.4, borderColor: '#E8EAED', borderRadius: 24, backgroundColor: '#fff', padding: 20, flexDirection: 'row', justifyContent: 'space-between' },
  partnerCardActive: { borderColor: '#000', borderWidth: 3 },
  partnerLeft: { flex: 1, paddingRight: 16 },
  tag: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, backgroundColor: '#E8FFF5', marginBottom: 14 },
  tagText: { color: '#047857', fontSize: 13, fontWeight: '900' },
  cardTitle: { color: BLACK, fontSize: 23, lineHeight: 28, fontWeight: '900', letterSpacing: -0.4, marginBottom: 8 },
  cardDescription: { color: MUTED, fontSize: 16, lineHeight: 23, marginBottom: 8 },
  requirement: { color: MUTED, fontSize: 15, lineHeight: 21, fontWeight: '700' },
  icon: { fontSize: 42, alignSelf: 'center' },
  progressRow: { flexDirection: 'row', gap: 7, marginBottom: 40 },
  progressItem: { flex: 1, height: 8, borderRadius: 10, backgroundColor: '#E9E9E9' },
  progressItemActive: { backgroundColor: '#118C4F' },
  questionInput: { height: 66, borderRadius: 19, borderWidth: 2, borderColor: '#111', paddingHorizontal: 18, fontSize: 18, fontWeight: '700', color: BLACK, backgroundColor: '#fff' },
  selectInput: { height: 66, borderRadius: 19, borderWidth: 2, borderColor: '#111', paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  selectText: { color: BLACK, fontSize: 17, fontWeight: '800', flex: 1 },
  selectPlaceholder: { color: '#9CA3AF', fontSize: 17, fontWeight: '700' },
  selectArrow: { color: GREEN, fontSize: 28, fontWeight: '900' },
  addressBox: { gap: 12 },
  addressInput: { height: 60, borderRadius: 18, borderWidth: 2, borderColor: '#111', paddingHorizontal: 16, fontSize: 17, fontWeight: '700', color: BLACK, backgroundColor: '#fff' },
  addressRow: { flexDirection: 'row', gap: 12 },
  addressNumber: { width: 120 },
  addressBairro: { flex: 1 },
  modeCard: { borderWidth: 1.4, borderColor: '#E8EAED', borderRadius: 24, padding: 24, marginBottom: 16 },
  modeBadge: { alignSelf: 'flex-start', backgroundColor: '#E8FFF5', color: '#047857', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, fontWeight: '900', marginBottom: 18 },
  modeBadgeSecondary: { alignSelf: 'flex-start', backgroundColor: '#EEF2FF', color: '#1D4ED8', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, fontWeight: '900', marginBottom: 18 },
  docProgressRow: { flexDirection: 'row', gap: 12, marginTop: 8, marginBottom: 34 },
  docProgressItem: { flex: 1, height: 8, borderRadius: 10, backgroundColor: '#E9E9E9' },
  docProgressActive: { backgroundColor: '#118C4F' },
  docItem: { minHeight: 108, borderBottomWidth: 1, borderBottomColor: '#E5E7EB', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  docTitle: { color: BLACK, fontSize: 21, fontWeight: '900', marginBottom: 6 },
  docDone: { color: '#047857' },
  docSubtitle: { color: MUTED, fontSize: 16, lineHeight: 22, paddingRight: 14 },
  arrow: { fontSize: 34, color: '#118C4F', fontWeight: '700' },
  reviewHero: { backgroundColor: DARK_GREEN, borderRadius: 26, padding: 22, marginBottom: 16 },
  reviewHeroTitle: { color: '#fff', fontSize: 24, fontWeight: '900', marginBottom: 8 },
  reviewHeroSubtitle: { color: '#CFFFEA', fontSize: 15, fontWeight: '700' },
  reviewBox: { borderRadius: 24, borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 20, backgroundColor: '#fff' },
  reviewItem: { paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#EEF2F7' },
  reviewLabel: { color: '#6B7280', fontSize: 13, fontWeight: '800', marginBottom: 5 },
  reviewValue: { color: BLACK, fontSize: 17, fontWeight: '900' },
  finalNotice: { marginTop: 18, backgroundColor: '#E8FFF5', borderRadius: 22, padding: 18, borderWidth: 1, borderColor: '#B7F7D7' },
  finalNoticeTitle: { color: '#047857', fontSize: 16, fontWeight: '900', marginBottom: 8 },
  finalNoticeText: { color: '#065F46', fontSize: 15, lineHeight: 22, fontWeight: '700' },
  bottomBar: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 28, paddingTop: 18, paddingBottom: 30, backgroundColor: 'rgba(255,255,255,0.97)', borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  continueButton: { height: 64, borderRadius: 16, backgroundColor: BLACK, alignItems: 'center', justifyContent: 'center' },
  continueText: { color: '#fff', fontSize: 18, fontWeight: '900' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' },
  modalBox: { backgroundColor: '#fff', padding: 24, borderTopLeftRadius: 30, borderTopRightRadius: 30, maxHeight: '84%' },
  modalTitle: { fontSize: 24, fontWeight: '900', color: BLACK, marginBottom: 14 },
  modalOption: { paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  modalOptionText: { fontSize: 16, color: BLACK, fontWeight: '800' },
  modalCancel: { marginTop: 18, height: 56, borderRadius: 16, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  modalCancelText: { color: BLACK, fontSize: 16, fontWeight: '900' },
  noticeOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.42)', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 },
  noticeBox: { width: '100%', backgroundColor: '#fff', borderRadius: 30, padding: 26, alignItems: 'center' },
  noticeIcon: { width: 54, height: 54, borderRadius: 27, backgroundColor: '#E8FFF5', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  noticeIconText: { color: GREEN, fontSize: 28, fontWeight: '900' },
  noticeTitle: { color: BLACK, fontSize: 22, fontWeight: '900', textAlign: 'center', marginBottom: 8 },
  noticeMessage: { color: MUTED, fontSize: 16, lineHeight: 23, textAlign: 'center', marginBottom: 22 },
  noticeButton: { width: '100%', height: 56, borderRadius: 16, backgroundColor: BLACK, alignItems: 'center', justifyContent: 'center' },
  noticeButtonText: { color: '#fff', fontSize: 16, fontWeight: '900' },
});
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { theme } from '../styles/theme';
import api from '../services/api';

export default function CadastroClinicaScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  
  // Dados da clínica
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    confirmarSenha: '',
    telefone: '',
    cnpj: '',
    endereco: {
      rua: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: '',
      uf: '',
      cep: ''
    },
    especialidades: []
  });
  
  // Documentos
  const [documentos, setDocumentos] = useState({
    crm: null,
    cro: null,
    cnpjDoc: null,
    comprovanteEndereco: null,
    fotosClinica: []
  });

  const especialidadesOptions = [
    { id: 'clinico', nome: 'Clínico Geral' },
    { id: 'cardio', nome: 'Cardiologia' },
    { id: 'dermato', nome: 'Dermatologia' },
    { id: 'pediatra', nome: 'Pediatria' },
    { id: 'oftalmo', nome: 'Oftalmologia' },
    { id: 'dentista_geral', nome: 'Dentista Geral' },
    { id: 'implantodontia', nome: 'Implantodontia' },
    { id: 'ortodontia', nome: 'Ortodontia' },
  ];

  const pickImage = async (tipo) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled) {
      if (tipo === 'fotosClinica') {
        setDocumentos({
          ...documentos,
          fotosClinica: [...documentos.fotosClinica, result.assets[0]]
        });
      } else {
        setDocumentos({ ...documentos, [tipo]: result.assets[0] });
      }
    }
  };

  const pickDocument = async (tipo) => {
    const result = await DocumentPicker.getDocumentAsync({
      type: ['application/pdf', 'image/jpeg', 'image/png'],
    });

    if (result.type === 'success') {
      setDocumentos({ ...documentos, [tipo]: result });
    }
  };

  const toggleEspecialidade = (espId) => {
    if (formData.especialidades.includes(espId)) {
      setFormData({
        ...formData,
        especialidades: formData.especialidades.filter(id => id !== espId)
      });
    } else {
      setFormData({
        ...formData,
        especialidades: [...formData.especialidades, espId]
      });
    }
  };

  const handleCadastro = async () => {
    // Validações
    if (formData.senha !== formData.confirmarSenha) {
      Alert.alert('Erro', 'As senhas não coincidem');
      return;
    }

    if (formData.especialidades.length === 0) {
      Alert.alert('Erro', 'Selecione pelo menos uma especialidade');
      return;
    }

    setLoading(true);
    
    try {
      // Aqui vai a chamada para o backend
      // Por enquanto, apenas simular
      setTimeout(() => {
        Alert.alert(
          'Cadastro enviado!',
          'Sua solicitação será analisada. Você receberá um e-mail quando for aprovado.',
          [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
        );
        setLoading(false);
      }, 2000);
      
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível realizar o cadastro');
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <>
      <Text style={styles.label}>Nome da clínica *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Clínica Saúde Total"
        value={formData.nome}
        onChangeText={(text) => setFormData({ ...formData, nome: text })}
      />

      <Text style={styles.label}>E-mail *</Text>
      <TextInput
        style={styles.input}
        placeholder="contato@clinica.com.br"
        value={formData.email}
        onChangeText={(text) => setFormData({ ...formData, email: text })}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Telefone *</Text>
      <TextInput
        style={styles.input}
        placeholder="(11) 99999-9999"
        value={formData.telefone}
        onChangeText={(text) => setFormData({ ...formData, telefone: text })}
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>CNPJ *</Text>
      <TextInput
        style={styles.input}
        placeholder="00.000.000/0001-00"
        value={formData.cnpj}
        onChangeText={(text) => setFormData({ ...formData, cnpj: text })}
      />

      <Text style={styles.label}>Senha *</Text>
      <TextInput
        style={styles.input}
        placeholder="********"
        value={formData.senha}
        onChangeText={(text) => setFormData({ ...formData, senha: text })}
        secureTextEntry
      />

      <Text style={styles.label}>Confirmar senha *</Text>
      <TextInput
        style={styles.input}
        placeholder="********"
        value={formData.confirmarSenha}
        onChangeText={(text) => setFormData({ ...formData, confirmarSenha: text })}
        secureTextEntry
      />
    </>
  );

  const renderStep2 = () => (
    <>
      <Text style={styles.label}>CEP</Text>
      <TextInput
        style={styles.input}
        placeholder="00000-000"
        value={formData.endereco.cep}
        onChangeText={(text) => setFormData({
          ...formData,
          endereco: { ...formData.endereco, cep: text }
        })}
      />

      <Text style={styles.label}>Rua</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome da rua"
        value={formData.endereco.rua}
        onChangeText={(text) => setFormData({
          ...formData,
          endereco: { ...formData.endereco, rua: text }
        })}
      />

      <View style={styles.row}>
        <View style={styles.halfInput}>
          <Text style={styles.label}>Número</Text>
          <TextInput
            style={styles.input}
            placeholder="123"
            value={formData.endereco.numero}
            onChangeText={(text) => setFormData({
              ...formData,
              endereco: { ...formData.endereco, numero: text }
            })}
          />
        </View>
        <View style={styles.halfInput}>
          <Text style={styles.label}>Complemento</Text>
          <TextInput
            style={styles.input}
            placeholder="Sala 101"
            value={formData.endereco.complemento}
            onChangeText={(text) => setFormData({
              ...formData,
              endereco: { ...formData.endereco, complemento: text }
            })}
          />
        </View>
      </View>

      <Text style={styles.label}>Bairro</Text>
      <TextInput
        style={styles.input}
        placeholder="Bairro"
        value={formData.endereco.bairro}
        onChangeText={(text) => setFormData({
          ...formData,
          endereco: { ...formData.endereco, bairro: text }
        })}
      />

      <View style={styles.row}>
        <View style={styles.halfInput}>
          <Text style={styles.label}>Cidade</Text>
          <TextInput
            style={styles.input}
            placeholder="São Paulo"
            value={formData.endereco.cidade}
            onChangeText={(text) => setFormData({
              ...formData,
              endereco: { ...formData.endereco, cidade: text }
            })}
          />
        </View>
        <View style={styles.halfInput}>
          <Text style={styles.label}>UF</Text>
          <TextInput
            style={styles.input}
            placeholder="SP"
            value={formData.endereco.uf}
            onChangeText={(text) => setFormData({
              ...formData,
              endereco: { ...formData.endereco, uf: text }
            })}
          />
        </View>
      </View>
    </>
  );

  const renderStep3 = () => (
    <>
      <Text style={styles.sectionTitle}>Especialidades</Text>
      <View style={styles.especialidadesGrid}>
        {especialidadesOptions.map(esp => (
          <TouchableOpacity
            key={esp.id}
            style={[
              styles.especialidadeButton,
              formData.especialidades.includes(esp.id) && styles.especialidadeButtonActive
            ]}
            onPress={() => toggleEspecialidade(esp.id)}
          >
            <Text style={[
              styles.especialidadeText,
              formData.especialidades.includes(esp.id) && styles.especialidadeTextActive
            ]}>{esp.nome}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Documentos</Text>
      
      <TouchableOpacity style={styles.docButton} onPress={() => pickDocument('crm')}>
        <Text style={styles.docButtonText}>
          {documentos.crm ? '✅ CRM/CRO (Médico/Dentista)' : '📄 CRM ou CRO (se aplicável)'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.docButton} onPress={() => pickDocument('cnpjDoc')}>
        <Text style={styles.docButtonText}>
          {documentos.cnpjDoc ? '✅ Comprovante de CNPJ' : '📄 Comprovante de CNPJ (obrigatório)'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.docButton} onPress={() => pickDocument('comprovanteEndereco')}>
        <Text style={styles.docButtonText}>
          {documentos.comprovanteEndereco ? '✅ Comprovante de Endereço' : '📄 Comprovante de Endereço (obrigatório)'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.docButton} onPress={() => pickImage('fotosClinica')}>
        <Text style={styles.docButtonText}>
          📸 Fotos da clínica (máx 3)
        </Text>
      </TouchableOpacity>

      {documentos.fotosClinica.map((foto, index) => (
        <View key={index} style={styles.fotoPreview}>
          <Image source={{ uri: foto.uri }} style={styles.fotoThumb} />
          <Text style={styles.fotoText}>Foto {index + 1}</Text>
        </View>
      ))}
    </>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Cadastro de Clínica</Text>
      <Text style={styles.subtitle}>Junte-se ao Avity</Text>

      {/* Progresso */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressStep, step >= 1 && styles.progressStepActive]}>
          <Text style={styles.progressNumber}>1</Text>
          <Text style={styles.progressLabel}>Dados</Text>
        </View>
        <View style={styles.progressLine} />
        <View style={[styles.progressStep, step >= 2 && styles.progressStepActive]}>
          <Text style={styles.progressNumber}>2</Text>
          <Text style={styles.progressLabel}>Endereço</Text>
        </View>
        <View style={styles.progressLine} />
        <View style={[styles.progressStep, step >= 3 && styles.progressStepActive]}>
          <Text style={styles.progressNumber}>3</Text>
          <Text style={styles.progressLabel}>Docs</Text>
        </View>
      </View>

      {/* Formulário */}
      <View style={styles.formContainer}>
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </View>

      {/* Botões */}
      <View style={styles.buttonContainer}>
        {step > 1 && (
          <TouchableOpacity style={styles.backButton} onPress={() => setStep(step - 1)}>
            <Text style={styles.backButtonText}>Voltar</Text>
          </TouchableOpacity>
        )}
        
        {step < 3 ? (
          <TouchableOpacity style={styles.nextButton} onPress={() => setStep(step + 1)}>
            <Text style={styles.nextButtonText}>Próximo</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            style={styles.submitButton} 
            onPress={handleCadastro}
            disabled={loading}
          >
            <Text style={styles.submitButtonText}>
              {loading ? 'Enviando...' : 'Enviar Cadastro'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    color: '#007AFF',
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  progressStep: {
    alignItems: 'center',
    backgroundColor: '#ddd',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
  },
  progressStepActive: {
    backgroundColor: '#007AFF',
  },
  progressNumber: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  progressLabel: {
    fontSize: 10,
    marginTop: 4,
    color: '#666',
  },
  progressLine: {
    width: 30,
    height: 2,
    backgroundColor: '#ddd',
    marginHorizontal: 5,
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    ...theme.shadows.medium,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 5,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 10,
    color: '#333',
  },
  especialidadesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  especialidadeButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    margin: 4,
  },
  especialidadeButtonActive: {
    backgroundColor: '#007AFF',
  },
  especialidadeText: {
    fontSize: 12,
    color: '#333',
  },
  especialidadeTextActive: {
    color: '#fff',
  },
  docButton: {
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
  },
  docButtonText: {
    fontSize: 14,
    color: '#333',
  },
  fotoPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  fotoThumb: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 10,
  },
  fotoText: {
    fontSize: 12,
    color: '#666',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 40,
    gap: 10,
  },
  backButton: {
    flex: 1,
    backgroundColor: '#ccc',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#333',
    fontWeight: 'bold',
  },
  nextButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#34C759',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
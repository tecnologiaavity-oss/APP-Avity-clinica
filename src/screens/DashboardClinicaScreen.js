import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { theme } from '../styles/theme';
import api from '../services/api';

export default function DashboardClinicaScreen({ navigation, route }) {
  const { clinica } = route.params || {};
  const [solicitacoes, setSolicitacoes] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    pendentes: 0,
    aceitas: 0,
    faturamento: 0,
  });

  useEffect(() => {
    carregarSolicitacoes();
  }, []);

  const carregarSolicitacoes = async () => {
    try {
      const response = await api.get('/solicitacoes');
      // Filtrar solicitações relevantes para esta clínica
      const clinicaSolicitacoes = response.data.filter(s => 
        s.clinicaId === clinica?.id || !s.clinicaId
      );
      setSolicitacoes(clinicaSolicitacoes);
      
      // Calcular estatísticas
      const pendentes = clinicaSolicitacoes.filter(s => s.status === 'pendente').length;
      const aceitas = clinicaSolicitacoes.filter(s => s.status === 'aceito').length;
      const faturamento = clinicaSolicitacoes
        .filter(s => s.status === 'aceito')
        .reduce((sum, s) => sum + (s.preco || 0), 0);
      
      setStats({ pendentes, aceitas, faturamento });
    } catch (error) {
      console.error('Erro ao carregar:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await carregarSolicitacoes();
    setRefreshing(false);
  };

  const aceitarSolicitacao = async (id) => {
    Alert.alert(
      'Confirmar',
      'Deseja aceitar esta solicitação?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Aceitar',
          onPress: async () => {
            try {
              await api.put(`/solicitacoes/${id}/aceitar`);
              carregarSolicitacoes();
              Alert.alert('Sucesso!', 'Solicitação aceita');
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível aceitar');
            }
          }
        }
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.welcome}>Bem-vindo,</Text>
        <Text style={styles.clinicaNome}>{clinica?.nome || 'Clínica'}</Text>
      </View>

      {/* Cards de estatísticas */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.pendentes}</Text>
          <Text style={styles.statLabel}>Pendentes</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.aceitas}</Text>
          <Text style={styles.statLabel}>Aceitas</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>R$ {stats.faturamento}</Text>
          <Text style={styles.statLabel}>Faturamento</Text>
        </View>
      </View>

      {/* Solicitações pendentes */}
      <Text style={styles.sectionTitle}>📋 Solicitações Pendentes</Text>
      
      {solicitacoes.filter(s => s.status === 'pendente').length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhuma solicitação pendente</Text>
        </View>
      ) : (
        solicitacoes.filter(s => s.status === 'pendente').map(item => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.pacienteNome}>
              👤 {item.paciente?.nome || 'Paciente'}
            </Text>
            <Text style={styles.especialidade}>
              📋 {item.especialidade?.nome || item.especialidade}
            </Text>
            <Text style={styles.categoria}>
              🏷️ {item.categoria}
            </Text>
            <Text style={styles.valor}>
              💰 R$ {item.preco}
            </Text>
            <TouchableOpacity
              style={styles.aceitarButton}
              onPress={() => aceitarSolicitacao(item.id)}
            >
              <Text style={styles.aceitarButtonText}>✓ Aceitar consulta</Text>
            </TouchableOpacity>
          </View>
        ))
      )}

      {/* Histórico */}
      <Text style={styles.sectionTitle}>📜 Histórico de Atendimentos</Text>
      
      {solicitacoes.filter(s => s.status === 'aceito').length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhum atendimento realizado ainda</Text>
        </View>
      ) : (
        solicitacoes.filter(s => s.status === 'aceito').map(item => (
          <View key={item.id} style={[styles.card, styles.cardHistorico]}>
            <Text style={styles.pacienteNome}>
              👤 {item.paciente?.nome || 'Paciente'}
            </Text>
            <Text style={styles.especialidade}>
              📋 {item.especialidade?.nome || item.especialidade}
            </Text>
            <Text style={styles.valor}>
              💰 R$ {item.preco}
            </Text>
            <Text style={styles.data}>
              📅 {new Date(item.criadoEm).toLocaleDateString()}
            </Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 20,
    paddingTop: 50,
    paddingBottom: 30,
  },
  welcome: {
    fontSize: 14,
    color: '#FFF',
    opacity: 0.9,
  },
  clinicaNome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    margin: 15,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    ...theme.shadows.small,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 15,
    marginTop: 20,
    marginBottom: 10,
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 10,
    padding: 15,
    borderRadius: 12,
    ...theme.shadows.small,
  },
  cardHistorico: {
    opacity: 0.8,
  },
  pacienteNome: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  especialidade: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  categoria: {
    fontSize: 12,
    color: '#007AFF',
    marginBottom: 3,
  },
  valor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#34C759',
    marginTop: 5,
  },
  data: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
  aceitarButton: {
    backgroundColor: '#34C759',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  aceitarButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  emptyContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    padding: 30,
    borderRadius: 12,
    alignItems: 'center',
  },
  emptyText: {
    color: '#999',
  },
});
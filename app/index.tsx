import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';

export default function App() {
  // Estados do Jogo
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [gameNumber, setGameNumber] = useState(1);
  const [activeTab, setActiveTab] = useState('Início');

  // Jogadores
  const playerX = "Vinicius";
  const playerO = "JOGADOR 4";

  // Lógica de Vitória
  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
      [0, 4, 8], [2, 4, 6]             // Diagonais
    ];
    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((square) => square !== null);

  // Ação ao clicar no quadrado
  const handleClick = (index) => {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  // Reiniciar partida atual
  const handleRestart = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  // Terminar jogo e avançar rodada
  const handleEndGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setGameNumber((prev) => prev + 1);
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header / Navbar flutuante e semi-transparente */}
      <View style={styles.navbar}>
        {['Início', 'Jogadores', 'Histórico', 'Avatar'].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.navBtn,
              activeTab === tab && styles.navBtnActive,
            ]}
          >
            <Text
              style={[
                styles.navBtnText,
                activeTab === tab && styles.navBtnTextActive,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Título e Subtítulo */}
      <View style={styles.header}>
        <Text style={styles.title}>Tic - Tac - Toe</Text>
        <Text style={styles.subtitle}>o Jogo da Velha</Text>
        <View style={styles.divider} />
      </View>

      {/* Informações da Partida */}
      <View style={styles.matchInfo}>
        <Text style={styles.gameLabel}>Jogo {gameNumber}</Text>
        <View style={styles.playersVersus}>
          <Text
            style={[
              styles.playerX,
              isXNext && !winner && styles.activeTurn,
            ]}
          >
            {playerX}
          </Text>
          <Text style={styles.vsText}>X</Text>
          <Text
            style={[
              styles.playerO,
              !isXNext && !winner && styles.activeTurn,
            ]}
          >
            {playerO}
          </Text>
        </View>
      </View>

      {/* Status da partida */}
      {winner && (
        <Text style={styles.winStatus}>
          🎉 {winner === 'X' ? playerX : playerO} venceu!
        </Text>
      )}
      {isDraw && <Text style={styles.drawStatus}>🤝 Empate!</Text>}

      {/* Tabuleiro */}
      <View style={styles.boardWrapper}>
        <View style={styles.boardGrid}>
          {board.map((value, index) => (
            <TouchableOpacity
              key={index}
              style={styles.cell}
              onPress={() => handleClick(index)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.cellText,
                  value === 'X' ? styles.playerX : styles.playerO,
                ]}
              >
                {value}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Botões de Ação no Rodapé */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={handleRestart}>
          <Text style={styles.actionBtnText}>Reiniciar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={handleEndGame}>
          <Text style={styles.actionBtnText}>Terminar Jogo</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
    </ScrollView>
  );
}

// Estilos Nativos Ajustados
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingVertical: 20,
    paddingHorizontal: 16,
    justifyContent: 'space-around', // Distribui os espaços uniformemente
  },

  /* Header / Navbar Semi-transparente */
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    borderColor: 'rgba(209, 213, 219, 0.6)',
    borderWidth: 1,
    borderRadius: 25,
    padding: 4,
    marginTop: 5,
    width: '88%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  navBtn: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  navBtnActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  navBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
  },
  navBtnTextActive: {
    color: '#000000',
  },

  /* Título */
  header: {
    alignItems: 'center',
    marginVertical: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    fontStyle: 'italic',
    marginTop: 2,
  },
  divider: {
    width: '90%',
    height: 1,
    backgroundColor: '#E5E7EB',
    marginTop: 8,
  },

  /* Jogadores */
  matchInfo: {
    alignItems: 'center',
    marginVertical: 4,
  },
  gameLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 4,
  },
  playersVersus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  vsText: {
    fontSize: 15,
    color: '#9CA3AF',
  },
  playerX: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  playerO: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#DC2626',
  },
  activeTurn: {
    textDecorationLine: 'underline',
  },

  /* Status */
  winStatus: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: 'bold',
    color: '#16A34A',
  },
  drawStatus: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: 'bold',
    color: '#CA8A04',
  },

  /* Tabuleiro Ajustado */
  boardWrapper: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D1D5DB',
    borderWidth: 2,
    borderRadius: 24,
    padding: 12,
    marginVertical: 6,
    width: '92%',
    alignSelf: 'center',
  },
  boardGrid: {
    width: '100%',
    aspectRatio: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignContent: 'space-between',
  },
  cell: {
    width: '31%',
    height: '31%',
    borderColor: '#9CA3AF',
    borderWidth: 2,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAFAFA',
  },
  cellText: {
    fontSize: 34,
    fontWeight: '300',
  },

  /* Rodapé */
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    width: '92%',
    alignSelf: 'center',
    marginTop: 4,
    marginBottom: 16, // Descola da barra inferior do aparelho/navegador
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 10,
    borderColor: '#9CA3AF',
    borderWidth: 1.5,
    borderRadius: 25,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
});
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ImageBackground,
  ScrollView,
  StatusBar,
} from 'react-native';

export default function App() {
  const [note, setNote] = useState('');
  const [savedNote, setSavedNote] = useState('');

  const handleSave = () => {
    const content = note.trim();

    if (content !== '') {
      setSavedNote(content);
    }
  };

  const handleClear = () => {
    setNote('');
    setSavedNote('');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.main}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar barStyle="light-content" />

      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1000&q=80',
        }}
        style={styles.banner}
        imageStyle={styles.bannerImage}
      >
        <View style={styles.overlay}>
          <Text style={styles.brand}>
            🌿 FOREST NOTES
          </Text>

          <Text style={styles.title}>
            Ghi nhớ nhanh
          </Text>

          <Text style={styles.subtitle}>
            Lưu giữ từng điều nhỏ bé.
          </Text>
        </View>
      </ImageBackground>

      <View style={styles.card}>
        <Text style={styles.label}>
          🍃 Ghi chú của tôi
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Hôm nay bạn muốn ghi nhớ điều gì?"
          placeholderTextColor="#8da590"
          value={note}
          onChangeText={setNote}
          multiline
        />

        <View style={styles.buttonRow}>
          <Pressable
            style={styles.saveButton}
            onPress={handleSave}
          >
            <Text style={styles.saveText}>
              ✓ Lưu
            </Text>
          </Pressable>

          <Pressable
            style={styles.clearButton}
            onPress={handleClear}
          >
            <Text style={styles.clearText}>
              Xóa
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.label}>
          📖 Góc lưu giữ
        </Text>

        <View style={styles.line} />

        <Text style={styles.result}>
          {savedNote
            ? `Nội dung đã lưu: ${savedNote}`
            : 'Chưa lưu nội dung'}
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.tree}>🌲</Text>

        <Text style={styles.author}>
          Đoàn Mai Nhật Anh
        </Text>

        <Text style={styles.footerText}>
          Inspired by Nature
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#10251c',
  },

  main: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    paddingTop: 45,
    paddingBottom: 30,
  },

  banner: {
    height: 230,
    justifyContent: 'flex-end',
    marginBottom: 20,
    overflow: 'hidden',
    borderRadius: 20,
    backgroundColor: '#1b382a',
  },

  bannerImage: {
    borderRadius: 20,
  },

  overlay: {
    backgroundColor: 'rgba(10, 35, 20, 0.72)',
    padding: 20,
  },

  brand: {
    color: '#b4d3a7',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginBottom: 10,
  },

  title: {
    color: '#f1f5e9',
    fontSize: 30,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#b4cbb6',
    fontSize: 14,
    fontStyle: 'italic',
    marginTop: 8,
  },

  card: {
    backgroundColor: '#1b382a',
    borderRadius: 18,
    padding: 20,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#34543c',
  },

  label: {
    color: '#d6e7d2',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 14,
  },

  input: {
    backgroundColor: '#10251c',
    color: '#f1f5e9',
    borderWidth: 1,
    borderColor: '#527358',
    borderRadius: 12,
    padding: 14,
    minHeight: 110,
    fontSize: 16,
    textAlignVertical: 'top',
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },

  saveButton: {
    flex: 1,
    backgroundColor: '#87ad72',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  clearButton: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#78937a',
    alignItems: 'center',
  },

  saveText: {
    color: '#10251c',
    fontSize: 16,
    fontWeight: 'bold',
  },

  clearText: {
    color: '#d6e7d2',
    fontSize: 16,
    fontWeight: 'bold',
  },

  resultCard: {
    backgroundColor: '#223e2e',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#41634b',
  },

  line: {
    height: 1,
    backgroundColor: '#41634b',
    marginBottom: 15,
  },

  result: {
    color: '#d6e7d2',
    fontSize: 16,
    lineHeight: 24,
  },

  footer: {
    alignItems: 'center',
    marginTop: 24,
  },

  tree: {
    fontSize: 30,
    marginBottom: 8,
  },

  author: {
    color: '#b4d3a7',
    fontSize: 16,
    fontWeight: 'bold',
  },

  footerText: {
    color: '#8da590',
    fontSize: 12,
    letterSpacing: 2,
    marginTop: 6,
  },
});
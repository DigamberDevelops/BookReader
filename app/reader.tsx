import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';

const WORDS_PER_PAGE = 100;

export default function ReaderScreen() {
  const { title, content } = useLocalSearchParams<{ title: string; content: string }>();
  const [page, setPage] = useState(0);

  const words = content?.split(' ') || [];
  const totalPages = Math.ceil(words.length / WORDS_PER_PAGE);

  const start = page * WORDS_PER_PAGE;
  const end = start + WORDS_PER_PAGE;
  const pageContent = words.slice(start, end).join(' ');

  const handlePrevious = () => {
    if (page > 0) {
      setPage(page - 1);
    }
  };

  const handleNext = () => {
    if (page < totalPages - 1) {
      setPage(page + 1);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">{title}</ThemedText>
      <ThemedText style={styles.content}>{pageContent}</ThemedText>
      <View style={styles.controls}>
        <Button title="Previous" onPress={handlePrevious} disabled={page === 0} />
        <ThemedText>
          Page {page + 1} of {totalPages}
        </ThemedText>
        <Button title="Next" onPress={handleNext} disabled={page === totalPages - 1} />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  content: {
    flex: 1,
    marginTop: 16,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
});

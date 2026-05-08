import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { books, Book } from '@/data/books';
import { Link } from 'expo-router';
import {
  StyleSheet,
  FlatList,
  Image,
  Pressable,
} from 'react-native';

function BookItem({ book }: { book: Book }) {
  return (
    <Link href={{ pathname: '/reader', params: { title: book.title } }} asChild>
      <Pressable style={styles.bookContainer}>
        <Image source={{ uri: book.cover }} style={styles.cover} />
        <ThemedText type="subtitle">{book.title}</ThemedText>
        <ThemedText>{book.author}</ThemedText>
      </Pressable>
    </Link>
  );
}

export default function LibraryScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Library</ThemedText>
      <FlatList
        data={books}
        renderItem={({ item }) => <BookItem book={item} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  bookContainer: {
    flex: 1,
    margin: 8,
    alignItems: 'center',
  },
  cover: {
    width: 150,
    height: 225,
    borderRadius: 8,
  },
});

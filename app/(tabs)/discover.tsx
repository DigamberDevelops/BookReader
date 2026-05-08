import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { stories, Story } from '@/data/stories';
import { Link } from 'expo-router';
import {
  StyleSheet,
  FlatList,
  Pressable,
} from 'react-native';

function StoryItem({ story }: { story: Story }) {
  return (
    <Link href={{ pathname: '/reader', params: { title: story.title, content: story.content } }} asChild>
      <Pressable style={styles.storyContainer}>
        <ThemedText type="subtitle">{story.title}</ThemedText>
      </Pressable>
    </Link>
  );
}

export default function DiscoverScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Discover</ThemedText>
      <FlatList
        data={stories}
        renderItem={({ item }) => <StoryItem story={item} />}
        keyExtractor={(item) => item.id}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  storyContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});

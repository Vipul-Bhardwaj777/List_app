import React, { useState, useMemo } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  Dimensions,
} from 'react-native';
import { WrapperContainer, SearchBar } from '../components';
import { useFetchUsers } from '../hooks';

const screenHeight = Dimensions.get('window').height;
const UserListScreen = ({ navigation }) => {
  const { users, loading, refreshing, loadingMore, error, refetch, loadMore } =
    useFetchUsers();
  const [searchText, setSearchText] = useState('');

  const filteredUsers = useMemo(() => {
    const search = searchText.trim().toLowerCase();

    if (!search) return users;

    return users.filter(user => user.name.toLowerCase().includes(search));
  }, [users, searchText]);

  console.log(filteredUsers, 'filteredUsers');
  return (
    <WrapperContainer loading={loading && users.length === 0}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Users</Text>
        </View>

        <View style={styles.searchWrapper}>
          <SearchBar
            placeholder="Search by name"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {error && !loading && users.length === 0 ? (
          <View style={styles.stateBox}>
            <Text style={styles.stateTitle}>Couldn’t load users</Text>
            <Text style={styles.stateSubtitle}>{error}</Text>
            <Pressable onPress={refetch} style={styles.retryBtn}>
              <Text style={styles.retryText}>Retry</Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={filteredUsers}
            keyExtractor={item => String(item.id)}
            contentContainerStyle={styles.listContent}
            refreshing={refreshing && users.length > 0}
            onRefresh={() => {
              if (!searchText) {
                refetch();
              }
            }}
            onEndReached={() => {
              if (!searchText) {
                loadMore();
              }
            }}
            onEndReachedThreshold={0.5}
            ListEmptyComponent={
              loading ? null : (
                <View style={styles.stateBox}>
                  <Text style={styles.stateTitle}>
                    {searchText.trim() ? 'No users found' : 'No users'}
                  </Text>
                  {searchText.trim() ? (
                    <Text style={styles.stateSubtitle}>
                      Try a different name.
                    </Text>
                  ) : (
                    <Text style={styles.stateSubtitle}>
                      The API returned an empty list.
                    </Text>
                  )}
                </View>
              )
            }
            renderItem={({ item }) => (
              <Pressable
                onPress={() =>
                  navigation?.navigate?.('UserDetail', { user: item })
                }
                style={({ pressed }) => [
                  styles.card,
                  pressed && styles.cardPressed,
                ]}
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.username}>@{item.username}</Text>
                </View>
                <Text style={styles.meta}>{item.email}</Text>
                <Text style={styles.meta}>{item.phone}</Text>
                <Text style={styles.meta}>{item.website}</Text>
              </Pressable>
            )}
            ListFooterComponent={
              loadingMore && filteredUsers.length > 0 ? (
                <View style={styles.footer}>
                  <ActivityIndicator size="small" color="#111827" />
                </View>
              ) : (
                <View style={styles.footerSpace} />
              )
            }
          />
        )}
      </View>
    </WrapperContainer>
  );
};

export default UserListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchWrapper: {
    marginTop: 8,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 12,
    gap: 18,
  },
  card: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    backgroundColor: 'lightgrey',
    justifyContent: 'center',
    height: screenHeight / 3,
  },
  cardPressed: {
    opacity: 0.85,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  name: {
    fontWeight: '700',
    color: '#111827',
    flex: 1,
    fontSize: 20,
  },
  username: {
    color: '#6B7280',
    fontWeight: '600',
    fontSize: 20,
  },
  meta: {
    marginTop: 12,
    color: '#6B7280',
    fontSize: 16,
  },
  stateBox: {
    backgroundColor: '#FFFFFF',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    flex: 1,
    padding: 16,
  },
  stateTitle: {
    fontWeight: '800',
    color: '#111827',
    fontSize: 20,
  },
  stateSubtitle: {
    color: '#6B7280',
    fontSize: 16,
  },
  retryBtn: {
    marginTop: 4,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#111827',
    width: 150,
    alignItems: 'center',
    justifyContent: 'center',
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  footer: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerSpace: {
    height: 24,
  },
});

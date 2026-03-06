import { useCallback, useEffect, useRef, useState } from 'react';

const BASE_URL = 'https://jsonplaceholder.typicode.com/users?_limit=4';
const MAX_PAGE = 4;

export function useFetchUsers(baseUrl = BASE_URL) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchPage = useCallback(
    async (pageToLoad = 1, options) => {
      const { append = false, mode = 'initial' } = options || {};
      console.log(mode, 'mode');
      if (mode === 'initial') {
        setLoading(true);
      } else if (mode === 'refresh') {
        setRefreshing(true);
      } else if (mode === 'loadMore') {
        setLoadingMore(true);
      }

      setError(null);

      try {
        const url = `${baseUrl}&_page=${pageToLoad}`;
        console.log(url, 'url fetchUsers<<>>');
        const res = await fetch(url);
        if (!res.ok) {
          console.log(res, 'err res fetchUsers<<>>');
          throw new Error(`Request failed (${res.status})`);
        }
        const json = await res.json();
        console.log(json, 'json fetchUsers<<>>');
        if (!Array.isArray(json)) {
          console.log(json, 'err json fetchUsers<<>>');
          throw new Error('Invalid response from server');
        }
        setPage(pageToLoad);
        setUsers(prev => (append ? [...prev, ...json] : json));
        setHasMore(pageToLoad < MAX_PAGE && json.length > 0);
      } catch (e) {
        if (mode === 'initial') {
          setUsers([]);
        }
        setError(e instanceof Error ? e.message : 'Something went wrong');
        console.log(e, 'err e fetchUsers<<>>');
      } finally {
        setLoading(false);
        setRefreshing(false);
        setLoadingMore(false);
      }
    },
    [baseUrl],
  );

  useEffect(() => {
    fetchPage(1, { append: false, mode: 'initial' });
  }, [fetchPage]);

  const refetch = useCallback(() => {
    setHasMore(true);
    fetchPage(1, { append: false, mode: 'refresh' });
  }, [fetchPage]);

  const loadMore = useCallback(() => {
    if (loading || loadingMore || !hasMore) {
      return;
    }
    const nextPage = page + 1;
    if (nextPage > MAX_PAGE) {
      return;
    }
    fetchPage(nextPage, { append: true, mode: 'loadMore' });
  }, [fetchPage, hasMore, loading, loadingMore, page]);

  return {
    users,
    loading,
    refreshing,
    loadingMore,
    error,
    refetch,
    loadMore,
    page,
    hasMore,
  };
}

export default useFetchUsers;

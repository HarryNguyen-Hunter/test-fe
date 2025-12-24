import { useCallback, useEffect, useRef, useState } from "react";
import { fetchEmployees } from "../services/api";
import type { Employee } from "../types";

export const useInfiniteEmployees = (resultsPerPage: number = 20) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const loadingRef = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = useCallback(async () => {
    if (loadingRef.current) return;

    loadingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const data = await fetchEmployees(page, resultsPerPage);
      if (data.length === 0) {
        setHasMore(false);
      } else {
        setEmployees((prev) => [...prev, ...data]);
        setPage((prev) => prev + 1);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch data");
    } finally {
      loadingRef.current = false;
      setTimeout(() => {
        setLoading(false);
      }, 500);
    }
  }, [page, resultsPerPage]);

  useEffect(() => {
    if (page === 1 && employees.length === 0 && !loadingRef.current) {
      loadMore();
    }
  }, []);

  return { employees, loading, error, loadMore, hasMore };
};

import { useEffect, useState } from 'react';
import { fetchEmployees } from '../services/api';
import type { Employee } from '../types';

export const usePaginatedEmployees = (resultsPerPage: number = 10) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchEmployees(page, resultsPerPage);
        setEmployees(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [page, resultsPerPage]);

  const goToNextPage = () => setPage((prev) => prev + 1);
  const goToPreviousPage = () => setPage((prev) => Math.max(1, prev - 1));

  return { employees, loading, error, page, setPage, goToNextPage, goToPreviousPage };
};

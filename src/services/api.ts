import apiClient from '../lib/axios-client';
import type { ApiResponse, Employee } from '../types';

const SEED = 'softflex-frontend-test';

export const fetchEmployees = async (
  page: number,
  results: number = 10
): Promise<Employee[]> => {
  const response = await apiClient.get<ApiResponse>('', {
    params: {
      page,
      results,
      seed: SEED,
      inc: "login,name,email,phone,picture,location",
    },
  });
  return response.data.results;
};

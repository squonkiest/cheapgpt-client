import { ApiResponse } from '../types/apiResponse'
import api from './api'

export const sendRequest = async (prompt: string): Promise<ApiResponse> => {
  const res = await api.get(`/openai-request?${prompt}`);
  return res.data;
}
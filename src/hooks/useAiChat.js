import { useQuery, useQueryClient } from '@tanstack/react-query';
import { expensesApi } from '../api/expenses';

export const AI_CHAT_KEY = ['ai-chat'];

const EMPTY_CHAT = { messages: [], loading: false };

/**
 * Keeps the AI conversation inside the React Query cache so it survives
 * navigating away from (and back to) the Expenses & AI page.
 */
export function useAiChat() {
  const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: AI_CHAT_KEY,
    queryFn: () => EMPTY_CHAT,
    initialData: EMPTY_CHAT,
    staleTime: Infinity,
    gcTime: Infinity
  });

  const messages = data?.messages ?? [];
  const loading = data?.loading ?? false;

  const setChat = (updater) => {
    queryClient.setQueryData(AI_CHAT_KEY, (prev = EMPTY_CHAT) => updater(prev));
  };

  const ask = async (prompt, expenseData) => {
    const query = prompt.trim();
    if (!query) return;

    setChat((prev) => ({
      ...prev,
      messages: [...prev.messages, { role: 'user', text: query }],
      loading: true
    }));

    try {
      const res = await expensesApi.askAi(query, expenseData);
      const reply = res.success
        ? { role: 'ai', text: res.response, structured: res.structured || null }
        : {
            role: 'ai',
            text: 'Unable to generate advice at this moment. Please check your Gemini API key in the backend.',
            structured: null
          };
      setChat((prev) => ({ ...prev, messages: [...prev.messages, reply] }));
    } catch (err) {
      setChat((prev) => ({
        ...prev,
        messages: [
          ...prev.messages,
          { role: 'ai', text: `Error: ${err.message || 'Failed to connect to AI advisor.'}`, structured: null }
        ]
      }));
    } finally {
      setChat((prev) => ({ ...prev, loading: false }));
    }
  };

  const clearChat = () => setChat(() => ({ messages: [], loading: false }));

  return { messages, loading, ask, clearChat };
}

import { useState, useCallback } from 'react';

type AsyncState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

type AsyncOperationOptions = {
  onSuccess?: () => void;
  onError?: (error: string) => void;
  successMessage?: string;
  errorMessage?: string;
};

export function useAsyncOperation<T = void>() {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (
      operation: () => Promise<T>,
      options?: AsyncOperationOptions
    ) => {
      setState({ data: null, loading: true, error: null });

      try {
        const result = await operation();
        setState({ data: result, loading: false, error: null });
        
        if (options?.onSuccess) {
          options.onSuccess();
        }
        
        return result;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
        setState({ data: null, loading: false, error: errorMessage });
        
        if (options?.onError) {
          options.onError(errorMessage);
        }
        
        throw err;
      }
    },
    []
  );

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return {
    ...state,
    execute,
    reset,
  };
}

// Simulated delay for mock operations
export function simulateDelay(ms: number = 800): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Simulated error for testing
export function simulateError(errorRate: number = 0.1): void {
  if (Math.random() < errorRate) {
    throw new Error('Network request failed. Please try again.');
  }
}

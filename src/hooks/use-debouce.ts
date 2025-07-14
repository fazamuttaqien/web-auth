import { useState, useEffect, useCallback } from 'react';
import { debounce } from 'lodash-es';

const useDebouncedState = (initialValue: string, delay: number) => {
  const [value, setValue] = useState(initialValue);
  const [debouncedValue, setDebouncedValue] = useState(initialValue);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const setValueDebounced = useCallback(
    debounce((newValue) => {
      setDebouncedValue(newValue);
    }, delay),
    [],
  );

  const updateValue = (newValue: string) => {
    setValue(newValue);
    setValueDebounced(newValue);
  };

  // cleanup debounce function on unmount
  // usefull for unfinished action and navigate to another page
  useEffect(() => {
    return () => setValueDebounced.cancel();
  }, [setValueDebounced]);

  return [value, debouncedValue, updateValue] as const;
};

export default useDebouncedState;

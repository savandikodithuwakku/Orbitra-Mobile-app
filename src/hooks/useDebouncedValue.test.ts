import { act, renderHook } from '@testing-library/react-native';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { useDebouncedValue } from './useDebouncedValue';

describe('useDebouncedValue', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('keeps the previous value until the delay has elapsed', async () => {
    let value = 'first';
    const { result, rerender } = await renderHook(() =>
      useDebouncedValue(value),
    );

    expect(result.current).toBe('first');

    value = 'second';
    await rerender(undefined);
    await act(async () => {
      jest.advanceTimersByTime(399);
    });
    expect(result.current).toBe('first');

    await act(async () => {
      jest.advanceTimersByTime(1);
    });
    expect(result.current).toBe('second');
  });

  it('updates after a custom delay', async () => {
    let value = 1;
    const { result, rerender } = await renderHook(() =>
      useDebouncedValue(value, 250),
    );

    value = 2;
    await rerender(undefined);
    await act(async () => {
      jest.advanceTimersByTime(249);
    });
    expect(result.current).toBe(1);

    await act(async () => {
      jest.advanceTimersByTime(1);
    });
    expect(result.current).toBe(2);
  });

  it('only emits the last value after rapid changes', async () => {
    let value = 'first';
    const { result, rerender } = await renderHook(() =>
      useDebouncedValue(value, 400),
    );

    value = 'second';
    await rerender(undefined);
    await act(async () => {
      jest.advanceTimersByTime(200);
    });

    value = 'third';
    await rerender(undefined);
    await act(async () => {
      jest.advanceTimersByTime(200);
    });
    expect(result.current).toBe('first');

    await act(async () => {
      jest.advanceTimersByTime(199);
    });
    expect(result.current).toBe('first');

    await act(async () => {
      jest.advanceTimersByTime(1);
    });
    expect(result.current).toBe('third');
  });
});

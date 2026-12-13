import { act, fireEvent } from '@testing-library/react-native';
import {
  describe,
  expect,
  it,
  jest,
  beforeEach,
  afterEach,
} from '@jest/globals';
import { useGetArticlesQuery } from '@/features/articles/api/articlesApi';
import { renderWithProviders } from '@/test-utils';
import type { ArticlesResponse } from '@/features/articles/types';
import { HomeScreen } from './HomeScreen';

jest.mock('@/features/articles/api/articlesApi', () => ({
  useGetArticlesQuery: jest.fn(),
}));

jest.mock('@/features/articles/components/ArticleCard', () => ({
  ArticleCard: ({ article }: { article: { title: string } }) => {
    const ReactLib = jest.requireActual('react') as typeof import('react');
    const Native = jest.requireActual(
      'react-native',
    ) as typeof import('react-native');
    return ReactLib.createElement(Native.Text, null, article.title);
  },
}));

const emptyResponse: ArticlesResponse = {
  count: 0,
  next: null,
  previous: null,
  results: [],
};

const articlesQuery = jest.mocked(useGetArticlesQuery);

function renderHome() {
  return renderWithProviders(
    <HomeScreen
      navigation={{ navigate: jest.fn() } as never}
      route={{ key: 'home', name: 'Home' } as never}
    />,
  );
}

function setQueryState(
  state: Partial<ReturnType<typeof useGetArticlesQuery>>,
): void {
  articlesQuery.mockReturnValue({
    currentData: emptyResponse,
    data: emptyResponse,
    isError: false,
    isLoading: false,
    isFetching: false,
    refetch: jest.fn() as never,
    ...state,
  } as ReturnType<typeof useGetArticlesQuery>);
}

describe('HomeScreen Smart Search', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    articlesQuery.mockReset();
    setQueryState({});
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('debounces keywords and combines them with the selected source', async () => {
    const { getByLabelText, getByRole } = await renderHome();
    const searchInput = getByLabelText('Search articles');

    await fireEvent.changeText(searchInput, 'NASA');
    expect(articlesQuery.mock.calls.at(-1)?.[0]).toEqual({
      search: '',
      newsSite: undefined,
    });
    expect(articlesQuery.mock.calls.at(-1)?.[1]).toEqual({ skip: true });

    await act(async () => {
      jest.advanceTimersByTime(399);
    });
    expect(articlesQuery.mock.calls.at(-1)?.[0]).toEqual({
      search: '',
      newsSite: undefined,
    });
    expect(articlesQuery.mock.calls.at(-1)?.[1]).toEqual({ skip: true });

    await act(async () => {
      jest.advanceTimersByTime(1);
    });
    await fireEvent.press(getByRole('button', { name: 'Space.com' }));

    expect(articlesQuery.mock.calls.at(-1)?.[0]).toEqual({
      search: 'NASA',
      newsSite: 'Space.com',
    });
    expect(articlesQuery.mock.calls.at(-1)?.[1]).toEqual({ skip: false });
  });

  it('shows an empty search state and clears both query and source filter', async () => {
    const { getByLabelText, getByRole, getByText } = await renderHome();

    await fireEvent.changeText(
      getByLabelText('Search articles'),
      'xyzabc123456',
    );
    await act(async () => {
      jest.advanceTimersByTime(400);
    });
    await fireEvent.press(getByRole('button', { name: 'ESA' }));

    expect(getByText('No results found')).toBeTruthy();
    await fireEvent.press(
      getByRole('button', { name: 'Clear search and filters' }),
    );

    expect(getByLabelText('Search articles').props.value).toBe('');
    expect(
      getByRole('button', { name: 'All' }).props.accessibilityState,
    ).toEqual({ selected: true });
    await act(async () => {
      jest.advanceTimersByTime(400);
    });
    expect(articlesQuery.mock.calls.at(-1)?.[0]).toEqual({
      search: '',
      newsSite: undefined,
    });
    expect(getByText('No articles yet')).toBeTruthy();
  });

  it('does not show a previous response while a new argument is pending', async () => {
    const oldArticle = {
      id: 1,
      title: 'Old unrelated article',
      url: 'https://example.com',
      image_url: '',
      news_site: 'NASA',
      summary: 'Old result',
      published_at: '2026-01-01T00:00:00Z',
    };
    const previousResponse: ArticlesResponse = {
      count: 1,
      next: null,
      previous: null,
      results: [oldArticle as ArticlesResponse['results'][number]],
    };
    setQueryState({ currentData: previousResponse, data: previousResponse });
    const { getByLabelText, queryByText, rerender, getByText } =
      await renderHome();

    expect(getByText('Old unrelated article')).toBeTruthy();
    await fireEvent.changeText(getByLabelText('Search articles'), 'Mars');
    expect(queryByText('Old unrelated article')).toBeNull();
    expect(getByText('Finding space news…')).toBeTruthy();

    setQueryState({
      currentData: undefined,
      data: previousResponse,
      isFetching: true,
    });
    rerender(
      <HomeScreen
        navigation={{ navigate: jest.fn() } as never}
        route={{ key: 'home', name: 'Home' } as never}
      />,
    );
    expect(queryByText('Old unrelated article')).toBeNull();
    expect(getByText('Finding space news…')).toBeTruthy();
  });

  it('shows a retry state for a failed request', async () => {
    const refetch = jest.fn();
    setQueryState({
      currentData: undefined,
      data: undefined,
      isError: true,
      refetch: refetch as never,
    });
    const { getByRole, getByText } = await renderHome();

    expect(getByText(/couldn.t load these articles/i)).toBeTruthy();
    await fireEvent.press(getByRole('button', { name: 'Retry' }));
    expect(refetch).toHaveBeenCalledTimes(1);
  });
});

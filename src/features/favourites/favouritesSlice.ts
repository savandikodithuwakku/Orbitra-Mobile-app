import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/store';

export type FavouriteArticle = {
  id: number;
  title: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  url: string;
};

export type FavouritesState = {
  items: FavouriteArticle[];
};

const initialState: FavouritesState = {
  items: [],
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite(state, action: PayloadAction<FavouriteArticle>) {
      const existingIndex = state.items.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (existingIndex >= 0) {
        state.items = state.items.filter(
          (item) => item.id !== action.payload.id,
        );
      } else {
        state.items.push(action.payload);
      }
    },
    removeFavourite(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const { toggleFavourite, removeFavourite } = favouritesSlice.actions;
export const selectFavourites = (state: RootState) => state.favourites.items;
export const selectIsFavourite = (id: number) => (state: RootState) =>
  state.favourites.items.some((item) => item.id === id);

export default favouritesSlice.reducer;

import { configureStore, createSlice } from "@reduxjs/toolkit";

// ── Nav Slice ───────────────────────────────────────────────────
const navSlice = createSlice({
  name: "nav",
  initialState: {
    activeMenu: null,
    menuOpen: false,   // mobile
  },
  reducers: {
    setActiveMenu(state, action) {
      state.activeMenu = state.activeMenu === action.payload ? null : action.payload;
    },
    closeMenus(state) { state.activeMenu = null; },
    toggleMobileMenu(state) { state.menuOpen = !state.menuOpen; },
    closeMobileMenu(state) { state.menuOpen = false; },
  },
});

// ── Hero Slice ──────────────────────────────────────────────────
const heroSlice = createSlice({
  name: "hero",
  initialState: {
    currentGame: 0,
  },
  reducers: {
    nextGame(state) { state.currentGame = (state.currentGame + 1) % 3; },
    prevGame(state) { state.currentGame = (state.currentGame - 1 + 3) % 3; },
    setGame(state, action) { state.currentGame = action.payload; },
  },
});

export const { setActiveMenu, closeMenus, toggleMobileMenu, closeMobileMenu } = navSlice.actions;
export const { nextGame, prevGame, setGame } = heroSlice.actions;

const store = configureStore({
  reducer: {
    nav: navSlice.reducer,
    hero: heroSlice.reducer,
  },
});

export default store;

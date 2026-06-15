// Global state store — using Zustand (lightweight, no boilerplate)
// Install: npm install zustand
import { create } from 'zustand';
import riskSlice     from './riskSlice.js';
import alertSlice    from './alertSlice.js';
import locationSlice from './locationSlice.js';
import uiSlice       from './uiSlice.js';

export const useStore = create((...a) => ({
  ...riskSlice(...a),
  ...alertSlice(...a),
  ...locationSlice(...a),
  ...uiSlice(...a),
}));

import type { Graph } from "../types/graph";

export type Network = typeof network;

export const network: Graph = {
  nodes: {
    Lahore: { x: 100, y: 280 },
    Islamabad: { x: 220, y: 120 },
    Multan: { x: 220, y: 440 },
    Abbottabad: { x: 380, y: 120 },
    Faisalabad: { x: 380, y: 280 },
    Bahawalpur: { x: 380, y: 440 },
    Peshawar: { x: 540, y: 120 },
    Sukkur: { x: 540, y: 440 },
    Karachi: { x: 680, y: 280 },
  },
  edges: {
    Lahore: { Islamabad: 375, Multan: 340, Faisalabad: 180 },
    Islamabad: { Lahore: 375, Abbottabad: 120, Faisalabad: 315 },
    Multan: { Lahore: 340, Bahawalpur: 100, Faisalabad: 220 },
    Abbottabad: { Islamabad: 120, Peshawar: 190 },
    Faisalabad: {
      Lahore: 180,
      Islamabad: 315,
      Multan: 220,
      Peshawar: 380,
      Sukkur: 520,
    },
    Bahawalpur: { Multan: 100, Sukkur: 360 },
    Peshawar: { Abbottabad: 190, Faisalabad: 380, Karachi: 1650 },
    Sukkur: { Bahawalpur: 360, Faisalabad: 520, Karachi: 460 },
    Karachi: { Peshawar: 1650, Sukkur: 460 },
  },
};


import { SimulationParams, CellType } from './types';

export const GRID_WIDTH: number = 50;
export const GRID_HEIGHT: number = 40;

export const INITIAL_PARAMS: SimulationParams = {
  baseTemperature: 20,
  houseHeatFactor: 15,
  treeCoolingFactor: -10,
  heatRadius: 6,
};

export const INITIAL_GRID_STRUCTURE: CellType[][] = Array(GRID_HEIGHT)
  .fill(0)
  .map(() => Array(GRID_WIDTH).fill(CellType.EMPTY));

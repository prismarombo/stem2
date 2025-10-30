
export enum CellType {
  EMPTY,
  HOUSE,
  TREE,
}

export enum Tool {
  HOUSE,
  TREE,
  ERASER,
}

export interface GridCell {
  type: CellType;
  heatValue: number;
}

export type GridStructure = CellType[][];
export type GridData = GridCell[][];

export interface SimulationParams {
  baseTemperature: number;
  houseHeatFactor: number;
  treeCoolingFactor: number;
  heatRadius: number;
}


import React, { useMemo } from 'react';
import { GridData, CellType } from '../types';
import { HouseIcon, TreeIcon } from './Icons';
import { GRID_WIDTH, GRID_HEIGHT } from '../constants';

interface SimulationGridProps {
  gridData: GridData;
  onCellMouseDown: (x: number, y: number) => void;
  onCellMouseEnter: (x: number, y: number) => void;
}

const SimulationGrid: React.FC<SimulationGridProps> = ({ gridData, onCellMouseDown, onCellMouseEnter }) => {
  const { maxHeat, minHeat } = useMemo(() => {
    let max = -Infinity;
    let min = Infinity;
    gridData.forEach(row => {
      row.forEach(cell => {
        if (cell.heatValue > max) max = cell.heatValue;
        if (cell.heatValue < min) min = cell.heatValue;
      });
    });
    return { maxHeat: Math.max(1, max), minHeat: min };
  }, [gridData]);

  const getCellColor = (heatValue: number) => {
    if (maxHeat - minHeat === 0) return 'rgba(220, 38, 38, 0)';
    const normalizedHeat = (heatValue - minHeat) / (maxHeat - minHeat);
    const alpha = Math.min(1, Math.max(0, normalizedHeat)) * 0.9;
    return `rgba(220, 38, 38, ${alpha})`;
  };

  const renderCellContent = (cellType: CellType) => {
    switch (cellType) {
      case CellType.HOUSE:
        return <HouseIcon className="w-full h-full text-gray-700 opacity-60" />;
      case CellType.TREE:
        return <TreeIcon className="w-full h-full text-green-800 opacity-60" />;
      default:
        return null;
    }
  };

  return (
    <div 
        className="flex-grow bg-gray-800 p-4 grid gap-px select-none"
        style={{ 
            gridTemplateColumns: `repeat(${GRID_WIDTH}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${GRID_HEIGHT}, minmax(0, 1fr))`
        }}
        onContextMenu={(e) => e.preventDefault()} // Prevent right-click menu
    >
      {gridData.map((row, y) =>
        row.map((cell, x) => (
          <div
            key={`${y}-${x}`}
            className="relative transition-colors duration-200"
            style={{ backgroundColor: getCellColor(cell.heatValue) }}
            onMouseDown={() => onCellMouseDown(x, y)}
            onMouseEnter={() => onCellMouseEnter(x, y)}
          >
            <div className="absolute inset-0.5 z-10">
              {renderCellContent(cell.type)}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default SimulationGrid;

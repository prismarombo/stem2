
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import SimulationGrid from './components/SimulationGrid';
import ControlsMenu from './components/ControlsMenu';
import { CellType, Tool, SimulationParams, GridStructure, GridData } from './types';
import { INITIAL_PARAMS, INITIAL_GRID_STRUCTURE, GRID_WIDTH, GRID_HEIGHT } from './constants';

const App: React.FC = () => {
  const [params, setParams] = useState<SimulationParams>(INITIAL_PARAMS);
  const [selectedTool, setSelectedTool] = useState<Tool>(Tool.HOUSE);
  const [gridStructure, setGridStructure] = useState<GridStructure>(INITIAL_GRID_STRUCTURE);
  const [gridData, setGridData] = useState<GridData>(() =>
    INITIAL_GRID_STRUCTURE.map(row => row.map(type => ({ type, heatValue: INITIAL_PARAMS.baseTemperature })))
  );
  const [isMouseDown, setIsMouseDown] = useState(false);

  const influences = useMemo(() => {
    const influenceMap: {x: number, y: number, type: CellType}[] = [];
    gridStructure.forEach((row, y) => {
      row.forEach((type, x) => {
        if (type !== CellType.EMPTY) {
          influenceMap.push({ x, y, type });
        }
      });
    });
    return influenceMap;
  }, [gridStructure]);

  useEffect(() => {
    const newGridData = gridStructure.map((row, y) =>
      row.map((type, x) => {
        let heatInfluence = 0;
        
        influences.forEach(influence => {
            const distance = Math.sqrt(Math.pow(x - influence.x, 2) + Math.pow(y - influence.y, 2));
            if (distance < params.heatRadius) {
                const falloff = (1 - (distance / params.heatRadius)) ** 2; // Squared falloff for a more pronounced effect
                if (influence.type === CellType.HOUSE) {
                    heatInfluence += params.houseHeatFactor * falloff;
                } else if (influence.type === CellType.TREE) {
                    heatInfluence += params.treeCoolingFactor * falloff;
                }
            }
        });

        const finalHeat = params.baseTemperature + heatInfluence;
        return { type, heatValue: Math.max(params.baseTemperature + params.treeCoolingFactor, finalHeat) };
      })
    );
    setGridData(newGridData);
  }, [gridStructure, params, influences]);

  const handleParamChange = useCallback(<K extends keyof SimulationParams>(
    key: K,
    value: SimulationParams[K]
  ) => {
    setParams(prevParams => ({ ...prevParams, [key]: value }));
  }, []);

  const handleToolSelect = useCallback((tool: Tool) => {
    setSelectedTool(tool);
  }, []);

  const updateCell = useCallback((x: number, y: number) => {
    setGridStructure(prevGrid => {
        const newGrid = prevGrid.map(row => [...row]);
        let newType: CellType;
        switch(selectedTool) {
            case Tool.HOUSE: newType = CellType.HOUSE; break;
            case Tool.TREE: newType = CellType.TREE; break;
            case Tool.ERASER: newType = CellType.EMPTY; break;
            default: newType = newGrid[y][x];
        }

        if (newGrid[y][x] !== newType) {
            newGrid[y][x] = newType;
            return newGrid;
        }
        return prevGrid;
    });
  }, [selectedTool]);

  const handleCellMouseDown = useCallback((x: number, y: number) => {
    setIsMouseDown(true);
    updateCell(x, y);
  }, [updateCell]);

  const handleCellMouseEnter = useCallback((x: number, y: number) => {
    if (isMouseDown) {
      updateCell(x, y);
    }
  }, [isMouseDown, updateCell]);

  const handleMouseUp = useCallback(() => {
    setIsMouseDown(false);
  }, []);

  const handleReset = useCallback(() => {
    setGridStructure(INITIAL_GRID_STRUCTURE);
    setParams(INITIAL_PARAMS);
    setSelectedTool(Tool.HOUSE);
  }, []);

  useEffect(() => {
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseUp]);


  return (
    <div className="w-screen h-screen bg-gray-900 text-white flex flex-col md:flex-row overflow-hidden">
      <div className="flex-grow flex flex-col">
        <header className="p-4 bg-gray-800 border-b-2 border-gray-700 text-center">
            <h1 className="text-xl md:text-3xl font-bold text-blue-400">Simulador de Isla de Calor Urbano</h1>
            <p className="text-sm text-gray-400 mt-1">Construye casas o planta árboles y observa el impacto en la temperatura local.</p>
        </header>
        <main className="flex-grow relative">
            <SimulationGrid 
                gridData={gridData}
                onCellMouseDown={handleCellMouseDown}
                onCellMouseEnter={handleCellMouseEnter}
            />
        </main>
      </div>
      <ControlsMenu 
        params={params}
        onParamChange={handleParamChange}
        selectedTool={selectedTool}
        onToolSelect={handleToolSelect}
        onReset={handleReset}
      />
    </div>
  );
};

export default App;

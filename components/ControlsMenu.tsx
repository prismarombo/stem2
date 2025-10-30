
import React from 'react';
import { SimulationParams, Tool } from '../types';
import { HouseIcon, TreeIcon, EraserIcon } from './Icons';

interface ControlsMenuProps {
  params: SimulationParams;
  onParamChange: <K extends keyof SimulationParams>(key: K, value: SimulationParams[K]) => void;
  selectedTool: Tool;
  onToolSelect: (tool: Tool) => void;
  onReset: () => void;
}

const ToolButton: React.FC<{
  label: string;
  tool: Tool;
  selectedTool: Tool;
  onSelect: (tool: Tool) => void;
  children: React.ReactNode;
}> = ({ label, tool, selectedTool, onSelect, children }) => {
  const isSelected = selectedTool === tool;
  return (
    <button
      onClick={() => onSelect(tool)}
      className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all duration-200 ${
        isSelected
          ? 'bg-blue-600 border-blue-400 text-white shadow-lg'
          : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600 hover:border-gray-500'
      }`}
      title={label}
    >
      {children}
      <span className="text-xs mt-1 font-semibold">{label}</span>
    </button>
  );
};

const SliderControl: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}> = ({ label, value, min, max, step, onChange }) => (
  <div className="space-y-2">
    <label className="flex justify-between items-center text-sm font-medium text-gray-300">
      <span>{label}</span>
      <span className="px-2 py-0.5 bg-gray-700 rounded-md text-white font-mono">{value}</span>
    </label>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-blue-500"
    />
  </div>
);


const ControlsMenu: React.FC<ControlsMenuProps> = ({ params, onParamChange, selectedTool, onToolSelect, onReset }) => {
  return (
    <div className="w-80 bg-gray-800 text-white p-4 flex flex-col space-y-6 overflow-y-auto border-l-2 border-gray-700">
      <h2 className="text-2xl font-bold text-center border-b border-gray-600 pb-3">Controles</h2>
      
      <div className="space-y-4 p-4 bg-gray-900/50 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-400">Parámetros</h3>
        <SliderControl 
            label="Temperatura Base (°C)"
            value={params.baseTemperature}
            min={-10} max={40} step={1}
            onChange={(v) => onParamChange('baseTemperature', v)}
        />
        <SliderControl 
            label="Factor Calor (Casas)"
            value={params.houseHeatFactor}
            min={0} max={50} step={1}
            onChange={(v) => onParamChange('houseHeatFactor', v)}
        />
        <SliderControl 
            label="Factor Frío (Árboles)"
            value={params.treeCoolingFactor}
            min={-50} max={0} step={1}
            onChange={(v) => onParamChange('treeCoolingFactor', v)}
        />
        <SliderControl 
            label="Radio de Influencia"
            value={params.heatRadius}
            min={1} max={15} step={0.5}
            onChange={(v) => onParamChange('heatRadius', v)}
        />
      </div>

      <div className="space-y-3 p-4 bg-gray-900/50 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-400">Herramientas</h3>
        <div className="grid grid-cols-3 gap-3">
            <ToolButton label="Casa" tool={Tool.HOUSE} selectedTool={selectedTool} onSelect={onToolSelect}>
                <HouseIcon className="w-8 h-8"/>
            </ToolButton>
            <ToolButton label="Árbol" tool={Tool.TREE} selectedTool={selectedTool} onSelect={onToolSelect}>
                <TreeIcon className="w-8 h-8"/>
            </ToolButton>
            <ToolButton label="Borrador" tool={Tool.ERASER} selectedTool={selectedTool} onSelect={onToolSelect}>
                <EraserIcon className="w-8 h-8"/>
            </ToolButton>
        </div>
      </div>

      <div className="flex-grow"></div>

      <button
        onClick={onReset}
        className="w-full py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors duration-200"
      >
        Reiniciar Simulación
      </button>
    </div>
  );
};

export default ControlsMenu;

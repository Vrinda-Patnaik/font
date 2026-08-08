import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SceneId } from '../types';

interface JourneyProgressProps {
  activeScene: SceneId;
  onSelectScene: (sceneId: SceneId) => void;
}

const JOURNEY_STAGES: { id: SceneId; label: string; step: number; description: string; color: string; rgb: string }[] = [
  { id: 'fonthill', label: 'Fonthill', step: 1, description: 'Niagara Town', color: '#D4A373', rgb: '212, 163, 115' },
  { id: 'fruit-belt', label: 'Fruit Belt', step: 2, description: 'Soil & Orchard', color: '#E76F51', rgb: '231, 111, 81' },
  { id: 'coffee-plant', label: 'Coffee Plant', step: 3, description: 'Shade Grown', color: '#76BFA8', rgb: '118, 191, 168' },
  { id: 'farmers', label: 'Farmers', step: 4, description: 'Origin Families', color: '#C86D51', rgb: '200, 109, 81' },
  { id: 'roasters', label: 'Roasters', step: 5, description: 'Artisan Flame', color: '#5E9B8B', rgb: '94, 155, 139' },
  { id: 'baristas', label: 'Baristas', step: 6, description: 'Precision Pour', color: '#8CD0BC', rgb: '140, 208, 188' },
  { id: 'your-cup', label: 'Your Cup', step: 7, description: 'The First Sip', color: '#E9C46A', rgb: '233, 196, 106' },
];

export const JourneyProgress: React.FC<JourneyProgressProps> = ({
  activeScene,
  onSelectScene,
}) => {
  const [hoveredStageIndex, setHoveredStageIndex] = useState<number | null>(null);

  const currentStageIndex = JOURNEY_STAGES.findIndex((s) => s.id === activeScene);
  const isStoryActive = currentStageIndex !== -1;

  if (!isStoryActive) return null;

  const activeIndex = hoveredStageIndex !== null ? hoveredStageIndex : currentStageIndex;
  const activeStage = JOURNEY_STAGES[activeIndex] || JOURNEY_STAGES[0];
  const activeColor = activeStage.color;
  const activeRgb = activeStage.rgb;

  const displayStageIndex = hoveredStageIndex !== null ? hoveredStageIndex : currentStageIndex;
  const displayStage = JOURNEY_STAGES[displayStageIndex];

  const progressPercent = ((displayStageIndex + 1) / JOURNEY_STAGES.length) * 100;

  return (
    <div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-4xl bg-[#1A100C]/95 backdrop-blur-xl rounded-2xl p-3 sm:p-4 transition-all duration-300 border border-[#3E2723] shadow-xl hidden lg:block"
      style={{
        borderColor: hoveredStageIndex !== null ? activeColor : '#3E2723',
        boxShadow: hoveredStageIndex !== null
          ? `0 0 12px rgba(${activeRgb}, 0.15), 0 10px 25px rgba(0,0,0,0.7)`
          : '0 10px 25px rgba(0,0,0,0.7)',
      }}
    >
      {/* Floating Hover Tooltip Card */}
      <AnimatePresence>
        {hoveredStageIndex !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute -top-14 z-50 pointer-events-none hidden sm:block"
            style={{
              left: `${(hoveredStageIndex / (JOURNEY_STAGES.length - 1)) * 88 + 6}%`,
              transform: 'translateX(-50%)',
            }}
          >
            <div
              className="px-3.5 py-1.5 rounded-xl bg-[#1A100C]/95 backdrop-blur-md text-center shadow-lg border whitespace-nowrap"
              style={{
                borderColor: displayStage.color,
                boxShadow: `0 2px 8px rgba(0, 0, 0, 0.5)`
              }}
            >
              <div className="flex items-center gap-1.5">
                <span
                  className="font-mono font-bold text-[10px] uppercase tracking-wider"
                  style={{ color: displayStage.color }}
                >
                  0{displayStage.step}
                </span>
                <span className="text-[#FBF8F3] font-serif font-bold text-xs">
                  {displayStage.label}
                </span>
                <span className="text-[#8A9A86] text-[10px]">• {displayStage.description}</span>
              </div>
              <div
                className="w-2 h-2 bg-[#1A100C] border-r border-b rotate-45 mx-auto -mb-2.5 mt-1"
                style={{ borderColor: displayStage.color }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: activeColor }}
          />
          <span
            className="text-[10px] sm:text-xs uppercase tracking-widest font-semibold transition-colors duration-300"
            style={{ color: activeColor }}
          >
            {hoveredStageIndex !== null ? 'Previewing Stage' : 'Journey Progress'}
          </span>
          <span className="text-xs text-[#8A9A86] font-mono">
            {displayStageIndex + 1} / {JOURNEY_STAGES.length}
          </span>
        </div>
        <div
          className="text-xs font-serif italic transition-colors duration-300 truncate max-w-[200px] sm:max-w-none"
          style={{ color: hoveredStageIndex !== null ? activeColor : '#E8DFC8' }}
        >
          {displayStage?.label}: {displayStage?.description}
        </div>
      </div>

      {/* Custom SVG Botanical Journey Line */}
      <div className="relative py-1">
        {/* SVG background vine */}
        <svg
          className="w-full h-8 overflow-visible"
          viewBox="0 0 700 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main botanical wave curve */}
          <path
            d="M 10 15 Q 125 5, 233 15 T 455 15 T 690 15"
            stroke="#3E2723"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Active progress path */}
          <path
            d="M 10 15 Q 125 5, 233 15 T 455 15 T 690 15"
            stroke={activeColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="700"
            strokeDashoffset={700 - (700 * progressPercent) / 100}
            className="transition-all duration-500 ease-out"
          />

          {/* Botanical leaf flourishes at nodes */}
          {JOURNEY_STAGES.map((stage, idx) => {
            const cx = 10 + (idx * (680 / (JOURNEY_STAGES.length - 1)));
            const cy = idx % 2 === 0 ? 12 : 18;
            const isActive = idx <= displayStageIndex;
            const isCurrent = idx === currentStageIndex;
            const isHovered = idx === hoveredStageIndex;

            const nodeColor = isHovered ? stage.color : isCurrent ? stage.color : isActive ? '#8A9A86' : '#2C1E16';
            const strokeColor = isHovered ? '#FBF8F3' : isCurrent ? '#FBF8F3' : isActive ? stage.color : '#3E2723';

            return (
              <g
                key={stage.id}
                onClick={() => onSelectScene(stage.id)}
                onMouseEnter={() => setHoveredStageIndex(idx)}
                onMouseLeave={() => setHoveredStageIndex(null)}
                className="cursor-pointer group"
              >
                {/* Node background circle */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isHovered ? 9 : isCurrent ? 8 : 5}
                  fill={nodeColor}
                  stroke={strokeColor}
                  strokeWidth={isHovered || isCurrent ? '2.5' : '2'}
                  className="transition-all duration-300"
                  style={{
                    filter: isHovered ? `drop-shadow(0 0 2px ${stage.color})` : 'none',
                  }}
                />

                {/* Subtle leaf art above active or hovered node */}
                {(isCurrent || isHovered) && (
                  <path
                    d={`M ${cx - 4} ${cy - 10} C ${cx - 2} ${cy - 16}, ${cx + 2} ${cy - 16}, ${cx + 4} ${cy - 10} C ${cx + 2} ${cy - 8}, ${cx - 2} ${cy - 8}, ${cx - 4} ${cy - 10}`}
                    fill={stage.color}
                    className="transition-colors duration-300"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Labels below nodes */}
        <div className="grid grid-cols-7 text-center mt-1">
          {JOURNEY_STAGES.map((stage, idx) => {
            const isCurrent = idx === currentStageIndex;
            const isHovered = idx === hoveredStageIndex;
            const isActive = idx <= currentStageIndex;

            return (
              <button
                key={stage.id}
                onClick={() => onSelectScene(stage.id)}
                onMouseEnter={() => setHoveredStageIndex(idx)}
                onMouseLeave={() => setHoveredStageIndex(null)}
                className={`text-[9px] sm:text-[11px] font-medium tracking-tight transition-all duration-300 truncate px-0.5 cursor-pointer ${
                  isHovered
                    ? 'font-bold scale-110'
                    : isCurrent
                    ? 'font-bold scale-105'
                    : isActive
                    ? 'text-[#FBF8F3]/90 hover:text-[#FBF8F3]'
                    : 'text-[#8A9A86]/60 hover:text-[#E8DFC8]'
                }`}
                style={{
                  color: isHovered ? stage.color : isCurrent ? stage.color : undefined,
                }}
              >
                {stage.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};


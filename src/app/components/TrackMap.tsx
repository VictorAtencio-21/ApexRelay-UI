import { useState } from "react";
import { Driver, drivers as allDrivers, trackMaps } from "../data/f1-data";
import { Info } from "lucide-react";

interface TrackMapProps {
  circuitName: string;
  selectedDrivers?: string[];
}

export function TrackMap({ circuitName, selectedDrivers = [] }: TrackMapProps) {
  const [hoveredDriver, setHoveredDriver] = useState<string | null>(null);
  
  const trackData = trackMaps[circuitName] || trackMaps["Bahrain International Circuit"];
  const { path, width, height } = trackData;

  // Generate racing lines for selected drivers
  const generateRacingLine = (driverId: string, offsetFactor: number) => {
    // This is a simplified version - in reality, racing lines would be more complex
    // We'll offset the track path slightly for each driver
    return path;
  };

  return (
    <div className="retro-panel h-full">
      <div className="retro-panel-header">
        <span className="retro-text-green">/// TRACK MAP</span>
      </div>
      <div className="retro-panel-content">
        <div className="mb-3">
          <h3 className="retro-text-mono text-sm">{circuitName}</h3>
          <div className="flex items-center gap-2 mt-1 retro-text-dim text-xs">
            <Info className="w-3 h-3" />
            <span>Select drivers to view racing lines</span>
          </div>
        </div>

        {/* Track Map SVG */}
        <div className="retro-track-map-container">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto"
            style={{ maxHeight: "400px" }}
          >
            {/* Track outline */}
            <path
              d={path}
              fill="none"
              stroke="#333333"
              strokeWidth="20"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={path}
              fill="none"
              stroke="#1a1a1a"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            
            {/* Racing surface */}
            <path
              d={path}
              fill="none"
              stroke="#00ff41"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.3"
            />

            {/* Start/Finish line indicator */}
            <g>
              <circle cx="50" cy="200" r="8" fill="#ff0000" opacity="0.8" />
              <circle cx="50" cy="200" r="5" fill="#ffffff" opacity="1">
                <animate
                  attributeName="opacity"
                  values="1;0.3;1"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
            </g>

            {/* Racing lines for selected drivers */}
            {selectedDrivers.map((driverId, index) => {
              const driver = allDrivers.find((d) => d.id === driverId);
              if (!driver) return null;

              const offset = (index - selectedDrivers.length / 2) * 2;
              
              return (
                <g key={driverId}>
                  <path
                    d={path}
                    fill="none"
                    stroke={driver.color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="5,5"
                    opacity={hoveredDriver === driverId ? 1 : 0.6}
                    style={{ 
                      transform: `translate(${offset}px, ${offset}px)`,
                      transition: "opacity 0.2s",
                    }}
                  />
                </g>
              );
            })}

            {/* Track sectors (visual indication) */}
            <text x="100" y="180" fill="#00ff41" fontSize="12" opacity="0.5">
              S1
            </text>
            <text x="350" y="170" fill="#00ff41" fontSize="12" opacity="0.5">
              S2
            </text>
            <text x="250" y="330" fill="#00ff41" fontSize="12" opacity="0.5">
              S3
            </text>
          </svg>
        </div>

        {/* Driver Legend */}
        {selectedDrivers.length > 0 && (
          <div className="mt-4">
            <div className="retro-text-green text-sm mb-2">RACING LINES:</div>
            <div className="grid grid-cols-2 gap-2">
              {selectedDrivers.map((driverId) => {
                const driver = allDrivers.find((d) => d.id === driverId);
                if (!driver) return null;

                return (
                  <div
                    key={driverId}
                    className="flex items-center gap-2 p-2 retro-border cursor-pointer hover:bg-[#00ff41] hover:bg-opacity-5 transition-colors"
                    onMouseEnter={() => setHoveredDriver(driverId)}
                    onMouseLeave={() => setHoveredDriver(null)}
                  >
                    <div
                      className="w-4 h-4 retro-border"
                      style={{ 
                        backgroundColor: driver.color,
                        opacity: hoveredDriver === driverId ? 1 : 0.6,
                      }}
                    />
                    <div>
                      <div className="retro-text-mono text-sm">{driver.id}</div>
                      <div className="text-xs retro-text-dim">{driver.name}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Track Info */}
        <div className="mt-4 p-3 retro-border">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <div className="retro-text-dim mb-1">CIRCUIT LENGTH</div>
              <div className="retro-text-mono">5.412 km</div>
            </div>
            <div>
              <div className="retro-text-dim mb-1">TOTAL LAPS</div>
              <div className="retro-text-mono">57</div>
            </div>
            <div>
              <div className="retro-text-dim mb-1">RACE DISTANCE</div>
              <div className="retro-text-mono">308.238 km</div>
            </div>
            <div>
              <div className="retro-text-dim mb-1">LAP RECORD</div>
              <div className="retro-text-mono retro-text-yellow">1:31.447</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

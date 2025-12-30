import { useState, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { LapData, Driver, drivers as allDrivers } from "../data/f1-data";

interface RaceReplayProps {
  raceData: LapData[];
}

export function RaceReplay({ raceData }: RaceReplayProps) {
  const [currentLap, setCurrentLap] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [selectedDrivers, setSelectedDrivers] = useState<string[]>(["VER", "LEC", "HAM"]);

  const maxLap = Math.max(...raceData.map((d) => d.lap));

  useEffect(() => {
    if (isPlaying && currentLap < maxLap) {
      const timer = setTimeout(() => {
        setCurrentLap((prev) => Math.min(prev + 1, maxLap));
      }, 1000 / playbackSpeed);
      return () => clearTimeout(timer);
    } else if (currentLap >= maxLap) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentLap, maxLap, playbackSpeed]);

  const toggleDriver = (driverId: string) => {
    setSelectedDrivers((prev) =>
      prev.includes(driverId)
        ? prev.filter((id) => id !== driverId)
        : [...prev, driverId]
    );
  };

  // Get position chart data up to current lap
  const positionChartData = Array.from({ length: currentLap }, (_, i) => {
    const lap = i + 1;
    const lapData = raceData.filter((d) => d.lap === lap);
    const dataPoint: any = { lap };
    
    selectedDrivers.forEach((driverId) => {
      const driverData = lapData.find((d) => d.driverId === driverId);
      if (driverData) {
        dataPoint[driverId] = driverData.position;
      }
    });
    
    return dataPoint;
  });

  // Get gap chart data up to current lap
  const gapChartData = Array.from({ length: currentLap }, (_, i) => {
    const lap = i + 1;
    const lapData = raceData.filter((d) => d.lap === lap);
    const dataPoint: any = { lap };
    
    selectedDrivers.forEach((driverId) => {
      const driverData = lapData.find((d) => d.driverId === driverId);
      if (driverData) {
        dataPoint[driverId] = driverData.gapToLeader;
      }
    });
    
    return dataPoint;
  });

  // Get current lap standings
  const currentLapData = raceData
    .filter((d) => d.lap === currentLap)
    .sort((a, b) => a.position - b.position);

  return (
    <div className="retro-panel">
      <div className="retro-panel-header">
        <span className="retro-text-green">/// RACE REPLAY</span>
      </div>
      <div className="retro-panel-content">
        {/* Playback Controls */}
        <div className="mb-4 p-3 retro-border">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentLap(1)}
                className="retro-control-button"
                disabled={currentLap === 1}
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="retro-control-button retro-control-button-primary"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setCurrentLap(maxLap)}
                className="retro-control-button"
                disabled={currentLap === maxLap}
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span className="retro-text-dim text-sm">SPEED:</span>
              {[0.5, 1, 2, 4].map((speed) => (
                <button
                  key={speed}
                  onClick={() => setPlaybackSpeed(speed)}
                  className={`retro-speed-button ${
                    playbackSpeed === speed ? "retro-speed-button-active" : ""
                  }`}
                >
                  {speed}x
                </button>
              ))}
            </div>
          </div>
          <div className="mb-2">
            <input
              type="range"
              min="1"
              max={maxLap}
              value={currentLap}
              onChange={(e) => setCurrentLap(Number(e.target.value))}
              className="retro-slider w-full"
            />
          </div>
          <div className="flex justify-between text-sm retro-text-mono">
            <span>LAP {currentLap.toString().padStart(2, "0")}</span>
            <span>/ {maxLap}</span>
          </div>
        </div>

        {/* Driver Selection */}
        <div className="mb-4">
          <div className="retro-text-green text-sm mb-2">SELECT DRIVERS:</div>
          <div className="flex flex-wrap gap-2">
            {allDrivers.map((driver) => (
              <button
                key={driver.id}
                onClick={() => toggleDriver(driver.id)}
                className={`retro-driver-chip ${
                  selectedDrivers.includes(driver.id) ? "retro-driver-chip-active" : ""
                }`}
                style={
                  selectedDrivers.includes(driver.id)
                    ? { borderColor: driver.color }
                    : undefined
                }
              >
                <span className="retro-text-mono text-sm">{driver.id}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Current Standings */}
        <div className="mb-4 retro-border p-3">
          <div className="retro-text-green text-sm mb-2">CURRENT POSITIONS:</div>
          <div className="space-y-1">
            {currentLapData.map((data) => {
              const driver = allDrivers.find((d) => d.id === data.driverId);
              if (!driver) return null;
              
              return (
                <div
                  key={data.driverId}
                  className="flex items-center justify-between p-2 retro-standing-row"
                >
                  <div className="flex items-center gap-3">
                    <span className="retro-position-badge">P{data.position}</span>
                    <div
                      className="w-1 h-6 retro-driver-bar"
                      style={{ backgroundColor: driver.color }}
                    />
                    <div>
                      <div className="retro-text-mono">{driver.name}</div>
                      <div className="text-xs retro-text-dim">{driver.team}</div>
                    </div>
                  </div>
                  <div className="text-right retro-text-mono text-sm">
                    <div className="retro-text-yellow">
                      {data.position === 1
                        ? "LEADER"
                        : `+${data.gapToLeader.toFixed(3)}s`}
                    </div>
                    {data.position > 1 && (
                      <div className="retro-text-dim text-xs">
                        {data.intervalToNext.toFixed(3)}s
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Position Chart */}
        <div className="mb-4">
          <div className="retro-text-green text-sm mb-2">POSITION TIMELINE:</div>
          <div className="retro-chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={positionChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#00ff41" opacity={0.1} />
                <XAxis
                  dataKey="lap"
                  stroke="#00ff41"
                  tick={{ fill: "#00ff41", fontSize: 10 }}
                  label={{ value: "LAP", position: "insideBottom", offset: -5, fill: "#00ff41" }}
                />
                <YAxis
                  reversed
                  domain={[1, 10]}
                  stroke="#00ff41"
                  tick={{ fill: "#00ff41", fontSize: 10 }}
                  label={{ value: "POSITION", angle: -90, position: "insideLeft", fill: "#00ff41" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#000000",
                    border: "1px solid #00ff41",
                    fontFamily: "monospace",
                    fontSize: "12px",
                  }}
                />
                {selectedDrivers.map((driverId) => {
                  const driver = allDrivers.find((d) => d.id === driverId);
                  return (
                    <Line
                      key={driverId}
                      type="monotone"
                      dataKey={driverId}
                      stroke={driver?.color || "#ffffff"}
                      strokeWidth={2}
                      dot={false}
                    />
                  );
                })}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gap Chart */}
        <div>
          <div className="retro-text-green text-sm mb-2">GAP TO LEADER:</div>
          <div className="retro-chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={gapChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#00ff41" opacity={0.1} />
                <XAxis
                  dataKey="lap"
                  stroke="#00ff41"
                  tick={{ fill: "#00ff41", fontSize: 10 }}
                  label={{ value: "LAP", position: "insideBottom", offset: -5, fill: "#00ff41" }}
                />
                <YAxis
                  stroke="#00ff41"
                  tick={{ fill: "#00ff41", fontSize: 10 }}
                  label={{ value: "GAP (s)", angle: -90, position: "insideLeft", fill: "#00ff41" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#000000",
                    border: "1px solid #00ff41",
                    fontFamily: "monospace",
                    fontSize: "12px",
                  }}
                />
                {selectedDrivers.map((driverId) => {
                  const driver = allDrivers.find((d) => d.id === driverId);
                  return (
                    <Line
                      key={driverId}
                      type="monotone"
                      dataKey={driverId}
                      stroke={driver?.color || "#ffffff"}
                      strokeWidth={2}
                      dot={false}
                    />
                  );
                })}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, useMemo } from "react";
import { Flag } from "lucide-react";
import { SeasonSelector } from "./components/SeasonSelector";
import { RaceCalendar } from "./components/RaceCalendar";
import { SessionSchedule } from "./components/SessionSchedule";
import { RaceReplay } from "./components/RaceReplay";
import { TrackMap } from "./components/TrackMap";
import { seasons, generateRaceData, Race } from "./data/f1-data";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

export default function App() {
  const [selectedYear, setSelectedYear] = useState(2024);
  const [selectedRace, setSelectedRace] = useState<Race | null>(null);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);

  const currentSeason = seasons.find((s) => s.year === selectedYear);
  const raceData = useMemo(() => generateRaceData(57), []);

  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-black retro-scanlines">
        {/* CRT Screen Effect Overlay */}
        <div className="retro-crt-overlay" />

        {/* Header */}
        <header className="retro-header">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="retro-logo-container">
                  <Flag className="w-8 h-8 retro-text-red" />
                </div>
                <div>
                  <h1 className="retro-title">F1 RACE CONTROL</h1>
                  <p className="retro-subtitle">
                    TELEMETRY & ANALYSIS SYSTEM v2.0
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="retro-status-indicator" />
                <span className="retro-text-green text-sm">SYSTEM ONLINE</span>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-6">
          {/* Season Selector */}
          <div className="mb-6">
            <SeasonSelector
              seasons={seasons}
              selectedYear={selectedYear}
              onSelectYear={setSelectedYear}
            />
          </div>

          {/* Main Grid Layout */}
          <div className="grid grid-cols-12 gap-4">
            {/* Left Column - Race Calendar */}
            <div className="col-span-12 lg:col-span-3">
              {currentSeason && (
                <RaceCalendar
                  races={currentSeason.races}
                  selectedRace={selectedRace}
                  onSelectRace={(race) => {
                    setSelectedRace(race);
                    setSelectedSession(null);
                  }}
                />
              )}
            </div>

            {/* Middle Column - Race Details and Replay */}
            <div className="col-span-12 lg:col-span-6 space-y-4">
              {selectedRace ? (
                <>
                  <SessionSchedule
                    race={selectedRace}
                    onSessionSelect={setSelectedSession}
                  />

                  {selectedSession && (
                    <div className="retro-panel">
                      <div className="retro-panel-header">
                        <span className="retro-text-yellow">
                          /// LOADING TELEMETRY DATA...
                        </span>
                      </div>
                      <div className="retro-panel-content">
                        <div className="retro-loading-bar">
                          <div className="retro-loading-progress" />
                        </div>
                        <p className="text-center retro-text-dim text-sm mt-2">
                          Session:{" "}
                          {
                            selectedRace.sessions.find(
                              (s) => s.id === selectedSession
                            )?.name
                          }
                        </p>
                      </div>
                    </div>
                  )}

                  <RaceReplay raceData={raceData} />
                </>
              ) : (
                <div className="retro-panel">
                  <div className="retro-panel-content text-center py-20">
                    <Flag className="w-16 h-16 mx-auto mb-4 retro-text-dim" />
                    <p className="retro-text-mono retro-text-dim">
                      SELECT A RACE FROM THE CALENDAR
                    </p>
                    <p className="text-sm retro-text-dim mt-2">
                      Choose a race to view session schedule and replay
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Track Map */}
            <div className="col-span-12 lg:col-span-3">
              {selectedRace ? (
                <TrackMap
                  circuitName={selectedRace.circuit}
                  selectedDrivers={["VER", "LEC", "HAM"]}
                />
              ) : (
                <div className="retro-panel h-full">
                  <div className="retro-panel-header">
                    <span className="retro-text-green">/// TRACK MAP</span>
                  </div>
                  <div className="retro-panel-content flex items-center justify-center min-h-[400px]">
                    <div className="text-center">
                      <div className="retro-circuit-icon mb-4" />
                      <p className="retro-text-dim text-sm">
                        NO CIRCUIT SELECTED
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer Info */}
          <div className="mt-6 retro-panel">
            <div className="retro-panel-content">
              <div className="flex items-center justify-between text-sm">
                <div className="retro-text-dim">
                  <span className="retro-text-green">©</span> 2024 F1 RACE
                  CONTROL SYSTEM
                </div>
                <div className="flex items-center gap-4 retro-text-dim">
                  <span>CPU: 12.5%</span>
                  <span>MEM: 384MB</span>
                  <span className="retro-text-green">FPS: 60</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </QueryClientProvider>
  );
}

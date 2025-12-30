import { Calendar, MapPin } from "lucide-react";
import { Race } from "../data/f1-data";

interface RaceCalendarProps {
  races: Race[];
  selectedRace: Race | null;
  onSelectRace: (race: Race) => void;
}

export function RaceCalendar({ races, selectedRace, onSelectRace }: RaceCalendarProps) {
  return (
    <div className="retro-panel h-full">
      <div className="retro-panel-header">
        <span className="retro-text-green">/// RACE CALENDAR</span>
      </div>
      <div className="retro-panel-content overflow-y-auto max-h-[calc(100vh-200px)]">
        <div className="space-y-2">
          {races.map((race) => (
            <button
              key={race.id}
              onClick={() => onSelectRace(race)}
              className={`w-full text-left retro-race-card ${
                selectedRace?.id === race.id ? "retro-race-card-active" : ""
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="retro-badge">{`R${race.round.toString().padStart(2, "0")}`}</span>
                    <span className="retro-text-mono">{race.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm retro-text-dim">
                    <MapPin className="w-3 h-3" />
                    <span>{race.circuit}</span>
                  </div>
                </div>
                <div className="text-right retro-text-dim text-sm">
                  <div className="flex items-center gap-1 justify-end">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(race.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

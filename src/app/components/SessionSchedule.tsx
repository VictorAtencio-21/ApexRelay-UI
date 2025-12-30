import { Clock, Flag } from "lucide-react";
import { Race } from "../data/f1-data";

interface SessionScheduleProps {
  race: Race;
  onSessionSelect: (sessionId: string) => void;
}

export function SessionSchedule({ race, onSessionSelect }: SessionScheduleProps) {
  return (
    <div className="retro-panel">
      <div className="retro-panel-header">
        <span className="retro-text-green">/// SESSION SCHEDULE</span>
      </div>
      <div className="retro-panel-content">
        <div className="mb-3">
          <h3 className="retro-text-mono mb-1">{race.name}</h3>
          <p className="text-sm retro-text-dim">{race.circuit}</p>
        </div>
        <div className="space-y-2">
          {race.sessions.map((session) => (
            <button
              key={session.id}
              onClick={() => onSessionSelect(session.id)}
              className="w-full text-left retro-session-card"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {session.name === "Race" ? (
                    <Flag className="w-4 h-4 retro-text-red" />
                  ) : (
                    <Clock className="w-4 h-4 retro-text-yellow" />
                  )}
                  <span className="retro-text-mono">{session.name}</span>
                </div>
                <div className="text-right text-sm retro-text-dim">
                  <div>{new Date(session.date).toLocaleDateString()}</div>
                  <div>{session.time}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

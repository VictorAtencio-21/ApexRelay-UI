import { Season } from "../data/f1-data";

interface SeasonSelectorProps {
  seasons: Season[];
  selectedYear: number;
  onSelectYear: (year: number) => void;
}

export function SeasonSelector({ seasons, selectedYear, onSelectYear }: SeasonSelectorProps) {
  return (
    <div className="retro-panel">
      <div className="retro-panel-header">
        <span className="retro-text-green">/// SEASON SELECT</span>
      </div>
      <div className="retro-panel-content">
        <div className="flex gap-2 flex-wrap">
          {seasons.map((season) => (
            <button
              key={season.year}
              onClick={() => onSelectYear(season.year)}
              className={`retro-button ${
                selectedYear === season.year ? "retro-button-active" : ""
              }`}
            >
              <span className="retro-text-mono">{season.year}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

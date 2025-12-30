// Mock F1 data for the dashboard

export interface Driver {
  id: string;
  number: number;
  name: string;
  team: string;
  color: string;
}

export interface LapData {
  lap: number;
  driverId: string;
  position: number;
  gapToLeader: number; // in seconds
  intervalToNext: number; // in seconds
}

export interface Session {
  id: string;
  name: string;
  date: string;
  time: string;
}

export interface Race {
  id: string;
  round: number;
  name: string;
  country: string;
  circuit: string;
  date: string;
  sessions: Session[];
}

export interface Season {
  year: number;
  races: Race[];
}

export const drivers: Driver[] = [
  { id: "VER", number: 1, name: "M. Verstappen", team: "Red Bull Racing", color: "#0600EF" },
  { id: "PER", number: 11, name: "S. Perez", team: "Red Bull Racing", color: "#0600EF" },
  { id: "HAM", number: 44, name: "L. Hamilton", team: "Mercedes", color: "#00D2BE" },
  { id: "RUS", number: 63, name: "G. Russell", team: "Mercedes", color: "#00D2BE" },
  { id: "LEC", number: 16, name: "C. Leclerc", team: "Ferrari", color: "#DC0000" },
  { id: "SAI", number: 55, name: "C. Sainz", team: "Ferrari", color: "#DC0000" },
  { id: "NOR", number: 4, name: "L. Norris", team: "McLaren", color: "#FF8700" },
  { id: "PIA", number: 81, name: "O. Piastri", team: "McLaren", color: "#FF8700" },
  { id: "ALO", number: 14, name: "F. Alonso", team: "Aston Martin", color: "#006F62" },
  { id: "STR", number: 18, name: "L. Stroll", team: "Aston Martin", color: "#006F62" },
];

export const seasons: Season[] = [
  {
    year: 2024,
    races: [
      {
        id: "bahrain-2024",
        round: 1,
        name: "Bahrain Grand Prix",
        country: "Bahrain",
        circuit: "Bahrain International Circuit",
        date: "2024-03-02",
        sessions: [
          { id: "fp1", name: "Practice 1", date: "2024-03-01", time: "13:30" },
          { id: "fp2", name: "Practice 2", date: "2024-03-01", time: "17:00" },
          { id: "fp3", name: "Practice 3", date: "2024-03-02", time: "14:30" },
          { id: "quali", name: "Qualifying", date: "2024-03-02", time: "18:00" },
          { id: "race", name: "Race", date: "2024-03-03", time: "18:00" },
        ],
      },
      {
        id: "saudi-arabia-2024",
        round: 2,
        name: "Saudi Arabian Grand Prix",
        country: "Saudi Arabia",
        circuit: "Jeddah Corniche Circuit",
        date: "2024-03-09",
        sessions: [
          { id: "fp1", name: "Practice 1", date: "2024-03-08", time: "15:30" },
          { id: "fp2", name: "Practice 2", date: "2024-03-08", time: "19:00" },
          { id: "fp3", name: "Practice 3", date: "2024-03-09", time: "15:30" },
          { id: "quali", name: "Qualifying", date: "2024-03-09", time: "19:00" },
          { id: "race", name: "Race", date: "2024-03-10", time: "20:00" },
        ],
      },
      {
        id: "australia-2024",
        round: 3,
        name: "Australian Grand Prix",
        country: "Australia",
        circuit: "Albert Park Circuit",
        date: "2024-03-24",
        sessions: [
          { id: "fp1", name: "Practice 1", date: "2024-03-22", time: "11:30" },
          { id: "fp2", name: "Practice 2", date: "2024-03-22", time: "15:00" },
          { id: "fp3", name: "Practice 3", date: "2024-03-23", time: "11:30" },
          { id: "quali", name: "Qualifying", date: "2024-03-23", time: "15:00" },
          { id: "race", name: "Race", date: "2024-03-24", time: "15:00" },
        ],
      },
      {
        id: "japan-2024",
        round: 4,
        name: "Japanese Grand Prix",
        country: "Japan",
        circuit: "Suzuka Circuit",
        date: "2024-04-07",
        sessions: [
          { id: "fp1", name: "Practice 1", date: "2024-04-05", time: "10:30" },
          { id: "fp2", name: "Practice 2", date: "2024-04-05", time: "14:00" },
          { id: "fp3", name: "Practice 3", date: "2024-04-06", time: "10:30" },
          { id: "quali", name: "Qualifying", date: "2024-04-06", time: "14:00" },
          { id: "race", name: "Race", date: "2024-04-07", time: "14:00" },
        ],
      },
      {
        id: "monaco-2024",
        round: 5,
        name: "Monaco Grand Prix",
        country: "Monaco",
        circuit: "Circuit de Monaco",
        date: "2024-05-26",
        sessions: [
          { id: "fp1", name: "Practice 1", date: "2024-05-24", time: "13:30" },
          { id: "fp2", name: "Practice 2", date: "2024-05-24", time: "17:00" },
          { id: "fp3", name: "Practice 3", date: "2024-05-25", time: "12:30" },
          { id: "quali", name: "Qualifying", date: "2024-05-25", time: "16:00" },
          { id: "race", name: "Race", date: "2024-05-26", time: "15:00" },
        ],
      },
    ],
  },
  {
    year: 2023,
    races: [
      {
        id: "bahrain-2023",
        round: 1,
        name: "Bahrain Grand Prix",
        country: "Bahrain",
        circuit: "Bahrain International Circuit",
        date: "2023-03-05",
        sessions: [
          { id: "fp1", name: "Practice 1", date: "2023-03-03", time: "13:30" },
          { id: "fp2", name: "Practice 2", date: "2023-03-03", time: "17:00" },
          { id: "fp3", name: "Practice 3", date: "2023-03-04", time: "14:30" },
          { id: "quali", name: "Qualifying", date: "2023-03-04", time: "18:00" },
          { id: "race", name: "Race", date: "2023-03-05", time: "18:00" },
        ],
      },
      {
        id: "saudi-arabia-2023",
        round: 2,
        name: "Saudi Arabian Grand Prix",
        country: "Saudi Arabia",
        circuit: "Jeddah Corniche Circuit",
        date: "2023-03-19",
        sessions: [
          { id: "fp1", name: "Practice 1", date: "2023-03-17", time: "15:30" },
          { id: "fp2", name: "Practice 2", date: "2023-03-17", time: "19:00" },
          { id: "fp3", name: "Practice 3", date: "2023-03-18", time: "15:30" },
          { id: "quali", name: "Qualifying", date: "2023-03-18", time: "19:00" },
          { id: "race", name: "Race", date: "2023-03-19", time: "20:00" },
        ],
      },
    ],
  },
];

// Generate realistic lap-by-lap race data
export function generateRaceData(numLaps: number = 57): LapData[] {
  const lapData: LapData[] = [];
  
  // Initial positions (qualifying order)
  const startPositions = [
    "VER", "LEC", "HAM", "SAI", "RUS", "NOR", "PER", "PIA", "ALO", "STR"
  ];
  
  let currentPositions = [...startPositions];
  let cumulativeGaps: { [key: string]: number } = {};
  
  // Initialize gaps
  startPositions.forEach(driverId => {
    cumulativeGaps[driverId] = 0;
  });
  
  for (let lap = 1; lap <= numLaps; lap++) {
    // Simulate some position changes and timing variations
    if (lap === 15) {
      // Pit stop window 1
      const temp = currentPositions[1];
      currentPositions[1] = currentPositions[3];
      currentPositions[3] = temp;
    }
    
    if (lap === 32) {
      // Pit stop window 2 - leader drops
      const leader = currentPositions[0];
      currentPositions.splice(0, 1);
      currentPositions.splice(3, 0, leader);
    }
    
    if (lap === 35) {
      // Leader recovers position
      const previousLeader = currentPositions[3];
      currentPositions.splice(3, 1);
      currentPositions.unshift(previousLeader);
    }
    
    if (lap === 45) {
      // Late race battle
      const temp = currentPositions[2];
      currentPositions[2] = currentPositions[4];
      currentPositions[4] = temp;
    }
    
    // Update cumulative gaps (simulate realistic lap times)
    currentPositions.forEach((driverId, index) => {
      const baseGapIncrease = index * 0.08 + Math.random() * 0.15;
      cumulativeGaps[driverId] += baseGapIncrease;
      
      // Adjust for pit stops
      if ((lap === 15 || lap === 32) && index > 0 && index < 4) {
        cumulativeGaps[driverId] += 22; // Pit stop time loss
      }
    });
    
    // Normalize gaps so leader is always 0
    const leaderGap = cumulativeGaps[currentPositions[0]];
    currentPositions.forEach((driverId) => {
      cumulativeGaps[driverId] -= leaderGap;
    });
    
    // Create lap data entries
    currentPositions.forEach((driverId, index) => {
      const position = index + 1;
      const gapToLeader = cumulativeGaps[driverId];
      const intervalToNext = index > 0 
        ? cumulativeGaps[driverId] - cumulativeGaps[currentPositions[index - 1]]
        : 0;
      
      lapData.push({
        lap,
        driverId,
        position,
        gapToLeader,
        intervalToNext,
      });
    });
  }
  
  return lapData;
}

// Track map SVG paths for different circuits
export const trackMaps: { [key: string]: { path: string; width: number; height: number } } = {
  "Bahrain International Circuit": {
    path: "M 50 200 L 100 180 L 150 150 L 200 140 L 250 140 L 300 150 L 350 170 L 380 200 L 400 230 L 400 270 L 380 300 L 340 320 L 300 330 L 250 330 L 200 320 L 150 300 L 120 270 L 100 240 L 80 220 L 50 200 Z",
    width: 450,
    height: 380,
  },
  "Jeddah Corniche Circuit": {
    path: "M 80 50 L 150 80 L 220 120 L 280 170 L 320 220 L 340 270 L 330 320 L 290 350 L 230 360 L 170 350 L 120 320 L 80 280 L 60 230 L 50 180 L 50 130 L 60 80 L 80 50 Z",
    width: 390,
    height: 410,
  },
  "Albert Park Circuit": {
    path: "M 150 80 L 220 70 L 280 80 L 330 110 L 360 150 L 370 200 L 360 250 L 330 290 L 280 320 L 220 330 L 160 320 L 110 290 L 80 250 L 70 200 L 80 150 L 110 110 L 150 80 Z",
    width: 440,
    height: 400,
  },
  "Suzuka Circuit": {
    path: "M 100 100 L 180 80 L 250 90 L 300 120 L 320 160 L 310 200 L 270 230 L 210 240 L 160 230 L 120 210 L 100 180 L 110 150 L 140 130 L 180 130 L 220 145 L 240 170 L 230 195 L 200 210 L 160 210 L 130 195 L 120 170 L 100 140 L 100 100 Z",
    width: 380,
    height: 300,
  },
  "Circuit de Monaco": {
    path: "M 100 150 L 130 130 L 170 120 L 210 130 L 240 150 L 260 180 L 270 220 L 260 260 L 230 290 L 190 300 L 150 290 L 120 270 L 100 240 L 90 200 L 100 150 Z",
    width: 360,
    height: 380,
  },
};

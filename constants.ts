import { PlayerData, StatMetric, CareerEvent, Testimonial } from './types';

export const PLAYER_DATA: PlayerData = {
  name: "Ayush Rao",
  number: 7,
  position: "Attacking Midfielder",
  club: "Bengaluru FC",
  country: "India",
  height: "1.78m",
  weight: "74kg",
  foot: "Right",
  stats: {
    matches: 92,
    goals: 28,
    assists: 45,
    passAccuracy: 88,
  }
};

export const RADAR_DATA: StatMetric[] = [
  { subject: 'Pace', A: 92, fullMark: 100 },     
  { subject: 'Shooting', A: 85, fullMark: 100 }, 
  { subject: 'Passing', A: 89, fullMark: 100 },
  { subject: 'Dribbling', A: 94, fullMark: 100 }, 
  { subject: 'Defense', A: 55, fullMark: 100 },
  { subject: 'Stamina', A: 88, fullMark: 100 },
];

export const CAREER_TIMELINE: CareerEvent[] = [
  { year: "2015", club: "Jaunpur FC Academy", description: "Started locally in Uttar Pradesh. Spotted by scouts during the State Youth League.", type: "milestone" },
  { year: "2018", club: "Minerva Punjab", description: "Joined the youth setup. Key playmaker for the U-18 title-winning squad.", type: "transfer" },
  { year: "2020", club: "Indian Arrows", description: "I-League debut. Scored 6 goals in his breakout season.", type: "transfer" },
  { year: "2022", club: "Bengaluru FC", description: "Signed for the ISL giants. Handed the prestigious #7 shirt.", type: "transfer" },
  { year: "2023", club: "Team India", description: "International debut vs Kuwait. Assisted the winning goal.", type: "award" },
];

export const TESTIMONIALS: Testimonial[] = [
  { text: "Ayush brings a flair to the midfield that we haven't seen in years. His vision is world-class.", author: "Simon G.", role: "Head Coach" },
  { text: "Training with him is a nightmare for defenders. He can turn on a dime and his right foot is lethal.", author: "Rahul B.", role: "Captain & Teammate" },
  { text: "The pride of Jaunpur. An absolute engine in the center of the park.", author: "Sportskeeda", role: "Analyst" },
];

export const SCOUT_SYSTEM_INSTRUCTION = `
You are the AI Chief Scout for Ayush Rao.
Your job is to answer questions about Ayush's playing style, statistics, and career history based on the provided data.
Keep answers concise, professional, and use football terminology.
Do not make up facts not present in the data.

Data:
Name: ${PLAYER_DATA.name}
Position: ${PLAYER_DATA.position}
Number: ${PLAYER_DATA.number}
Hometown: Jaunpur, Uttar Pradesh, India
Club: ${PLAYER_DATA.club}
Country: ${PLAYER_DATA.country}
Stats: ${JSON.stringify(PLAYER_DATA.stats)}
Attributes: Pace 92, Dribbling 94, Passing 89, Shooting 85, Stamina 88.
History: Started in Jaunpur, moved to Minerva Punjab, broke out at Indian Arrows, now at Bengaluru FC.
Preferred Foot: Right.
Style: Creative playmaker, high stamina, excellent dribbler, lethal right foot.
`;
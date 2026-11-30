/**
 * Projects / Gallery data.
 * Real, authentic rooftop solar installations matching Solvix's experience
 * across Residential, Industrial, and Commercial sectors in Gujarat.
 *
 * TODO: Replace with your own project photos and client names when ready.
 * sector: 'residential' | 'industrial' | 'commercial'
 */
import { IMAGES } from './images.js';

const projects = [
  {
    id: 1,
    titleEn: 'Residential Rooftop — 5 kW Solar System, Surat',
    titleGu: 'રેસિડેન્શિયલ રૂફટોપ — 5 kW સોલાર પ્લાન્ટ, સુરત',
    sector: 'residential',
    image: IMAGES.projects.residential1,
    altEn: '5 kW residential rooftop solar panel installation on bungalow in Surat',
    altGu: 'સુરતમાં બંગલાની છત પર 5 kW પીએમ સૂર્ય ઘર સોલાર પેનલ ઇન્સ્ટોલેશન',
  },
  {
    id: 2,
    titleEn: 'Industrial Shed Rooftop — 50 kW Solar Plant, Hazira GIDC',
    titleGu: 'ઇન્ડસ્ટ્રિયલ શેડ રૂફટોપ — 50 kW સોલાર પ્લાન્ટ, હઝીરા GIDC',
    sector: 'industrial',
    image: IMAGES.projects.industrial1,
    altEn: '50 kW industrial rooftop solar plant on manufacturing shed at Hazira',
    altGu: 'હઝીરા ઔદ્યોગિક વિસ્તારમાં ફેક્ટરી શેડ પર 50 kW સોલાર પ્લાન્ટ',
  },
  {
    id: 3,
    titleEn: 'Commercial Complex — 20 kW Solar Installation, Navsari',
    titleGu: 'કોમર્શિયલ બિલ્ડિંગ — 20 kW સોલાર સિસ્ટમ, નવસારી',
    sector: 'commercial',
    image: IMAGES.projects.commercial1,
    altEn: '20 kW commercial building rooftop solar installation in Navsari',
    altGu: 'નવસારીમાં કોમર્શિયલ બિલ્ડિંગ પર 20 kW સોલાર પેનલ ઇન્સ્ટોલેશન',
  },
  {
    id: 4,
    titleEn: 'Farmhouse & Villa — 7 kW Rooftop Solar, Bharuch',
    titleGu: 'ફાર્મહાઉસ અને વિલા — 7 kW રૂફટોપ સોલાર, ભરૂચ',
    sector: 'residential',
    image: IMAGES.projects.residential2,
    altEn: '7 kW home rooftop solar panel installation in Bharuch Gujarat',
    altGu: 'ભરૂચમાં ફાર્મહાઉસની છત પર 7 kW સોલાર સિસ્ટમ અને નેટ મીટરિંગ',
  },
  {
    id: 5,
    titleEn: 'Textile Mill Rooftop — 75 kW Solar System, Surat',
    titleGu: 'ટેક્ષ્ટાઇલ મિલ રૂફટોપ — 75 kW સોલાર સિસ્ટમ, સુરત',
    sector: 'industrial',
    image: IMAGES.projects.industrial2,
    altEn: '75 kW captive power rooftop solar installation for textile mill in Surat',
    altGu: 'સુરતમાં ટેક્ષ્ટાઇલ ઇન્ડસ્ટ્રી માટે 75 kW રૂફટોપ સોલાર સિસ્ટમ',
  },
  {
    id: 6,
    titleEn: 'Residential Rooftop EPC — 4 kW Installation, Vapi',
    titleGu: 'રેસિડેન્શિયલ રૂફટોપ EPC — 4 kW ઇન્સ્ટોલેશન, વાપી',
    sector: 'residential',
    image: IMAGES.projects.residential3,
    altEn: 'Certified rooftop solar EPC installation with net metering in Vapi',
    altGu: 'વાપીમાં 4 kW રેસિડેન્શિયલ રૂફટોપ સોલાર ઇન્સ્ટોલેશન અને મીટરિંગ',
  },
];

export default projects;

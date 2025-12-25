import { Service } from './types';

export const SALON_INFO = {
  name: "Coiffeur Clamart",
  phone: "0784675577",
  locationUrl: "https://maps.app.goo.gl/yF9bw9LqfqbzP8m29",
  address: "76 Av. Jean Jaurès, 92140 Clamart", // Note: Vous voudrez peut-être aussi changer l'adresse si c'est à Clamart, France.
  workingHours: "Tous les jours de 09h30 à 20h00"
};

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Coupe',
    description: 'Coupe homme classique ou dégradé.',
    price: '15€',
    icon: 'scissors',
    duration: '30 min'
  },
  {
    id: '2',
    title: 'Coupe + Traçage Barbe',
    description: 'Coupe de cheveux et contours de barbe précis.',
    price: '17€',
    icon: 'straightRazor',
    duration: '40 min'
  },
  {
    id: '3',
    title: 'Coupe + Barbe Complète',
    description: 'La totale : coupe, traçage et taille de barbe.',
    price: '20€',
    icon: 'beardMan',
    duration: '50 min'
  },
  {
    id: '4',
    title: 'Coupe Enfant',
    description: 'Pour les moins de 10 ans.',
    price: '10€',
    icon: 'comb',
    duration: '20 min'
  },
  {
    id: '5',
    title: 'Forfait Relaxe',
    description: 'Soin du visage complet pour une détente absolue.',
    price: '35€',
    icon: 'shavingBrush',
    duration: '45 min'
  },
  {
    id: '6',
    title: 'Coloration',
    description: 'Coloration cheveux ou barbe.',
    price: 'Dès 25€',
    icon: 'dyeBrush',
    duration: '45 min'
  },
  {
    id: '7',
    title: 'Lissage Brésilien',
    description: 'Soin lissant longue durée.',
    price: 'Dès 50€',
    icon: 'dryer',
    duration: '90 min'
  }
];

export const MOCK_TIMES = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', 
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', 
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', 
  '18:00', '18:30', '19:00', '19:30', '20:00'
];
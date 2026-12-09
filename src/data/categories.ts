import { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'din',
    name: 'Din',
    description: 'Temel dini bilgiler',
    icon: '🕌',
    questions: [
      {
        id: 'din1',
        text: "İslam'ın kutsal kitabı hangisidir?",
        options: [
          { id: 'a', text: 'Kur’an-ı Kerim', isCorrect: true },
          { id: 'b', text: 'Tevrat', isCorrect: false },
          { id: 'c', text: 'Zebur', isCorrect: false },
          { id: 'd', text: 'İncil', isCorrect: false },
        ],
      },
      {
        id: 'din2',
        text: 'Günde kaç vakit namaz farzdır?',
        options: [
          { id: 'a', text: '3', isCorrect: false },
          { id: 'b', text: '4', isCorrect: false },
          { id: 'c', text: '5', isCorrect: true },
          { id: 'd', text: '6', isCorrect: false },
        ],
      },
    ],
  },
  {
    id: 'siyer',
    name: 'Siyer',
    description: 'Hz. Peygamber’in hayatı',
    icon: '🌙',
    questions: [
      {
        id: 'siy1',
        text: 'İslam peygamberi kimdir?',
        options: [
          { id: 'a', text: 'Hz. İsa', isCorrect: false },
          { id: 'b', text: 'Hz. Musa', isCorrect: false },
          { id: 'c', text: 'Hz. Muhammed (s.a.v.)', isCorrect: true },
          { id: 'd', text: 'Hz. İbrahim', isCorrect: false },
        ],
      },
      {
        id: 'siy2',
        text: "Hz. Muhammed (s.a.v.) hangi şehirde doğmuştur?",
        options: [
          { id: 'a', text: 'Medine', isCorrect: false },
          { id: 'b', text: 'Mekke', isCorrect: true },
          { id: 'c', text: 'Taif', isCorrect: false },
          { id: 'd', text: 'Kudüs', isCorrect: false },
        ],
      },
    ],
  },
  {
    id: 'hac',
    name: 'Hac',
    description: 'Hac ibadeti ve temel bilgiler',
    icon: '🕋',
    questions: [
      {
        id: 'hac1',
        text: 'Hac ibadeti hangi şehirde yapılır?',
        options: [
          { id: 'a', text: 'İstanbul', isCorrect: false },
          { id: 'b', text: 'Medine', isCorrect: false },
          { id: 'c', text: 'Mekke', isCorrect: true },
          { id: 'd', text: 'Kahire', isCorrect: false },
        ],
      },
      {
        id: 'hac2',
        text: 'Kâbe’nin etrafında yapılan ibadete ne ad verilir?',
        options: [
          { id: 'a', text: 'Sa’y', isCorrect: false },
          { id: 'b', text: 'Tavaf', isCorrect: true },
          { id: 'c', text: 'Vakfe', isCorrect: false },
          { id: 'd', text: 'İhram', isCorrect: false },
        ],
      },
    ],
  },
  {
    id: 'saglik',
    name: 'Sağlık',
    description: 'Temel sağlık bilgileri',
    icon: '🩺',
    questions: [
      {
        id: 'sag1',
        text: 'Ellerin doğru hijyeni için en az kaç saniye yıkanması önerilir?',
        options: [
          { id: 'a', text: '5 saniye', isCorrect: false },
          { id: 'b', text: '10 saniye', isCorrect: false },
          { id: 'c', text: '20 saniye', isCorrect: true },
          { id: 'd', text: '60 saniye', isCorrect: false },
        ],
      },
      {
        id: 'sag2',
        text: 'Dengeli bir yaşam için aşağıdakilerden hangisi önemlidir?',
        options: [
          { id: 'a', text: 'Düzenli uyku', isCorrect: true },
          { id: 'b', text: 'Yetersiz su tüketimi', isCorrect: false },
          { id: 'c', text: 'Hareketsiz yaşam', isCorrect: false },
          { id: 'd', text: 'Öğün atlamak', isCorrect: false },
        ],
      },
    ],
  },
];

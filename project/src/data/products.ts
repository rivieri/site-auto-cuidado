import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Gel Limpador Facial Purificante',
    description: 'Gel de limpeza facial que remove impurezas e oleosidade excessiva, deixando a pele limpa e refrescada.',
    price: 45.90,
    image: 'https://images.pexels.com/photos/7319070/pexels-photo-7319070.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'limpeza',
    brand: 'SkinCare Pro',
    stock: 25,
    rating: 4.5,
    reviews: 128
  },
  {
    id: '2',
    name: 'Hidratante Facial Anti-Idade',
    description: 'Creme hidratante com ácido hialurônico e vitamina C para combater os sinais de envelhecimento.',
    price: 89.90,
    image: 'https://images.pexels.com/photos/7319327/pexels-photo-7319327.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'hidratacao',
    brand: 'Age Defense',
    stock: 18,
    rating: 4.8,
    reviews: 95
  },
  {
    id: '3',
    name: 'Protetor Solar Facial FPS 60',
    description: 'Proteção solar de alta performance com textura leve e absorção rápida. Ideal para uso diário.',
    price: 67.90,
    image: 'https://images.pexels.com/photos/7319326/pexels-photo-7319326.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'protecao',
    brand: 'Sun Shield',
    stock: 32,
    rating: 4.7,
    reviews: 156
  },
  {
    id: '4',
    name: 'Sérum Vitamina C 20%',
    description: 'Sérum concentrado com vitamina C pura para clareamento e uniformização da pele.',
    price: 125.90,
    image: 'https://images.pexels.com/photos/7319334/pexels-photo-7319334.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'tratamento',
    brand: 'Vitamin Glow',
    stock: 15,
    rating: 4.9,
    reviews: 203
  },
  {
    id: '5',
    name: 'Máscara Facial de Argila Purificante',
    description: 'Máscara de argila verde que limpa profundamente os poros e controla a oleosidade.',
    price: 32.90,
    image: 'https://images.pexels.com/photos/7319071/pexels-photo-7319071.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'mascara',
    brand: 'Pure Clay',
    stock: 40,
    rating: 4.3,
    reviews: 87
  },
  {
    id: '6',
    name: 'Esfoliante Facial Suave',
    description: 'Esfoliante com micropartículas que remove células mortas sem agredir a pele.',
    price: 38.90,
    image: 'https://images.pexels.com/photos/7319328/pexels-photo-7319328.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'esfoliacao',
    brand: 'Gentle Scrub',
    stock: 28,
    rating: 4.4,
    reviews: 72
  },
  {
    id: '7',
    name: 'Creme para Área dos Olhos',
    description: 'Tratamento específico para reduzir olheiras, bolsas e linhas de expressão ao redor dos olhos.',
    price: 78.90,
    image: 'https://images.pexels.com/photos/7319072/pexels-photo-7319072.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'tratamento',
    brand: 'Eye Care',
    stock: 22,
    rating: 4.6,
    reviews: 114
  },
  {
    id: '8',
    name: 'Tônico Facial Equilibrante',
    description: 'Tônico que equilibra o pH da pele e prepara para receber outros tratamentos.',
    price: 42.90,
    image: 'https://images.pexels.com/photos/7319329/pexels-photo-7319329.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'limpeza',
    brand: 'Balance Skin',
    stock: 35,
    rating: 4.2,
    reviews: 68
  },
  {
    id: '9',
    name: 'Hidratante Corporal Nutritivo',
    description: 'Loção corporal com manteiga de karité e óleos naturais para hidratação profunda.',
    price: 54.90,
    image: 'https://images.pexels.com/photos/7319073/pexels-photo-7319073.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'hidratacao',
    brand: 'Body Care',
    stock: 30,
    rating: 4.5,
    reviews: 92
  },
  {
    id: '10',
    name: 'Sérum de Ácido Hialurônico',
    description: 'Sérum ultra hidratante com diferentes pesos moleculares de ácido hialurônico.',
    price: 98.90,
    image: 'https://images.pexels.com/photos/7319330/pexels-photo-7319330.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'tratamento',
    brand: 'Hydra Boost',
    stock: 20,
    rating: 4.7,
    reviews: 137
  },
  {
    id: '11',
    name: 'Óleo Facial Reparador Noturno',
    description: 'Blend de óleos vegetais para regeneração e nutrição durante o sono.',
    price: 87.90,
    image: 'https://images.pexels.com/photos/7319331/pexels-photo-7319331.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'tratamento',
    brand: 'Night Repair',
    stock: 16,
    rating: 4.8,
    reviews: 105
  },
  {
    id: '12',
    name: 'Água Micelar Demaquilante',
    description: 'Água micelar que remove maquiagem e impurezas sem necessidade de enxágue.',
    price: 39.90,
    image: 'https://images.pexels.com/photos/7319332/pexels-photo-7319332.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'limpeza',
    brand: 'Micellar Clean',
    stock: 45,
    rating: 4.4,
    reviews: 163
  }
];

export const categories = [
  { id: 'all', name: 'Todos os Produtos' },
  { id: 'limpeza', name: 'Limpeza' },
  { id: 'hidratacao', name: 'Hidratação' },
  { id: 'protecao', name: 'Proteção Solar' },
  { id: 'tratamento', name: 'Tratamentos' },
  { id: 'mascara', name: 'Máscaras' },
  { id: 'esfoliacao', name: 'Esfoliação' }
];
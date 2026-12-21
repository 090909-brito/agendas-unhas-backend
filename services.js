// Fonte única dos serviços, preços e durações (em minutos).
// Editar aqui reflete automaticamente no site, já que o frontend busca essa lista da API.

const CATEGORIES = [
  { id: "maos", label: "Mãos" },
  { id: "pes", label: "Pés" },
  { id: "combo", label: "Combo" },
  { id: "banho", label: "Banho de gel" },
  { id: "alongamento", label: "Alongamento" },
  { id: "manutencao", label: "Retirada / Manutenção" },
  { id: "sobrancelha", label: "Sobrancelha / Buço" },
  { id: "cilios", label: "Cílios" },
  { id: "cabelo", label: "Cabelo" },
];

const SERVICES = [
  { id: "s1", cat: "maos", name: "Mão simples", duration: 60, price: 35 },
  { id: "s2", cat: "maos", name: "Mão decorada", duration: 60, price: 40 },
  { id: "s3", cat: "maos", name: "Esmaltação em gel (mãos)", duration: 90, price: 65 },
  { id: "s4", cat: "maos", name: "Esmaltação decorada (mãos)", duration: 90, price: 70 },

  { id: "s5", cat: "pes", name: "Pedicure simples", duration: 60, price: 40 },
  { id: "s6", cat: "pes", name: "Pé com francesinha", duration: 60, price: 43 },
  { id: "s7", cat: "pes", name: "Esmaltação em gel (pés)", duration: 90, price: 70 },
  { id: "s8", cat: "pes", name: "Esmaltação em gel pés c/ francesinha", duration: 90, price: 73 },

  { id: "s9", cat: "combo", name: "Pés e mãos", duration: 120, price: 75 },

  { id: "s10", cat: "banho", name: "Banho de gel c/ esmalte em gel", duration: 120, price: 150 },
  { id: "s11", cat: "banho", name: "Banho de gel simples", duration: 120, price: 110 },

  { id: "s12", cat: "alongamento", name: "Alongamento de unhas (inclui esmalte simples)", duration: 180, price: 190 },
  { id: "s13", cat: "alongamento", name: "Alongamento c/ decoração ou esmalte em gel", duration: 180, price: 250 },
  { id: "s14", cat: "alongamento", name: "Reposição de unhas", duration: 30, price: 20 },

  { id: "s15", cat: "manutencao", name: "Retirada de esmaltação + mão simples", duration: 90, price: 60 },
  { id: "s16", cat: "manutencao", name: "Reparo de unhas", duration: 30, price: 10 },
  { id: "s17", cat: "manutencao", name: "Manutenção de alongamento", duration: 120, price: 110 },
  { id: "s18", cat: "manutencao", name: "Manutenção de alongamento c/ esmaltação em gel", duration: 120, price: 150 },
  { id: "s19", cat: "manutencao", name: "Retirada de esmaltação", duration: 30, price: 15 },

  { id: "s20", cat: "sobrancelha", name: "Sobrancelha limpeza", duration: 30, price: 30, professionals: ["carol"] },
  { id: "s21", cat: "sobrancelha", name: "Buço", duration: 15, price: 15, professionals: ["carol"] },
  { id: "s22", cat: "sobrancelha", name: "Buço + sobrancelha", duration: 30, price: 40, professionals: ["carol"] },

  { id: "s23", cat: "cilios", name: "Lash lifting", duration: 90, price: 90, professionals: ["carol"] },
  { id: "s24", cat: "cilios", name: "Colocação de cílios", duration: 120, price: 130, professionals: ["carol"] },
  { id: "s25", cat: "cilios", name: "Manutenção de cílios", duration: 90, price: 90, professionals: ["carol"] },
  { id: "s26", cat: "cilios", name: "Retirada de cílios", duration: 30, price: 50, professionals: ["carol"] },

  { id: "s27", cat: "cabelo", name: "Escova", duration: 60, price: 65, priceFrom: true, professionals: ["giovana"]}, 
  { id: "s28", cat: "cabelo", name: "Corte", duration: 60, price: 90, professionals: ["giovana"] },
  { id: "s29", cat: "cabelo", name: "Hidratação com Escova", duration: 60, price: 90, priceFrom: true, professionals: ["giovana"] },
  { id: "s30", cat: "cabelo", name: "Tinta na raiz (tinta do salão)", duration: 90, price: 140, professionals: ["giovana"] },
  { id: "s31", cat: "cabelo", name: "Tinta no cabelo todo (tinta do salão)", duration: 120, price: 160, priceFrom: true, professionals: ["giovana"] },
  { id: "s32", cat: "cabelo", name: "Aplicação de tinta (tinta da cliente)", duration: 90, price: 90, professionals: ["giovana"] },
  { id: "s33", cat: "cabelo", name: "Mechas", duration: 180, price: 300, priceFrom: true, professionals: ["giovana"] },
  { id: "s34", cat: "cabelo", name: "Alisamento", duration: 120, price: 200, priceFrom: true, professionals: ["giovana"] },
];

const PROFESSIONALS = [
  { id: "carol", name: "Carol", initials: "CA", whatsapp: "5551994728357" },
  { id: "suelen", name: "Suelen", initials: "SU", whatsapp: "5551985238712" },
  { id: "giovana", name: "Giovana", initials: "GI", whatsapp: "5551995502433" },
];

module.exports = { CATEGORIES, SERVICES, PROFESSIONALS };

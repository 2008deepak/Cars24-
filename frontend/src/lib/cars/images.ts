type CarImageDetails = {
  brand?: string;
  model?: string;
  imageUrl?: string;
};

const MODEL_IMAGES: Record<string, string> = {
  "maruti suzuki|baleno": "https://precarmart.com/backend/public/storage/vehicles/gallery/1768281726_6965d67eb5aee.jpeg",
  "maruti suzuki|swift": "https://imgd.aeplcdn.com/640X480/vimages/202602/4412452_170734_4_1772104667757.jpg?fit=true&qp=80",
  "hyundai|i20": "https://images10.gaadi.com/usedcar_image/BP2A.250605.031.A3/original/04aba0b2-6f7f-4312-86fc-01caca3b1746.jpg",
  "tata|altroz": "https://imgd.aeplcdn.com/640X480/vimages/202606/0_140657_1_1781503322189.jpg?fit=true&qp=80",
  "volkswagen|polo": "https://imgd.aeplcdn.com/640X480/vimages/202510/4171171_100632_2_1759317052258.jpg?fit=true&qp=80",
  "honda|city": "https://images10.gaadi.com/usedcar_image/4710070/original/28f246f6f5fe2b33f271939f7c58cdaf.jpeg?imwidth=640",
  "hyundai|verna": "https://images.carandbike.com/cms/articles/2024/3/3212027/Hyundai_Verna_Long_term_23_9acd77c4cc.jpg",
  "skoda|slavia": "https://marketplace-cdn.cars24.com/production/11524504732/exterior/2025-10-05/car_replace_bg_f500bad6-d715-46c5-a184-8ec62ff75017.png?format=auto&h=403&w=700",
  "tata|tigor ev": "https://images10.gaadi.com/usedcar_image/5185493/original/processed_3dad66d7-8531-449a-90ec-273dff12a5ff.jpg?imwidth=420",
  "hyundai|creta": "https://images10.gaadi.com/usedcar_image/AP3A.240617.008/original/e5191438-71be-4e61-97f5-e6cc559504f6.jpg?imwidth=420",
  "tata|nexon ev": "https://images10.gaadi.com/usedcar_image/5119965/original/processed_a5881e8f-90fa-4024-87b3-4e59baa64a46.jpg",
  "mahindra|thar": "https://imgd.aeplcdn.com/640X480/vimages/202512/4295538_12264_1_1765892084940.jpg?fit=true&qp=80",
  "kia|seltos": "https://imgd.aeplcdn.com/640X480/vimages/202604/4516658_59500_1_1776927584775.jpg?fit=true&qp=80",
  "volkswagen|taigun": "https://precarmart.com/backend/public/storage/vehicles/gallery/687639b994a70_04281.jpeg",
  "mahindra|xuv700": "https://imgd.aeplcdn.com/640X480/blur/image/used/gwx5bzjz1vmw.jpg?fit=true&qp=80",
  "toyota|fortuner": "https://imgd.aeplcdn.com/640X480/vimages/202603/4433816_11610_1_1773215164265.jpg?fit=true&qp=80",
  "kia|carens": "https://imgd.aeplcdn.com/640X480/vimages/202601/4320460_71832_1767508667100.jpeg?fit=true&qp=80",
  "mg|hector": "https://imgd-ct.aeplcdn.com/640X480/blur/image/used/izs9yg9vgu1t.jpeg?q=80",
  "tata|punch": "https://images10.gaadi.com/usedcar_image/5150684/original/processed_d598e6a2-4506-4e91-984e-d87ca09f9217.jpg",
  "renault|kiger": "https://marketplace-cdn.cars24.com/production/10039705723/exterior/2025-10-07/car_replace_bg_f2c5cb65-672f-4a39-9824-27bd06848aa7.png?format=auto&h=403&w=700",
  "nissan|magnite": "https://marketplace-cdn.cars24.com/production/10394269775/exterior/2026-01-04/car_replace_bg_23679bef-4c6b-4c33-ba20-329354cecb5a.png?format=auto&h=403&w=700",
  "toyota|innova crysta": "https://imgd-ct.aeplcdn.com/640X480/image/used/muoj0ugljasb.jpg?q=80",
  "maruti suzuki|ertiga": "https://imgd.aeplcdn.com/640X480/vimages/202603/4458728_123627_1_1774353079924.jpg?fit=true&qp=80",
  "hyundai|tucson": "https://www.team-bhp.com/sites/default/files/pictures2021/4_198.jpg",
  "mg|astor": "https://imgd.aeplcdn.com/640X480/vimages/202603/4435473_71832_1773297710526.jpeg?fit=true&qp=80",
  "mg|zs ev": "https://imgd.aeplcdn.com/640X480/image/used/0tjyypo40u0e.jpg?fit=true&qp=80",
  "tata|nexon": "https://imgd.aeplcdn.com/640X480/vimages/202603/4460995_12264_1_1774445798189.jpg?fit=true&qp=80",
};

export function getCarImage(car: CarImageDetails): string {
  const key = `${car.brand?.trim().toLowerCase()}|${car.model?.trim().toLowerCase()}`;
  return MODEL_IMAGES[key] || car.imageUrl || "";
}

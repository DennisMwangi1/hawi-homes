export interface Unit {
  id: string;
  title: string;
  type: 'Bedsitter' | '1 Bedroom';
  location: string;
  pricePerNight: number;
  shortDescription: string;
  description: string;
  images: string[];
  amenities: string[];
  beds: number;
  baths: number;
  guests: number;
  featured?: boolean;
}

export const units: Unit[] = [
  {
    id: 'cozy-bedsitter-kilimani',
    title: 'Cozy Bedsitter – Kilimani',
    type: 'Bedsitter',
    location: 'Kilimani, Nairobi',
    pricePerNight: 35,
    shortDescription: 'A warm, beautifully furnished bedsitter in the heart of Kilimani.',
    description:
      "Step into this thoughtfully designed bedsitter in Kilimani — one of Nairobi's most sought-after neighborhoods. Enjoy a fully furnished space with modern amenities, natural light, and a calm atmosphere. Perfect for solo travelers, couples, or remote workers looking for a comfortable home base.",
    images: [
      'https://images.unsplash.com/photo-1652882860938-f90aa298e644?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1658893136904-63914a6b372c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1772475385317-09f9ef320474?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Smart TV', 'Kitchenette', 'Hot Shower', '24/7 Security'],
    beds: 1,
    baths: 1,
    guests: 2,
    featured: true,
  },
  {
    id: 'modern-studio-westlands',
    title: 'Modern Studio – Westlands',
    type: 'Bedsitter',
    location: 'Westlands, Nairobi',
    pricePerNight: 42,
    shortDescription: 'A stylish studio with earthy tones and premium finishes.',
    description:
      "Experience Nairobi living at its finest in this contemporary studio in Westlands. Featuring earthy tones, premium furnishings, and all the comforts of home — this unit is ideal for the discerning traveler who values both style and convenience.",
    images: [
      'https://images.unsplash.com/photo-1635788798247-92a15f830a3b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1647996091952-6f0937a07840?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1652882860938-f90aa298e644?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Smart TV', 'Full Kitchen', 'Workspace Desk', 'Parking', '24/7 Security'],
    beds: 1,
    baths: 1,
    guests: 2,
    featured: true,
  },
  {
    id: 'charming-bedsitter-lavington',
    title: 'Charming Bedsitter – Lavington',
    type: 'Bedsitter',
    location: 'Lavington, Nairobi',
    pricePerNight: 38,
    shortDescription: 'Elegant and intimate, nestled in the serene Lavington neighborhood.',
    description:
      "This charming bedsitter in Lavington combines elegance with practicality. The warm beige tones and carefully selected furnishings create an inviting atmosphere that makes you feel right at home. Situated in one of Nairobi's quietest and greenest suburbs.",
    images: [
      'https://images.unsplash.com/photo-1647996091952-6f0937a07840?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1767800766429-7179fd80948f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1635788798247-92a15f830a3b?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Smart TV', 'Kitchenette', 'Hot Shower', 'Garden View'],
    beds: 1,
    baths: 1,
    guests: 2,
  },
  {
    id: 'elegant-1br-kileleshwa',
    title: 'Elegant 1 Bedroom – Kileleshwa',
    type: '1 Bedroom',
    location: 'Kileleshwa, Nairobi',
    pricePerNight: 65,
    shortDescription: 'A spacious, fully furnished 1-bedroom apartment in upscale Kileleshwa.',
    description:
      "Wake up to natural light and calm in this elegant 1-bedroom apartment in Kileleshwa. Featuring a separate bedroom, a spacious living area, a full kitchen, and tasteful décor, this unit offers the perfect blend of luxury and homeliness for a truly memorable stay.",
    images: [
      'https://images.unsplash.com/photo-1611234688667-76b6d8fadd75?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1767800766429-7179fd80948f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1772475385317-09f9ef320474?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Smart TV', 'Full Kitchen', 'Washer/Dryer', 'Parking', 'Gym Access', '24/7 Security'],
    beds: 1,
    baths: 1,
    guests: 3,
    featured: true,
  },
  {
    id: 'spacious-1br-karen',
    title: 'Spacious 1BR – Karen',
    type: '1 Bedroom',
    location: 'Karen, Nairobi',
    pricePerNight: 78,
    shortDescription: 'A garden-view retreat in the leafy suburbs of Karen.',
    description:
      "Escape to the tranquility of Karen in this spacious 1-bedroom apartment surrounded by lush greenery. With generous living spaces, a full kitchen, and premium amenities, this unit is perfect for those seeking a peaceful, resort-like stay in Nairobi's most serene suburb.",
    images: [
      'https://images.unsplash.com/photo-1767800766429-7179fd80948f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1611234688667-76b6d8fadd75?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1647996091952-6f0937a07840?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Smart TV', 'Full Kitchen', 'Washer', 'Parking', 'Private Garden', '24/7 Security'],
    beds: 1,
    baths: 1,
    guests: 3,
  },
  {
    id: 'contemporary-1br-parklands',
    title: 'Contemporary 1BR – Parklands',
    type: '1 Bedroom',
    location: 'Parklands, Nairobi',
    pricePerNight: 70,
    shortDescription: 'A sleek, modern 1-bedroom with city vibes in vibrant Parklands.',
    description:
      "Live like a local in this sleek and modern 1-bedroom apartment in Parklands. With a contemporary design, fully equipped kitchen, and proximity to restaurants and shops, this unit is ideal for business travelers and explorers who want to be at the heart of the action.",
    images: [
      'https://images.unsplash.com/photo-1772475385317-09f9ef320474?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1611234688667-76b6d8fadd75?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1635788798247-92a15f830a3b?auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['WiFi', 'Smart TV', 'Full Kitchen', 'City View', 'Parking', 'Gym', '24/7 Security'],
    beds: 1,
    baths: 1,
    guests: 3,
  },
];

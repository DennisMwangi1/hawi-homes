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
    id: 'cozy-bedsitter-elgon-view',
    title: 'Cozy Bedsitter – Elgon View',
    type: 'Bedsitter',
    location: 'Elgon View, Eldoret',
    pricePerNight: 35,
    shortDescription: 'A warm, beautifully furnished bedsitter in the heart of Elgon View.',
    description:
      "Step into this thoughtfully designed bedsitter in Elgon View, one of Eldoret's most sought-after neighborhoods. Enjoy a fully furnished space with modern amenities, natural light, and a calm atmosphere. Perfect for solo travelers, couples, or remote workers looking for a comfortable home base.",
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
    id: 'modern-studio-pioneer',
    title: 'Modern Studio – Pioneer',
    type: 'Bedsitter',
    location: 'Pioneer, Eldoret',
    pricePerNight: 42,
    shortDescription: 'A stylish studio with earthy tones and premium finishes.',
    description:
      "Experience Eldoret living at its finest in this contemporary studio in Pioneer. Featuring earthy tones, premium furnishings, and all the comforts of home, this unit is ideal for the discerning traveler who values both style and convenience.",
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
    id: 'charming-bedsitter-kapsoya',
    title: 'Charming Bedsitter – Kapsoya',
    type: 'Bedsitter',
    location: 'Kapsoya, Eldoret',
    pricePerNight: 38,
    shortDescription: 'Elegant and intimate, nestled in the serene Kapsoya neighborhood.',
    description:
      "This charming bedsitter in Kapsoya combines elegance with practicality. The warm beige tones and carefully selected furnishings create an inviting atmosphere that makes you feel right at home. Situated in one of Eldoret's calm and well-connected neighborhoods.",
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
    id: 'elegant-1br-annex',
    title: 'Elegant 1 Bedroom – Annex',
    type: '1 Bedroom',
    location: 'Annex, Eldoret',
    pricePerNight: 65,
    shortDescription: 'A spacious, fully furnished 1-bedroom apartment in upscale Annex.',
    description:
      "Wake up to natural light and calm in this elegant 1-bedroom apartment in Annex. Featuring a separate bedroom, a spacious living area, a full kitchen, and tasteful decor, this unit offers the perfect blend of luxury and homeliness for a truly memorable stay.",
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
    id: 'spacious-1br-maili-nne',
    title: 'Spacious 1BR – Maili Nne',
    type: '1 Bedroom',
    location: 'Maili Nne, Eldoret',
    pricePerNight: 78,
    shortDescription: 'A garden-view retreat in the peaceful surroundings of Maili Nne.',
    description:
      "Escape to the tranquility of Maili Nne in this spacious 1-bedroom apartment surrounded by lush greenery. With generous living spaces, a full kitchen, and premium amenities, this unit is perfect for those seeking a peaceful, resort-like stay in one of Eldoret's serene residential areas.",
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
    id: 'contemporary-1br-action-area',
    title: 'Contemporary 1BR – Action Area',
    type: '1 Bedroom',
    location: 'Action Area, Eldoret',
    pricePerNight: 70,
    shortDescription: 'A sleek, modern 1-bedroom with city vibes in vibrant Action Area.',
    description:
      "Live like a local in this sleek and modern 1-bedroom apartment in Action Area. With a contemporary design, fully equipped kitchen, and proximity to restaurants, shops, and key town amenities, this unit is ideal for business travelers and explorers who want to be at the heart of the action.",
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

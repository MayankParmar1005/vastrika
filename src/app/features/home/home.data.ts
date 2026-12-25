export interface HomeCollection {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  route: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  location: string;
  occasion: string;
}

export const homeCollections: HomeCollection[] = [
  {
    eyebrow: 'For the beginning of forever',
    title: 'The Wedding Edit',
    description: 'Heirloom-worthy drapes for celebrations that become family stories.',
    image: '/images/home/edit-wedding.webp',
    imageAlt: 'Bride in a traditional red saree and heirloom jewellery',
    route: '/category/bridal',
  },
  {
    eyebrow: 'A love that lasts',
    title: 'Timeless Silk',
    description: 'Luminous textures and considered details, made to be treasured.',
    image: '/images/home/edit-silk.webp',
    imageAlt: 'Woman in a warm gold silk saree in a sunlit garden',
    route: '/category/silk',
  },
  {
    eyebrow: 'Everyday, elevated',
    title: 'Everyday Elegance',
    description: 'Easy, expressive drapes for the rituals and rhythms of every day.',
    image: '/images/home/edit-everyday.webp',
    imageAlt: 'Woman in a green saree framed by a quiet heritage archway',
    route: '/category/cotton',
  },
];

export const testimonials: Testimonial[] = [
  {
    quote: 'The saree felt even more beautiful in person. The weave, the fall, the little details — it made my mother’s anniversary feel truly special.',
    name: 'Ananya S.',
    location: 'Bengaluru',
    occasion: 'A family celebration',
  },
  {
    quote: 'I was looking for something I could pass down one day. The team helped me find a silk that felt unmistakably like me.',
    name: 'Meera R.',
    location: 'Mumbai',
    occasion: 'A wedding in the family',
  },
  {
    quote: 'Such a thoughtful experience from choosing the drape to opening the box. I have already sent my sister the link.',
    name: 'Nandita K.',
    location: 'Chennai',
    occasion: 'A gift to myself',
  },
];

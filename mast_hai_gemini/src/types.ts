export type EventType = 'wedding' | 'travel' | 'family' | 'gala';

export interface FaceDetection {
  name: string;
  role: string;
  confidence: number;
}

export interface PhotoAestheticMetrics {
  lighting: number; // 0-100
  sharpness: number; // 0-100
  ruleOfThirds: number; // 0-100
  emotion: number; // 0-100
}

export interface PhotoItem {
  id: string;
  url: string;
  filename: string;
  timestamp: string;
  eventType: EventType;
  aestheticScore: number; // 0-100
  compositionGrade: 'Masterpiece' | 'Exceptional' | 'Golden Hour' | 'Radiant' | 'Standard';
  metrics: PhotoAestheticMetrics;
  detectedFaces: FaceDetection[];
  tags: string[];
  chapter: string;
  narrativeCaption: string;
  alternativeCaptions?: {
    poetic: string;
    editorial: string;
    minimalist: string;
    documentary: string;
  };
  isHero: boolean;
  orientation: 'landscape' | 'portrait' | 'square';
  includedInPrint: boolean;
  guestContributor?: string;
  likes: number;
  commentsCount: number;
}

export interface AlbumSpread {
  id: string;
  pageNumber: number;
  spreadType: 'cover' | 'hero-single' | 'diptych' | 'triptych' | 'narrative-focus' | 'back-cover';
  chapterTitle?: string;
  leftPhoto?: PhotoItem;
  rightPhoto?: PhotoItem;
  additionalPhotos?: PhotoItem[];
  editorialText?: string;
  quote?: string;
}

export type CoverMaterial =
  | 'Italian Linen'
  | 'Vegan Tuscan Leather'
  | 'Velvet Touch'
  | 'Debossed Matte Hardcover';

export type FoilStamping = 'Gold Foil' | 'Rose Gold' | 'Silver' | 'Blind Deboss';

export type PaperType =
  | 'Fuji Crystal Archival Lustre (240gsm)'
  | 'Cotton Rag Matte Fine Art (310gsm)'
  | 'Silk Textured Pearl (280gsm)';

export type BindingType =
  | 'Flush-Mount Seamless Layflat'
  | 'Smyth-Sewn Classic Hardbound';

export interface PrintOrderSpec {
  id: string;
  size: '8x8' | '10x10' | '12x12' | '11x14';
  coverMaterial: CoverMaterial;
  coverColor: string;
  foilStamping: FoilStamping;
  debossedTitle: string;
  debossedSubtitle: string;
  paperType: PaperType;
  bindingType: BindingType;
  pagesCount: number;
  ribbonColor: string;
  giftBoxIncluded: boolean;
  estimatedPrice: number;
  shippingSpeed: 'Standard Insured (5-7 days)' | 'Express Courier (2-3 days)';
  shippingAddress: {
    fullName: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  status: 'Draft' | 'Order Placed' | 'Proofing' | 'In Press' | 'Dispatched';
  createdAt: string;
}

export interface WeddingGuest {
  id: string;
  name: string;
  email: string;
  phone: string;
  group: 'Bride Family' | 'Groom Family' | 'Bridal Party' | 'Close Friends' | 'Colleagues' | 'VIP';
  status: 'Attending' | 'Declined' | 'Pending';
  plusOneAllowed: boolean;
  plusOneName?: string;
  plusOneAttending?: boolean;
  dietaryPreferences: string;
  allergies: string;
  tableAssignment: string;
  songRequest?: string;
  notes?: string;
  rsvpDate?: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venueName: string;
  address: string;
  dressCode: string;
  description: string;
  iconName: string;
}

export interface RegistryItem {
  id: string;
  title: string;
  category: 'Honeymoon Fund' | 'Home & Living' | 'Experiences' | 'Wine & Dining';
  targetAmount: number;
  fundedAmount: number;
  imageUrl: string;
  description: string;
  contributedByCount: number;
}

export interface CampaignMessage {
  id: string;
  title: string;
  channel: 'Email' | 'SMS' | 'Both';
  targetAudience: 'All Guests' | 'Pending RSVPs' | 'Attending Guests' | 'Bridal Party' | 'Out of Towners';
  subject?: string;
  content: string;
  status: 'Draft' | 'Sent';
  sentAt?: string;
  sentCount: number;
  openRate: number;
  clickRate: number;
}

export interface LivePhotoUpload {
  id: string;
  url: string;
  uploaderName: string;
  timestamp: string;
  caption?: string;
  likes: number;
}

export interface WeddingSettings {
  coupleNames: string;
  partnerOne: string;
  partnerTwo: string;
  eventDate: string;
  locationCity: string;
  venueFull: string;
  storyTitle: string;
  storyDescription: string;
  themePalette: 'rose' | 'sage' | 'champagne' | 'midnight';
  rsvpDeadline: string;
  hashtag: string;
}

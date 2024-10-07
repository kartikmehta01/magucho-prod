export interface WishlistItem {
  id?: string;
  url?: string;
  userId?: string;
  assetId?: string;
  name: string;
  slug: string;
  assetType: string;
  shortDescription: string;
  displayPriority?: number;
  categoryId?: string;
  categoryName?: string;
  categorySlug?: string;
  primaryImagePublicUrl: string;
  companyId?: string;
  companyName?: string;
  companySlug?: string;
  bookingPrice: string | number;
  quantity: number;
  primaryLocation?: {
    lat: number;
    city: string;
    long: number;
    name: string;
    state: string;
    address: string;
  };
  totalReviews?: number;
  avgRating?: number;
  startDate?: string;
  endDate?: string;
  companyLogo?: any; // This should be the type of companyLogo, which is not specified in the provided object.
  tags: string[];
  status?: string;
}

'use client';

import { AssetDetails } from '@/types';
import ReviewRatingListing from '../ratingListing';

export default function ReviewRatingView({ asset }: { asset: AssetDetails }) {
  return <ReviewRatingListing id={asset.id} avgRating={asset?.avgRating} />;
}

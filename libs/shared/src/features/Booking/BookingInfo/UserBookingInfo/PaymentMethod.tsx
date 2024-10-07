import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { REFUND } from '@/assets/images';

export const PaymentMethod = ({ paymentMethod }: { paymentMethod: string }) => {
  return (
    <div className="image-with-text">
      <ImageWithPlaceholder
        height={24}
        width={24}
        src={REFUND ?? ''}
        alt=""
        className="filter-image-icon"
      />
      <p className="mb-0"> Payment via {paymentMethod ?? '-'}</p>
    </div>
  );
};

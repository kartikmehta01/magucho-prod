import Icon from '@/components/Icon';

export default function BookingFilterByHeader({
  onClose,
}: {
  onClose(): void;
}) {
  return (
    <div className="heading-with-btn pe-3">
      <div className="filter-title">Filters</div>
      <span onClick={onClose} className="c-pointer material-symbols-outlined">
        <Icon name="close" height={20} width={20} />
      </span>
    </div>
  );
}

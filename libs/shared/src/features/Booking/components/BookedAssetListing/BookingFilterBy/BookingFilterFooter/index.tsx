import { Button } from '@/React-Bootstrap';

export default function BookingFilterFooter({
  onApply,
  onClear,
}: {
  onApply: () => void;
  onClear: () => void;
}) {
  return (
    <div className="header-with-btn">
      <Button variant="primary" onClick={onApply}>
        APPLY
      </Button>
      <Button variant="primary" onClick={onClear}>
        CLEAR
      </Button>
    </div>
  );
}

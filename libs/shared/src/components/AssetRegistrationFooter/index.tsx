import { AssetCreateStepPageProps, buttonTypes } from '@/features/vendor/types';

import { Button } from '@/React-Bootstrap';

export default function AssetRegistrationFooter({
  pre,
  cancle,
  next,
  type = buttonTypes.button,
}: AssetCreateStepPageProps) {
  return (
    <div className="form-footer">
      <div className="footer-inner">
        <Button variant="outline-primary" onClick={cancle}>
          Cancel
        </Button>
        <div className="btn-right">
          {pre && (
            <Button variant="outline-primary" onClick={pre} className="me-4">
              Previous Step
            </Button>
          )}
          <Button variant="primary" type={type} onClick={next}>
            Next Step
          </Button>
        </div>
      </div>
    </div>
  );
}

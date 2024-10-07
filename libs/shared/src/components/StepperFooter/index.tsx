import { Button } from '@/React-Bootstrap';
import { buttonTypes } from '@/features/vendor/types';

interface StepperFooterProps<T> {
  pre?: () => void;
  next?: () => void;
  cancle?: () => void;
  type?: buttonTypes;
  is_submit?: boolean;
  disabled?: boolean;
  typeOfAssest?: string;
  setShow?: (show: boolean) => void;
  isSkippable?: boolean;
  submitDisabled?: boolean;
  isUpdate?: boolean;
}

export default function StepperFooter<T>({
  pre,
  cancle,
  type,
  next,
  disabled,
  is_submit = false,
  setShow,
  isSkippable,
  submitDisabled = false,
  isUpdate = true,
}: StepperFooterProps<T>) {
  return (
    <div className="form-footer">
      <div className="footer-inner">
        {cancle ? (
          <Button variant="outline-primary" onClick={cancle}>
            Cancel
          </Button>
        ) : (
          <div className="btn-right"></div>
        )}
        <div className="btn-right">
          {isSkippable && (
            <Button
              variant="outline-primary"
              onClick={() => next && next()}
              className="me-4"
            >
              Skip Step
            </Button>
          )}
          {pre && (
            <Button variant="outline-primary" onClick={pre} className="me-4">
              Previous Step
            </Button>
          )}
          <Button
            variant="primary"
            type={type}
            disabled={disabled}
            onClick={() => {
              if (setShow) {
                setShow && setShow(true);
              } else if (next) {
                next();
              }
            }}
          >
            {is_submit
              ? submitDisabled
                ? 'Close'
                : 'Submit'
              : isUpdate
              ? 'Next Step'
              : 'Save and Proceed'}
          </Button>
        </div>
      </div>
    </div>
  );
}

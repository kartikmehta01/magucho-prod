import ImageWithPlaceholder from '../elements/ImageWithPlaceholder';
const accountTreeIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/account_tree.svg?noparse=true`;
const addIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/add.svg?noparse=true`;
const cancelIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/cancel.svg?noparse=true`;
const changeCircleIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/change_circle.svg?noparse=true`;
const closeIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/close.svg?noparse=true`;
const deleteIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/delete.svg?noparse=true`;
const doneIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/done.svg?noparse=true`;
const downloadIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/download.svg?noparse=true`;
const draftIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/draft.svg?noparse=true`;
const editIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/edit.svg?noparse=true`;
const eventBusy = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/event_busy.svg?noparse=true`;
const exploreNearBy = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/explore_nearby.svg?noparse=true`;
const filterNoneIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/filter_none.svg?noparse=true`;
const infoIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/info.svg?noparse=true`;
const keyboardBackspaceIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/keyboard_backspace.svg?noparse=true`;
const locations = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/vendor/location.svg?noparse=true`;
const mailIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/mail.svg?noparse=true`;
const pendingActionsIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/pending_actions.svg?noparse=true`;
const priorityhigh = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/priority_high.svg?noparse=true`;
const publishedWithChangesIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/published_with_changes.svg?noparse=true`;
const quickReferenceAllIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/quick_reference_all.svg?noparse=true`;
const removeDoneIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/remove_done.svg?noparse=true`;
const removeIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/remove.svg?noparse=true`;
const shareReviewsIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/share_reviews.svg?noparse=true`;
const shilededPerson = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/shilededPerson.svg?noparse=true`;
const sync = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/sync.svg?noparse=true`;
const updateDisabledIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/update_disabled.svg?noparse=true`;
const updateIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/update.svg?noparse=true`;
const uploadIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/upload.svg?noparse=true`;
const visibilityIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/visibility.svg?noparse=true`;
const workHistoryIcon = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/work_history.svg?noparse=true`;
const lock_reset = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/icons/lock_reset.svg?noparse=true`;
const TimerSVG = `${process.env.NEXT_PUBLIC_ASSET_BASE_URL}/static/images/timer.svg?noparse=true`;
interface Props {
  name: string;
  width: number;
  height: number;
  customClassName?: string;
  onClick?: () => void;
}

export const mappedActionNameIcon: Record<string, string> = {
  EDIT: editIcon,
  timer: TimerSVG,
  'Update Status': editIcon,
  shilededPerson: shilededPerson,
  priorityhigh: priorityhigh,
  exploreNearBy: exploreNearBy,
  DELETE: deleteIcon,
  Edit: editIcon,
  Delete: deleteIcon,
  delete: deleteIcon,
  NONE: filterNoneIcon,
  None: filterNoneIcon,
  Enable: doneIcon,
  ENABLE: doneIcon,
  done: doneIcon,
  Activate: doneIcon,
  Active: doneIcon,
  InActive: closeIcon,
  Deactivate: closeIcon,
  Disable: closeIcon,
  DISABLE: closeIcon,
  reset: lock_reset,
  'Close Request': closeIcon,
  close: closeIcon,
  View: visibilityIcon,
  'View History': workHistoryIcon,
  'View Form': visibilityIcon,
  'View Details': visibilityIcon,
  'View Bookings': visibilityIcon,
  'View Waitlist': visibilityIcon,
  'View Remarks': visibilityIcon,
  'Process Request': accountTreeIcon,
  'Send Invite': mailIcon,
  'View Signature': visibilityIcon,
  'Resend Invite': mailIcon,
  'Deny Request': cancelIcon,
  Close: cancelIcon,
  'Approve Request': doneIcon,
  'Close With Refund': doneIcon,
  'Mark as Complete': doneIcon,
  Draft: draftIcon,
  'Request For Review': quickReferenceAllIcon,
  'Mark as Started': publishedWithChangesIcon,
  'Review Request': shareReviewsIcon,
  'Withdraw Request': updateDisabledIcon,
  Publish: publishedWithChangesIcon,
  Unlist: removeDoneIcon,
  UPDATE: updateIcon,
  Approve: doneIcon,
  Deny: cancelIcon,
  'Cancel Booking': cancelIcon,
  Pending: pendingActionsIcon,
  'Request For Change': changeCircleIcon,
  keyboard_backspace: keyboardBackspaceIcon,
  NOICON: '',
  download: downloadIcon,
  upload: uploadIcon,
  add: addIcon,
  'Generate Certificate': addIcon,
  remove: removeIcon,
  sync: sync,
  eventBusy: eventBusy,
  location: locations,
  info: infoIcon,
};
export default function Icon({
  name,
  width,
  height,
  customClassName,
  onClick,
}: Props) {
  const src = mappedActionNameIcon[name];
  if (src) {
    return (
      <ImageWithPlaceholder
        onClick={onClick}
        src={src}
        className={customClassName}
        width={width}
        height={height}
        alt={name}
      />
    );
  }
  return null;
}

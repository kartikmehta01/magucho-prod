import { Button, ButtonGroup } from '@/React-Bootstrap';

export enum InventoryViewType {
  LIST = 'LIST',
  CALENDAR = 'CALENDAR'
}

interface ViewToggleProps {
  activeView: InventoryViewType;
  onViewChange: (view: InventoryViewType) => void;
}

export default function ViewToggle({ activeView, onViewChange }: ViewToggleProps) {
  return (
    <ButtonGroup>
      <Button
        className="modal-btn"
        style={{ marginRight: '0px' }}
        variant={activeView === InventoryViewType.LIST ? 'primary' : 'outline-primary'}
        onClick={() => onViewChange(InventoryViewType.LIST)}
      >
        List View
      </Button>
      <Button
        className="modal-btn"
        variant={activeView === InventoryViewType.CALENDAR ? 'primary' : 'outline-primary'}
        onClick={() => onViewChange(InventoryViewType.CALENDAR)}
      >
        Calendar View
      </Button>
    </ButtonGroup>
  );
} 

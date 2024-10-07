export enum ActionType {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
}

export interface Updateble {
  actionType?: ActionType;
  id?: string;
}

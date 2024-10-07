import React from 'react';
import { EnumLike } from '@/types';

export interface ActionStateReader<T> {
  isEnabled(actionType: EnumLike, row: T): boolean;
}
export interface ActionCheckedReader<T> {
  isChecked(isAllChecked: boolean, row: T): boolean;
}

export const ActionStateContext =
  React.createContext<ActionStateReader<any> | null>(null);
export const ActionCheckedContext =
  React.createContext<ActionCheckedReader<any> | null>(null);

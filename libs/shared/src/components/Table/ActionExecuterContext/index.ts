import React from 'react';
import { EnumLike, Identifiable } from '@/types';

export type ActionExecutor<T extends Identifiable, A extends EnumLike> = (
  key: A,
  row: T,
) => void;

export const ActionExecutorContext = React.createContext<ActionExecutor<
  any,
  any
> | null>(null);

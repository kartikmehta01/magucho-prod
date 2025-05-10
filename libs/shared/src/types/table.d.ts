import { OptionsProps } from '@/elements/Select';

export enum ColumnType {
  text = 'text',
  numeric = 'numeric',
  percent = 'percent',
  // This column type happens in a bunch of places
  level = 'level',
  date = 'date',
  // Always leave room for extensions
  custom = 'custom',
  checkable = 'checkable',
}

export interface ColumnDefinitionBase<T> {
  readonly type: ColumnType;
  readonly name: keyof T;
  readonly label: string;
  readonly description?: string | React.ReactElement;
  readonly sortable?: boolean;
  readonly width?: number | string;
  readonly isShowTooltip?: boolean;
  readonly weight?: number;
  readonly span?: number;
  readonly filterType?: TableFilterType;
  readonly disabledOption?: string;
  readonly options?: OptionsProps[];
  readonly checkable?: boolean;
  readonly currency?: string;
  readonly isPrefix?: boolean;
  readonly filterRenderer?: React.ComponentType<{ onFilterChange: (value: string) => void }>;
}

export interface TextColumn<T> extends ColumnDefinitionBase<T> {
  readonly type: ColumnType.text;
  readonly transform?: transformType;
}
export interface DateColumn<T> extends ColumnDefinitionBase<T> {
  readonly type: ColumnType.date;
  readonly isTime?: boolean;
  readonly transform?: transformType;
}
export interface Checkable<T> extends ColumnDefinitionBase<T> {
  readonly type: ColumnType.checkable;
}

export enum transformType {
  UPPERCASE = 'uppercase',
  BOLD = 'bold',
  SHORTEN = 'shorten',
  SHORTEN_BOLD = 'shorten_and_bold',
}

export interface NumericColumn<T> extends ColumnDefinitionBase<T> {
  readonly type: ColumnType.numeric | ColumnType.percent;
  readonly precision: number;
}

export interface CustomColumn<T extends Identifiable>
  extends ColumnDefinitionBase<T> {
  readonly type: ColumnType.custom;
  readonly checkable?: boolean;
  render: ((item: T) => React.ReactNode) | CellRenderer<T>;
}

export interface LevelColumn<T> extends ColumnDefinitionBase<T> {
  readonly type: ColumnType.level;
}

export type ColumnDefinition<T extends Identifiable> =
  | TextColumn<T>
  | NumericColumn<T>
  | LevelColumn<T>
  | CustomColumn<T>
  | DateColumn<T>
  | Checkable<T>;

export interface Identifiable {
  readonly slug?: string;
  readonly id: string;
  readonly key?: string;
}

export type FilterValueType = {
  [key: string]: string;
};

export const FilterPrefix = '$like';

export type TableFilterStoreType = {
  [key: string]: string | boolean;
};

export type TableSortValueType = {
  [key: string]: SortOrder;
};

export type FilterOptionsType = {
  [key: string]: OptionsProps[];
};

export interface ChildrenRows<R extends Identifiable> {
  readonly rows: readonly R[];
  readonly columns: ReadonlyArray<ColumnDefinition<R>>;
}

export enum SortOrder {
  ascending = 'ASC',
  descending = 'DESC',
  none = null,
}

export enum TableFilterType {
  text = 'text',
  select = 'select',
  number = 'number',
  date = 'date',
  custom = 'custom',
}

export type Sorting<T> = { [key in keyof T]: SortOrder };

// ActionTypes

export type EnumLike = string | symbol;

export type CellRenderer<T extends Identifiable> = (row: T) => React.ReactNode;

export enum StatusManagementAction {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REVIEW_REQUESTED = 'REVIEW_REQUESTED',
  PUBLISHED = 'PUBLISHED',
  UNLISTED = 'UNLISTED',
  EXPIRED = 'EXPIRED',
}

export enum AssetManagementAction {
  NONE = 'NONE',
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  // DETAILS = 'DETAILS',
  UNLISTED = 'UNLISTED',
  // EDIT = 'EDIT',
  REVIEW_REQUESTED = 'REVIEW_REQUESTED',
  DELETE = 'DELETE',
  PENDING = 'PENDING',
  WITHDRAW = 'WITHDRAW',
}

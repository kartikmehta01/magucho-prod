export type Location = {
  lat?: number;
  long?: number;
  name?: string;
  address?: string;
};

export type LocationWithAddress = {
  id?: string;
  lat?: number;
  city: string;
  long?: number;
  name: string;
  state: string;
  address: string;
  disabled?: boolean;
  order: number;
  slug?: string;
};

export interface ServiceLocationResp extends LocationWithAddress {
  slug?: string;
  id: string;
}

export interface ServiceLocationDto {
  lat?: number | null;
  city: string;
  long?: number | null;
  name?: string;
  state: string;
  address: string;
}

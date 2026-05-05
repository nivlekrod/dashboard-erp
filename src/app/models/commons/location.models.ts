export interface State {
  id?: number;
  name: string;
  abbreviation: string;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

export interface City {
  id?: number;
  state: number | State;
  name: string;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

export interface Zone {
  id?: number;
  name: string;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

export interface District {
  id?: number;
  zone: number | Zone;
  city: number | City;
  name: string;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

export interface BranchOffice {
  id?: number;
  district: number | District;
  name: string;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

export interface Department {
  id?: number;
  name: string;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

import { MaritalStatus } from './commons/maritalStatus.model';
import { District } from './commons/location.models';
import { Gender } from './commons/gender.enum';

export interface Customer {
  id?: number;
  marital_status: number | MaritalStatus;
  district: number | District;
  name: string;
  income: string | number;
  gender: Gender;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

import { Gender } from './commons/gender.enum';
import { Department, District } from './commons/location.models';
import { MaritalStatus } from './commons/maritalStatus.model';

export interface Employee {
  id?: number;
  district: number | District;
  department: number | Department;
  marital_status: number | MaritalStatus;
  name: string;
  salary: string | number;
  admission: string; // ISO 8601 Date
  birth: string; // ISO 8601 Date
  gender: Gender;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

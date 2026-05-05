import { BranchOffice } from './commons/location.models';
import { Employee } from './employee.model';
import { Customer } from './customer.model';
import { Product } from './products.models';

export interface Sale {
  id?: number;
  branch_office: number | BranchOffice;
  employee: number | Employee;
  customer: number | Customer;
  sold_at: string; // ISO 8601 DateTime
  total: string | number;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

export interface SaleItem {
  id?: number;
  sale: number | Sale;
  product: number | Product;
  quantity: string | number;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

export interface MeansPayment {
  id?: number;
  description: string;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

export interface SalePayment {
  id?: number;
  sale: number | Sale;
  means_payment: number | MeansPayment;
  value: string | number;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

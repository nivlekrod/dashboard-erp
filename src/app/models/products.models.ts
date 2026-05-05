import { Supplier } from './supplier.model';

export interface ProductGroup {
  id?: number;
  name: string;
  commission_percentage: string | number;
  gain_percentage: string | number;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

export interface Product {
  id?: number;
  product_group: number | ProductGroup;
  supplier: number | Supplier;
  name: string;
  cost_price: string | number;
  sale_price: string | number;
  is_active: boolean;
  created_at?: string;
  modified_at?: string;
}

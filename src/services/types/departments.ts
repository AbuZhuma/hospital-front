import { Service } from "./services";
import { Staff } from "./staff";

export interface Department {
  id: number;
  title: string;
  createdAt: string;
  updatedAt: string;
  subDepartments?: SubDepartment[];
}
export interface DepartmentState {
  departments: Department[] | null;
  selectedSubDepartment: SubDepartment | null;
  loading: boolean;
  error: string | null;
}

export interface Content {
  type: "text1" | "text2" | "img1" | "img2"
  content: string
}

export interface SubDepartment {
  id: number;
  title: string;
  content: Content[];
  department_id: number;
  service_id: number;
  staff: Staff[];
  service: Service;
  department: Department;
}


// ----------- DTOs -----------

export interface CreateDepartmentDto {
  title: string;
}

export interface UpdateDepartmentDto {
  title?: string;
}
export interface ContentItem {
  type: "text1" | "text2" | "img1" | "img2";
  content: string | File;
}
export interface CreateSubDepartmentDto {
  title: string;
  content?: ContentItem[];
  department_id: number;
  service_id: number;
  staff_ids: number[];
}
export interface UpdateSubDepartmentDto {
  title?: string;
  content?: ContentItem[];
  department_id?: number;
  service_id?: number;
  staff_ids?: number[];
}     

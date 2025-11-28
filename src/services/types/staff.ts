export interface Staff {
  staff_id: number;
  full_name: string;
  image: string,
  login: string;
  role: string;
}

export interface CreateStaffDto {
  full_name: string;
  role: string;
  login: string;
  password: string;
}

export interface UpdateStaffDto {
  full_name?: string;
  role?: string;
}

export interface LoginStaffDto {
  login: string;
  password: string;
}

export interface RefreshStaffDto {
  refreshToken: string;
}

export interface StaffLoginResponse {
  accessToken: string;
  refreshToken: string;
  staff: Staff;
}

export interface StaffRefhreshResponse {
  refreshToken: string;
  accessToken: string;
}

export interface StaffState {
  staff: Staff[] | null;
  selectedStaff: Staff | null;
  user: Staff | null;
  accessToken: string | null;
  refreshToken: string | null;
  loading: boolean;
  error: string | null;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDoctorDto {
  name: string;
  email: string;
  specialization: string;
  contact_number: string;
  address: string;
}

export interface ResetPasswordDto {
  userId: string;
  oldPassword: string;
  newPassword: string;
}

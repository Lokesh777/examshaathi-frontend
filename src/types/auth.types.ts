// Request
export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

// Response Data
export interface User {
  name: string;
  email: string;
}

// API Response
export interface RegisterResponse {
  success: boolean;
  message: string;
  data: User;
  token: string;
}
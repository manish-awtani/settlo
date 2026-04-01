export interface LoginPayload {
  phone: string;
}

export interface VerifyOtpPayload {
  phone: string;
  token: string;
}

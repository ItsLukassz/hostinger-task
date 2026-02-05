export enum ShippingOption {
  Omniva = 'Omniva',
  LPExpress = 'LP Express',
  DPD = 'DPD Pickup',
}

export type PersonalInfo = {
    address: string;
    email: string;
    fullName: string;
    phoneCountryCode: string;
    phoneNumber: string;
    specialInstructions: string;
}
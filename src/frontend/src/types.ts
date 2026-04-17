export type ServiceInterest =
  | "digitalMarketing"
  | "webDesign"
  | "personalCounseling"
  | "graphicDesign"
  | "logoMaking"
  | "other";

export interface ContactFormInput {
  name: string;
  email: string;
  phone?: string;
  serviceInterest: ServiceInterest;
  message: string;
}

export interface ServiceItem {
  id: ServiceInterest;
  title: string;
  description: string;
  icon: string;
  details: string;
}

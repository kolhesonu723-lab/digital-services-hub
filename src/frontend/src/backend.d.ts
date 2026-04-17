import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface ContactSubmission {
    id: bigint;
    name: string;
    submittedAt: Timestamp;
    email: string;
    serviceInterest: ServiceInterest;
    message: string;
    phone?: string;
}
export interface ContactFormInput {
    name: string;
    email: string;
    serviceInterest: ServiceInterest;
    message: string;
    phone?: string;
}
export enum ServiceInterest {
    graphicDesign = "graphicDesign",
    webDesign = "webDesign",
    personalCounseling = "personalCounseling",
    other = "other",
    digitalMarketing = "digitalMarketing",
    logoMaking = "logoMaking"
}
export interface backendInterface {
    getContactSubmission(id: bigint): Promise<ContactSubmission | null>;
    listContactSubmissions(): Promise<Array<ContactSubmission>>;
    submitContactForm(input: ContactFormInput): Promise<ContactSubmission>;
}

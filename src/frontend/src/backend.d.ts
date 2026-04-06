import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Stats {
    cargoHandled: bigint;
    yearsInBusiness: bigint;
    clients: bigint;
    warehouses: bigint;
}
export type Time = bigint;
export interface ContactSubmission {
    id: bigint;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export interface backendInterface {
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getStats(): Promise<Stats>;
    isAdmin(): Promise<boolean>;
    submitContactForm(name: string, email: string, message: string): Promise<bigint>;
}

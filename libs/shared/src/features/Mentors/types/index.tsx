interface Identifiable {
    id: string;
}
  
export interface IMentorResp extends Identifiable {
    name: string;
    phoneNumber: string;
    email: string;
    bookingsCount: number;
    status: string;
} 

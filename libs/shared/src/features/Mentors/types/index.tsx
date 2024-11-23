interface Identifiable {
    id: string;
}
  
export interface MentorResp {
    id: string;
    fullName: string;
    phoneNumber: string;
    email?: string;
    bookingsCount?: number;
    status: string;
} 

export interface AddMentorFormData {
  firstName: string;
  lastName?: string;
  contactNumber: string;
  email?: string;
}

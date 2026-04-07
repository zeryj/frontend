export type StatusAspirasi =
  | "Draft"
  | "Pending"
  | "Rejected"
  | "InProgress"
  | "Completed";


  export interface Category {
    id: number;
    nama_kategori: string;
  }

  export interface User {
    id: number;
    username: string;
    email: string;
    password: string;
    kelas: string;
    nis: number;
    role: "admin" | "student";
  
    feedback?: Feedback[]
  }
export interface Feedback {
  id: number;
  aspirasi_id: number;
  id_user: number;
  keterangan: string;
  created_at: string;

  // RELASI
  user?: User;
}

export interface Aspirasi {
  id: number;
  title: string;
  id_user: number;
  deskripsi: string;
  foto: string ;
  lokasi: string;
  category_id: number;
  status: StatusAspirasi;
  created_at: string;
  updated_at: string | null;
  deleted_by: number | null;
  deleted_at: string | null;

  // RELASI
  user?: User;
  category?: Category;
  feedback?: Feedback[];
}
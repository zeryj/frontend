import api from "@/libs/axios";
import { Aspirasi, User, Category, Feedback } from "@/types/card";

export const fetchAllAspirasi = async (): Promise<Aspirasi[]> => {
  const res = await api.get("/index");
  return res.data.data;
};
export const addAspirasi = async (formdata: FormData): Promise<Aspirasi[]> => {
  const res = await api.post("/aspirasi/store", formdata,{
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data.data;
};
export const updateAspirasi = async (id:number,formdata: FormData): Promise<Aspirasi[]> => {
  const res = await api.post(`/aspirasi/update/${id}`, formdata,{
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data.data;
};
export const deleteAspirasi = async (id:number,formdata: any): Promise<Aspirasi[]> => {
  const res = await api.post(`/aspirasi/delete/${id}`, formdata);
  return res.data.data;
};
export const destroyAspirasi = async (id:number,formdata: any): Promise<Aspirasi[]> => {
  const res = await api.post(`/aspirasi/destroy/${id}`, formdata);
  return res.data.data;
};
export const forceAspirasi = async (id:number,formdata: any): Promise<Aspirasi[]> => {
  const res = await api.post(`/aspirasi/force/${id}`, formdata);
  return res.data.data;
};


export const fetchAspirasiById = async (id: number): Promise<Aspirasi> => {
  const res = await api.get(`/index1/${id}`);
  return res.data;
};

export const fetchUsers = async (): Promise<User[]> => {
  const res = await api.get(`/auth/users`);
  return res.data;
};

export const addUser = async (FormData: any): Promise<User[]> =>{
  const res = await api.post('/admin/createStudents', FormData);
  return res.data;
}

export const updateUser = async (id:number, FormData: any): Promise<User[]> =>{
  const res = await api.post(`/admin/updateStudents/${id}`, FormData);
  return res.data;
}

export const addUserAdmin = async (FormData: any): Promise<User[]> =>{
  const res = await api.post('/admin/createAdmin', FormData);
  return res.data;
}
export const updateUserAdmin = async (id:number, FormData: any): Promise<User[]> =>{
  const res = await api.post(`/admin/updateAdmin/${id}`, FormData);
  return res.data;
}

export const deleteUser = async (id:number, FormData: any): Promise<User[]> =>{
  const res = await api.post(`/admin/delete/${id}`, FormData);
  return res.data;
}

export const fetchCategories = async (): Promise<Category[]> => {
  const res = await api.get("/category");
  return res.data;
};
export const CreateCategories = async (Payload: any): Promise<Category[]> => {
  const res = await api.post("/category/store", Payload);
  return res.data;
};
export const UpdateCategories = async (id:number,Payload: any): Promise<Category[]> => {
  const res = await api.post(`/category/update/${id}`, Payload);
  return res.data;
};
export const DeleteCategories = async (id:number,Payload: any): Promise<Category[]> => {
  const res = await api.delete(`/category/destroy/${id}`, Payload);
  return res.data;
};

export const fetchFeedbacks = async (): Promise<Feedback[]> => {
  const res = await api.get("/feedback");
  return res.data;
};

export const fetchUpdateAdmin = async (id: number, payload: { keterangan: string; status: string}): Promise<Feedback[]> => {
  const res = await api.post(`/admin/aspirasi/${id}/feedback`, payload);
  return res.data;
};

export const LoginService = async (logininput:string, password:string) => {
  const res = await api.post('/auth/Login', {
    logininput,
    password,
  });

  return res.data;
};

export const LogoutService = async () => {
  const res = await api.post('/auth/logout');
  return res.data;
};
"use client";
import { useState, useEffect } from "react";
import { Aspirasi, User } from "@/types/card";
import { roboto } from "@/libs/font";
import { addUser, updateUser, deleteUser,updateUserAdmin, addUserAdmin } from "@/service/api";
import { useQueryClient,useMutation } from "@tanstack/react-query";
import { toast,Toaster } from "sonner";


interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Partial<User>;
  type: 'tambah' | 'edit';
  page: 'students' | 'admin'
}

export default function FormPopup({ isOpen, onClose, initialData, type, page }: Props) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    email: "",
    username: "",
    nis: "",
    kelas: "",
    password: "",
  });

  useEffect(() => {
  if (isOpen) {
    if (type === 'edit' && initialData) {
      setForm({
        email: initialData.email || "",
        username: initialData.username || "",
        kelas: initialData.kelas || "",
        nis: initialData.nis?.toString() || "",
        password: initialData?.password || ""
      });
    } else {
      setForm({
        email: "",
        username: "",
        nis: "",
        kelas: "",
        password: "",
      });
    }
  }
}, [initialData, isOpen, type]);

  const mutation = useMutation({
    mutationFn: async (formData: any) => {
      if(page === 'admin'){
        if (type === 'edit' && initialData?.id) {
          return updateUserAdmin(initialData.id, formData);
        } else {
          return addUserAdmin(formData);
        }
      }else{
        if (type === 'edit' && initialData?.id) {
          return updateUser(initialData.id, formData);
        } else {
          return addUser(formData);
        }
      }
    },
    onSuccess: () => {
      toast.success("User berhasil ditambahkan!");

      queryClient.invalidateQueries({ queryKey: ["users"] });
      onClose();
    },
    onError: (error: any) => {
    const errorData = error.response?.data;

    if (errorData?.errors) {
      const firstField = Object.keys(errorData.errors)[0];
      const backendMessage = errorData.errors[firstField][0];

      toast.error(backendMessage);
      return;
    }
    if (errorData?.message) {
      toast.error(errorData.message);
      return;
    }

    toast.error("Terjadi kesalahan sistem");
  }
  });

  const deleteMutation = useMutation({
  mutationFn: async () => {
    if (initialData?.id) {
      return deleteUser(initialData.id, {});
    }
  },
  onSuccess: () => {
    toast.success("User berhasil dihapus!");
    queryClient.invalidateQueries({ queryKey: ["users"] });
    onClose();
  },
  onError: (error: any) => {
    toast.error("Gagal menghapus user");
  }
});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    // Validasi Sederhana
    if(page === 'students'){
      if (!form.username || !form.kelas || (type === 'tambah' && !form.nis)) {
        toast.error("Mohon isi semua field yang wajib");
        return;
      }
    }else{
      if (!form.email || !form.username || !form.password) {
        toast.error("Mohon isi semua field yang wajib");
        return;
      }
    }
    mutation.mutate(form);


  };

  const handleDelete = () => {
    if (window.confirm("Apakah kamu yakin ingin menghapus user ini?")) {
      deleteMutation.mutate();
    }
  };

  if (!isOpen) return null;
  return (
    <div className={`fixed inset-0 flex items-end justify-end bg-black/20 z-50 ${roboto.className}`}>
        <Toaster position="top-right" richColors />

      <div className="p-[20px] w-[450px] bg-white rounded-xl shadow-lg text-[#1E3A5F] m-4">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[20px] font-semibold">
            {type==="edit" ? "Edit Users" : "Tambah User"}
          </h2>

          {/* tombol tutup */}
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 text-[20px]"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-[15px]">
            {page === 'students' ? null :

            <div className="flex flex-col gap-1">
              <label className="text-[16px] font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="border rounded-lg px-3 py-2 text-[16px] outline-none"
                />
            </div>
            }
            {page === 'students' ? null :

            <div className="flex flex-col gap-1">
              <label className="text-[16px] font-medium">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="border rounded-lg px-3 py-2 text-[16px] outline-none"
                />
            </div>
            }

            <div className="flex flex-col gap-1">
              <label className="text-[16px] font-medium">Username</label>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                className="border rounded-lg px-3 py-2 text-[16px] outline-none"
              />
            </div>

            {page === 'students' ?
              <div className="flex flex-col gap-1">
                <label className="text-[16px] font-medium">Kelas</label>
                <input
                  name="kelas"
                  value={form.kelas}
                  onChange={handleChange}
                  className="border rounded-lg px-3 py-2 text-[16px] outline-none"
                />
              </div>
            : null }
            {page === 'students' ?
              <div className="flex flex-col gap-1">
                  <label className="text-[16px] font-medium">NIS</label>
                  <input
                    name="nis"
                    type="number"
                    value={form.nis}
                    onChange={handleChange}
                    disabled={type === 'edit'}
                    className="border rounded-lg px-3 py-2 text-[16px] outline-none"
                    />
              </div>
            : null }
          </div>


          <div className="flex justify-end gap-2 mt-2">
              {type === 'edit' ?
            <button
            type="button"
            onClick={handleDelete}
            className="px-4 py-2 rounded-lg bg-gray-200"
            >
              delete
            </button>
             : null}

            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#6FAED9] text-white"
            >
              Submit
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}
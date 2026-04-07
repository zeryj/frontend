"use client";
import { useState, useEffect } from "react";
import { Aspirasi, Category, User } from "@/types/card";
import { roboto } from "@/libs/font";
import { CreateCategories,UpdateCategories,DeleteCategories } from "@/service/api";
import { useQueryClient,useMutation } from "@tanstack/react-query";
import { toast,Toaster } from "sonner";


interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Partial<Category>;
  type: 'tambah' | 'edit';
  page: 'students' | 'admin'
}

export default function FormPopup({ isOpen, onClose, initialData, type, page }: Props) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    nama_kategori: "",
  });

  useEffect(() => {
  if (isOpen) {
    if (type === 'edit' && initialData) {
      setForm({
        nama_kategori: initialData.nama_kategori || "",
      });
    } else {
      setForm({
        nama_kategori: "",
      });
    }
  }
}, [initialData, isOpen, type]);

  const mutation = useMutation({
    mutationFn: async (Payload: any) => {
      if (type === 'edit' && initialData?.id) {
        return UpdateCategories(initialData.id, Payload);
      } else {
        return CreateCategories(Payload);
      }
    },
    onSuccess: () => {
      toast.success("categories berhasil ditambahkan!");
      // Me-refresh data 'users' di halaman student secara otomatis
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      onClose();
    },
    onError: (error: any) => {
      const errorData = error.response?.data;
      const msg = errorData?.message || (errorData?.errors ? Object.values(errorData.errors)[0] : "Terjadi kesalahan");
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    }
  });

  const deleteMutation = useMutation({
  mutationFn: async () => {
    if (initialData?.id) {
      return DeleteCategories(initialData.id, {});
    }
  },
  onSuccess: () => {
    toast.success("categories berhasil dihapus!");
    queryClient.invalidateQueries({ queryKey: ["categories"] });
    onClose();
  },
  onError: (error: any) => {
    toast.error("Gagal menghapus Categories");
  }
});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

      if (!form.nama_kategori) {
        toast.error("Mohon isi semua field yang wajib");
        return;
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
          <div className="flex flex-col gap-1">
            <label className="text-[16px] font-medium">nama_kategori</label>
            <input
              type="text"
              name="nama_kategori"
              value={form.nama_kategori}
              onChange={handleChange}
              className="border rounded-lg px-3 py-2 text-[16px] outline-none"
              />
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
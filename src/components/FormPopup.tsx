"use client";
import { useState, useEffect } from "react";
import { Aspirasi } from "@/types/card";
import { roboto } from "@/libs/font";
import { addAspirasi, fetchCategories, updateAspirasi } from "@/service/api";
import { useQueryClient,useMutation, useQuery } from "@tanstack/react-query";;
import { toast,Toaster } from "sonner";


interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Partial<Aspirasi>;
  type : 'edit' | 'tambah'
}

export default function FormPopup({ isOpen, onClose, initialData,type }: Props) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    title: "",
    lokasi: "",
    category: "",
    deskripsi: "",
    foto: null as File | null,
  });


  useEffect(() => {
  if (isOpen) {
    if (type === 'edit' && initialData) {
      console.log("Category ID dari API:", initialData.category_id);
      setForm({
        title: initialData.title || "",
        lokasi: initialData.lokasi || "",
        category: initialData.category_id?.toString() || "",
        deskripsi: initialData.deskripsi || "",
        foto: null
      });
    } else {
      setForm({
        title:"",
        lokasi:"",
        category: "",
        deskripsi:"",
        foto: null
      });
    }
  }
}, [initialData, isOpen, type]);

  const mutation = useMutation({
    mutationFn: async (formData: any) => {
        if (type === 'edit' && initialData?.id) {
          return updateAspirasi(initialData.id, formData);
        } else {
          return addAspirasi(formData);
        }

    },
    onSuccess: () => {
      toast.success("Aspirasi berhasil ditambahkan!");

      queryClient.invalidateQueries({ queryKey: ["aspirasi"] });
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

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImage = (e: any) => {
    if (e.target.files) {
      setForm((prev) => ({
        ...prev,
        foto: e.target.files[0]
      }));
    }
  };
  const handleFormSubmit = async (e: React.FormEvent, status: "Draft" | "Pending") => {
  e.preventDefault();

  // Validasi hanya jika ingin di-Publish/Pending
  if (status === "Pending") {
    if (!form.title || !form.lokasi || !form.category || !form.deskripsi) {
      toast.error("Semua field wajib diisi untuk mempublikasikan aspirasi");
      return;
    }
  }

  try {
    const dataToSubmit = new FormData();
    dataToSubmit.append("title", form.title);
    dataToSubmit.append("lokasi", form.lokasi);
    dataToSubmit.append("deskripsi", form.deskripsi);
    dataToSubmit.append("status", status);

    dataToSubmit.append("category_id", form.category);

    if (form.foto) {
      dataToSubmit.append("foto", form.foto);
    }

    if (type === 'edit') {
        dataToSubmit.append("_method", "POST");
    }

    mutation.mutate(dataToSubmit);
  } catch (err) {
    console.error(err);
  }
};



const { data: categories, isLoading: isCatLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  if (!isOpen) return null;
  return (
    <div className={`fixed inset-0 flex items-end justify-end bg-black/20 z-50 ${roboto.className}`}>
        <Toaster position="top-right" richColors />

      <div className="p-[20px] w-[450px] bg-white rounded-xl shadow-lg text-[#1E3A5F] m-4">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[20px] font-semibold">
            {initialData ? "Edit Aspirasi" : "Tambah Aspirasi"}
          </h2>

          {/* tombol tutup */}
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 text-[20px]"
          >
            ✕
          </button>
        </div>

        <form className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-[15px]">

            <div className="flex flex-col gap-1">
              <label className="text-[16px] font-medium">Title</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className="border rounded-lg px-3 py-2 text-[16px] outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[16px] font-medium">Lokasi</label>
              <input
                type="text"
                name="lokasi"
                value={form.lokasi}
                onChange={handleChange}
                className="border rounded-lg px-3 py-2 text-[16px] outline-none"
              />
            </div>

          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[16px] font-medium">Deskripsi</label>
            <textarea
              name="deskripsi"
              value={form.deskripsi}
              onChange={handleChange}
              rows={4}
              className="border rounded-lg px-3 py-2 text-[16px] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-[15px]">

            <div className="flex flex-col gap-1">
                <label className="text-[16px] font-medium">Category</label>
                <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    disabled={isCatLoading}
                    className="border rounded-lg px-3 py-2 text-[16px] outline-none"
                    >
                    <option value="">
                        {isCatLoading ? "Loading..." : "Pilih Kategori"}
                    </option>

                    {categories?.map((cat: any) => (
                        <option key={cat.id} value={cat.id}>
                        {cat.nama_kategori}
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[16px] font-medium">Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="border rounded-lg px-3 py-2 text-[16px] outline-none"
              />
            </div>

          </div>

          <div className="flex justify-end gap-2 mt-2">

            <button
              type="submit"
              onClick={type === 'edit' ? onClose : (e) => handleFormSubmit(e, "Draft")}
              className="px-4 py-2 rounded-lg bg-gray-200"
            >
              Cancel
            </button>

            <button
              type="submit"
              onClick={(e) => handleFormSubmit(e, "Pending")}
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
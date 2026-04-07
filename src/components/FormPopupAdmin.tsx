"use client";
import { useState, useEffect } from "react";
import { Aspirasi, Feedback } from "@/types/card";
import { roboto } from "@/libs/font";
import { fetchCategories, fetchUpdateAdmin } from "@/service/api";
import { useQuery } from "@tanstack/react-query";
import { toast,Toaster } from "sonner";


interface Props {
  isOpen: boolean;
  onClose: () => void;
  data: Aspirasi | null;
  feedback? : Feedback;
}

export default function FormPopup({ isOpen, onClose, data, feedback }: Props) {

  const [form, setForm] = useState({
    feedback: "",
    status: "",
    image: null as File | null,
  });

  useEffect(() => {
  if (data) {
    setForm({
      feedback: typeof data.feedback === 'string' ? data.feedback : "",
      status: data.status || "Pending",
      image: null
      });
    }
  }, [data]);

  const handleChange = (e: any) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImage = (e: any) => {
    if (e.target.files) {
      setForm((prev) => ({
        ...prev,
        image: e.target.files[0]
      }));
    }
  };
 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!data?.id) {
    toast.error("ID Aspirasi tidak ditemukan");
    return;
  }
  try {

    // 2. Tampilkan loading (opsional tapi disarankan)
    toast.loading("Sedang memperbarui...");

    // 3. Panggil API
    const response = await fetchUpdateAdmin(data?.id, {
      keterangan: form.feedback,
      status: form.status,
    });

    toast.dismiss();
    toast.success("Berhasil memperbarui aspirasi!");

    setTimeout(() => {
      onClose();
    }, 1000);

  } catch (error) {
    toast.dismiss();
    console.error("Error update:", error);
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

      <div className="p-[20px] w-[950px] h-[570px] bg-white rounded-xl shadow-lg text-[#1E3A5F] m-4 relative">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[20px] font-semibold">
            {data ? "Edit Aspirasi" : "Tambah Aspirasi"}
          </h2>

          {/* tombol tutup */}
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 text-[20px]"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-[15px]">

            <div className="flex flex-col gap-1">
              <label className="text-[16px] font-medium">Title</label>
              <input
                type="text"
                name="title"
                value={data?.title}
                onChange={handleChange}
                className="border rounded-lg px-3 py-2 text-[16px] outline-none"
                disabled
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[16px] font-medium">Lokasi</label>
              <input
                type="text"
                name="lokasi"
                value={data?.lokasi}
                onChange={handleChange}
                className="border rounded-lg px-3 py-2 text-[16px] outline-none"
                disabled
              />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-col gap-1">
                <label className="text-[16px] font-medium">Deskripsi</label>
                <textarea
                  name="deskripsi"
                  value={data?.deskripsi}
                  onChange={handleChange}
                  rows={4}
                  className="border rounded-lg px-3 py-2 text-[16px] outline-none"
                  disabled
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[16px] font-medium">Category</label>
                <p className="border rounded-lg px-3 py-2 text-[16px] outline-none">{data?.category?.nama_kategori}</p>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[16px] font-medium">Deskripsi</label>
              {data?.foto ? (
                  <img src={`http://127.0.0.1:8000/storage/${data?.foto}`} alt={`Foto ${data?.id_user}`} className="w-[330px] h-auto rounded-lg" />
              ): <h3 className="text-[16px] font-medium">Tidak ada Foto</h3>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[15px]">
              <div className="flex flex-col gap-1">
                <label className="text-[16px] font-medium">feedback</label>
                {feedback ? (
                    <div className="border rounded-lg px-3 py-2 text-[16px] outline-none h-[90px] overflow-auto">
                      {feedback.keterangan}
                    </div>
                  ) : (
                    <textarea
                      name="feedback"
                      value={form.feedback}
                      onChange={handleChange}
                      placeholder="Belum ada feedback. Tulis di sini..."
                      className="border rounded-lg px-3 py-2 text-[16px] outline-none"
                    />
                  )}
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[16px] font-medium">Status</label>
                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    disabled={data?.status === "Completed" || data?.status === "Rejected" || isCatLoading}
                    className="border rounded-lg px-3 py-2 text-[16px] outline-none"
                    >
                    <option value="">Semua Status</option>
                    {data?.status !== 'Pending' ? null : <option value="Pending">Pending</option> }
                    <option value="InProgress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-2">

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-200"
            >
              Cancel
            </button>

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
"use client";

import { useState, useRef } from "react";
import { Upload, Loader2, X, Link as LinkIcon } from "lucide-react";

export default function ImageUploader({ value, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState("");
  const [drag, setDrag] = useState(false);
  const inputRef = useRef(null);

  async function upload(file) {
    if (!file) return;
    setUploading(true);
    setErr("");
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Yuklab bo'lmadi");
      onChange(data.url);
    } catch (e) {
      setErr(e.message);
    }
    setUploading(false);
  }

  return (
    <div className="space-y-2">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          upload(e.dataTransfer.files?.[0]);
        }}
        className={`relative flex items-center gap-3 rounded-2xl border-2 border-dashed p-3 transition ${
          drag ? "border-brand-500 bg-brand-500/5" : "border-app"
        }`}
      >
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border bg-gradient-to-br from-brand-50 to-accent-50">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center text-2xl">🖼️</div>
          )}
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="absolute right-0.5 top-0.5 grid h-5 w-5 place-items-center rounded-full bg-black/70 text-white"
            >
              <X size={11} />
            </button>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-2 rounded-xl brand-gradient px-3.5 py-2 text-sm font-semibold text-white transition hover:scale-[1.03] disabled:opacity-60"
          >
            {uploading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
            {uploading ? "Yuklanmoqda..." : "Rasm yuklash"}
          </button>
          <p className="mt-1 text-[11px] text-soft">yoki bu yerga torting · JPG/PNG/WebP · 6MB</p>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => upload(e.target.files?.[0])}
        />
      </div>

      <div className="flex items-center gap-2 rounded-xl border px-3 py-2">
        <LinkIcon size={14} className="shrink-0 text-soft" />
        <input
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="yoki rasm havolasi (URL)"
          className="w-full bg-transparent text-xs outline-none placeholder:text-soft/60"
        />
      </div>

      {err && <p className="text-xs font-medium text-red-500">{err}</p>}
    </div>
  );
}

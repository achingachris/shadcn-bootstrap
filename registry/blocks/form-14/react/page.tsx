"use client";

import { useEffect, useRef, useState } from "react";
import { FileIcon, Upload, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

import styles from "./page.module.css";

type UploadItem = {
  id: string;
  name: string;
  size: string;
  progress: number;
};

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function Page() {
  const [items, setItems] = useState<UploadItem[]>([]);
  const [active, setActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const pending = items.filter((item) => item.progress < 100);
    if (!pending.length) return;
    const timer = window.setInterval(() => {
      setItems((prev) =>
        prev.map((item) =>
          item.progress >= 100 ? item : { ...item, progress: Math.min(100, item.progress + 12) },
        ),
      );
    }, 280);
    return () => window.clearInterval(timer);
  }, [items]);

  const addFiles = (files: FileList | null) => {
    if (!files?.length) return;
    const next = Array.from(files).map((file, index) => ({
      id: `${file.name}-${Date.now()}-${index}`,
      name: file.name,
      size: formatSize(file.size),
      progress: 8,
    }));
    setItems((prev) => [...next, ...prev]);
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "36rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Upload files
        </h1>
        <p className="fg-3 mb-0">Drop files here or browse. Progress fills per file.</p>
      </header>

      <div
        className={`${styles.dropzone} ${active ? styles.dropzoneActive : ""}`}
        onDragEnter={(e) => {
          e.preventDefault();
          setActive(true);
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={() => setActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setActive(false);
          addFiles(e.dataTransfer.files);
        }}
      >
        <Upload size={20} className="mb-3" aria-hidden="true" />
        <p className="mb-2 fw-medium">Drop files to upload</p>
        <p className="small fg-3 mb-3">PNG, JPG, PDF up to 10 MB</p>
        <Button type="button" variant="outline" onClick={() => inputRef.current?.click()}>
          Browse files
        </Button>
        <input
          ref={inputRef}
          type="file"
          className="d-none"
          accept="image/png,image/jpeg,application/pdf"
          multiple
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {items.length > 0 ? (
        <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
          {items.map((item) => (
            <li key={item.id} className="border p-3" style={{ borderRadius: "var(--radius)" }}>
              <div className="d-flex align-items-start gap-3 mb-2">
                <FileIcon size={16} className="mt-1 fg-3" aria-hidden="true" />
                <div className="flex-grow-1">
                  <p className="mb-0 fw-medium text-truncate">{item.name}</p>
                  <p className="small fg-3 mb-0">
                    {item.size} · {item.progress >= 100 ? "Complete" : `${item.progress}%`}
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => setItems((prev) => prev.filter((f) => f.id !== item.id))}
                >
                  <X size={14} aria-hidden="true" />
                </Button>
              </div>
              <Progress value={item.progress} aria-label={`${item.name} upload progress`} />
            </li>
          ))}
        </ul>
      ) : null}
    </main>
  );
}

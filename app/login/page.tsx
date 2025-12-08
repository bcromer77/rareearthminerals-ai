"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function VaultUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);

    // simulate an upload delay
    setTimeout(() => {
      setUploading(false);
      setUploaded(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0C0F14] text-white flex items-center justify-center px-4">
      <div className="max-w-xl w-full space-y-8">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Your Secure Evidence Vault
          </h1>
          <p className="mt-3 text-sm text-gray-400 leading-relaxed">
            Protected. Private. Under your control.<br />
            Nothing you upload is shared or analysed without your permission.
          </p>
        </motion.div>

        {/* UPLOAD CARD */}
        <motion.form
          onSubmit={handleUpload}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="bg-[#13171F] rounded-xl border border-gray-800 p-8 shadow-xl space-y-6"
        >
          {/* Dropzone */}
          {!uploaded && (
            <label className="flex flex-col items-center justify-center w-full h-40 rounded-lg border border-gray-700 hover:border-gray-500 transition-all cursor-pointer bg-[#0F131A]">
              <div className="flex flex-col items-center">
                <span className="text-gray-300 mb-1 text-sm">
                  Drag your document here
                </span>
                <span className="text-gray-500 text-xs">
                  or click to browse your computer
                </span>
              </div>
              <input
                type="file"
                className="hidden"
                onChange={(e) => {
                  setFile(e.target.files ? e.target.files[0] : null);
                  setUploaded(false);
                }}
              />
            </label>
          )}

          {/* Selected File */}
          {file && !uploaded && (
            <div className="text-sm text-gray-300 bg-[#0F131A] border border-gray-700 rounded-md p-3">
              Selected: <span className="text-emerald-400">{file.name}</span>
            </div>
          )}

          {/* Upload Button */}
          {!uploaded && (
            <button
              type="submit"
              disabled={!file || uploading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all py-3 rounded-lg font-medium text-black"
            >
              {uploading ? "Securing…" : "Secure Upload"}
            </button>
          )}

          {/* Security Microcopy */}
          {!uploaded && (
            <p className="text-xs text-gray-500 text-center">
              Private by default. You decide who can view this.
            </p>
          )}

          {/* Upload Success */}
          {uploaded && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-center space-y-4"
            >
              <p className="text-emerald-400 text-lg font-medium">
                Document secured.
              </p>
              <p className="text-gray-400 text-sm">
                "{file?.name}" has been added to your vault.<br />
                Only you — and those you explicitly approve — can access it.
              </p>

              <div className="flex flex-col gap-3 mt-6">
                <button
                  onClick={() => {
                    setUploaded(false);
                    setFile(null);
                  }}
                  className="w-full bg-[#0F131A] border border-gray-700 hover:border-gray-500 py-3 rounded-lg transition"
                >
                  Add another document
                </button>

                <button
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-black py-3 rounded-lg transition"
                >
                  View in My Vault
                </button>
              </div>
            </motion.div>
          )}
        </motion.form>

      </div>
    </div>
  );
}

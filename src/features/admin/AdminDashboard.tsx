"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RefreshCw, Trash2, Upload, UserPlus } from "lucide-react";
import { useState } from "react";
import type { AdminListItem } from "@/app/api/admin/admins/route";
import type { Enquiry, ImageType, Project, RoomType } from "@/types/database";

const MAX_IMAGES = 8;
const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB max for fast loading

interface AdminDashboardProps {
  currentUserId: string;
  staffEmail: string;
  initialEnquiries: Enquiry[];
  initialUploadedProjects: Project[];
  initialAdmins: AdminListItem[];
}

type TabKey = "leads" | "images" | "admins";

const ROOM_TYPES: RoomType[] = [
  "Living & Dining",
  "Modular Kitchen",
  "Bedroom",
  "Balcony",
  "Commercial",
  "Full Home",
];

export function AdminDashboard({
  currentUserId,
  staffEmail,
  initialEnquiries,
  initialUploadedProjects,
  initialAdmins,
}: AdminDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("leads");

  // Leads state (no status column)
  const [leads] = useState<Enquiry[]>(initialEnquiries);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Images state (includes all website images; supports >5MB uploads, max 8)
  const [projects, setProjects] = useState<Project[]>(initialUploadedProjects);
  const [imgFile, setImgFile] = useState<File | null>(null);
  const [imgTitle, setImgTitle] = useState("");
  const [imgRoomType, setImgRoomType] = useState<RoomType>("Living & Dining");
  const [imgLocation, setImgLocation] = useState("Thane");
  const [imgAltText, setImgAltText] = useState("");
  const [imgType, setImgType] = useState<ImageType>("completed_work");
  const [imgUploading, setImgUploading] = useState(false);
  const [imgMessage, setImgMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Admins state
  const [admins, setAdmins] = useState<AdminListItem[]>(initialAdmins);
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [adminBusy, setAdminBusy] = useState(false);
  const [adminMessage, setAdminMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const imageCount = projects.length;
  const atImageLimit = imageCount >= MAX_IMAGES;

  async function handleSignOut() {
    await fetch("/api/admin/login", { method: "DELETE" }).catch(() => {});
    router.push("/admin/login");
  }

  function validateFile(file: File | null): string | null {
    if (!file) return "Please choose an image file.";
    if (!file.type.startsWith("image/")) return "Only image files (JPG, PNG, WebP) are allowed.";
    if (file.size > MAX_FILE_BYTES) return "Image must be 2 MB or smaller.";
    return null;
  }

  async function uploadDirectToStorage(file: File): Promise<string> {
    const signRes = await fetch(
      `/api/admin/images?fileName=${encodeURIComponent(file.name)}&fileSize=${file.size}`
    );
    const signData = (await signRes.json()) as {
      signedUrl?: string;
      publicUrl?: string;
      error?: string;
    };
    if (!signRes.ok || !signData.signedUrl || !signData.publicUrl) {
      throw new Error(signData.error ?? "Could not prepare upload.");
    }

    const putRes = await fetch(signData.signedUrl, {
      method: "PUT",
      headers: { "Content-Type": file.type || "application/octet-stream" },
      body: file,
    });
    if (!putRes.ok) {
      throw new Error("Direct storage upload failed.");
    }

    return signData.publicUrl;
  }

  async function handleImageUpload(e: React.FormEvent) {
    e.preventDefault();
    setImgMessage(null);

    if (atImageLimit) {
      setImgMessage({
        type: "err",
        text: `Maximum of ${MAX_IMAGES} images reached. Replace or delete an existing image first.`,
      });
      return;
    }

    const fileError = validateFile(imgFile);
    if (fileError || !imgFile) {
      setImgMessage({ type: "err", text: fileError ?? "Invalid file." });
      return;
    }

    setImgUploading(true);
    try {
      const publicUrl = await uploadDirectToStorage(imgFile);

      const res = await fetch("/api/admin/images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          publicUrl,
          title: imgTitle,
          roomType: imgRoomType,
          locationArea: imgLocation,
          altText: imgAltText || imgTitle,
          imageType: imgType,
        }),
      });

      const payload = (await res.json()) as { project?: Project; error?: string };
      if (!res.ok || !payload.project) {
        setImgMessage({ type: "err", text: payload.error ?? "Upload failed." });
        return;
      }

      setProjects((prev) => [payload.project!, ...prev]);
      setImgFile(null);
      setImgTitle("");
      setImgAltText("");
      setImgMessage({ type: "ok", text: "Image added to the website." });
    } catch (err) {
      setImgMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Network error while uploading image.",
      });
    } finally {
      setImgUploading(false);
    }
  }

  async function handleReplaceImage(
    projectId: string,
    imageId: string,
    oldStoragePath: string,
    file: File | null
  ) {
    setImgMessage(null);
    const fileError = validateFile(file);
    if (fileError || !file) {
      setImgMessage({ type: "err", text: fileError ?? "Invalid replacement file." });
      return;
    }

    setBusyId(imageId);
    try {
      const publicUrl = await uploadDirectToStorage(file);

      const res = await fetch("/api/admin/images", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId,
          imageId,
          oldStoragePath,
          publicUrl,
        }),
      });
      const payload = (await res.json()) as {
        publicUrl?: string;
        projectId?: string;
        imageId?: string;
        error?: string;
      };
      if (!res.ok || !payload.publicUrl) {
        setImgMessage({ type: "err", text: payload.error ?? "Replace failed." });
        return;
      }

      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectId
            ? {
                ...p,
                id: payload.projectId ?? p.id,
                images: p.images.map((img) =>
                  img.id === imageId
                    ? {
                        ...img,
                        id: payload.imageId ?? img.id,
                        project_id: payload.projectId ?? img.project_id,
                        storage_path: payload.publicUrl!,
                      }
                    : img
                ),
              }
            : p
        )
      );
      setImgMessage({ type: "ok", text: "Website image replaced." });
    } catch (err) {
      setImgMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Network error while replacing image.",
      });
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteImage(projectId: string, imageId: string, storagePath: string) {
    const previous = projects;
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    setImgMessage(null);

    try {
      const res = await fetch("/api/admin/images", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, imageId, storagePath }),
      });
      if (!res.ok) {
        setProjects(previous);
        setImgMessage({ type: "err", text: "Could not delete image." });
        return;
      }
      setImgMessage({ type: "ok", text: "Image deleted from website." });
    } catch {
      setProjects(previous);
      setImgMessage({ type: "err", text: "Network error while deleting image." });
    }
  }

  async function handleAddAdmin(e: React.FormEvent) {
    e.preventDefault();
    setAdminMessage(null);
    setAdminBusy(true);
    try {
      const res = await fetch("/api/admin/admins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: newAdminEmail,
          password: newAdminPassword,
        }),
      });
      const payload = (await res.json()) as { admin?: AdminListItem; error?: string };
      if (!res.ok || !payload.admin) {
        setAdminMessage({ type: "err", text: payload.error ?? "Could not add admin." });
        return;
      }
      setAdmins((prev) => [...prev, payload.admin!]);
      setNewAdminEmail("");
      setNewAdminPassword("");
      setAdminMessage({ type: "ok", text: `Added ${payload.admin.email} as admin.` });
    } catch {
      setAdminMessage({ type: "err", text: "Network error while adding admin." });
    } finally {
      setAdminBusy(false);
    }
  }

  async function handleDeleteAdmin(userId: string, email: string) {
    const previous = admins;
    setAdmins((prev) => prev.filter((a) => a.user_id !== userId));
    setAdminMessage(null);

    try {
      const res = await fetch("/api/admin/admins", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const payload = (await res.json()) as { error?: string };
      if (!res.ok) {
        setAdmins(previous);
        setAdminMessage({ type: "err", text: payload.error ?? "Could not delete admin." });
        return;
      }
      setAdminMessage({ type: "ok", text: `Removed admin ${email}.` });
    } catch {
      setAdmins(previous);
      setAdminMessage({ type: "err", text: "Network error while deleting admin." });
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-deep-brass">Staff admin</p>
          <h1 className="mt-1 font-heading text-3xl text-ink">Suvidha Admin Panel</h1>
          <p className="mt-1 text-sm text-ink/70">Signed in as {staffEmail}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center border border-hairline px-4 text-sm font-medium text-ink hover:border-brass"
          >
            Back to Home
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex min-h-[44px] items-center bg-ink px-4 text-sm font-medium text-white hover:bg-walnut"
          >
            Sign out
          </button>
        </div>
      </div>

      {/* 3 tabs: Leads, Images, Admins */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-hairline pb-4">
        {(
          [
            ["leads", `Leads (${leads.length})`],
            ["images", `Images (${imageCount}/${MAX_IMAGES})`],
            ["admins", `Admins (${admins.length})`],
          ] as Array<[TabKey, string]>
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`min-h-[44px] border px-4 text-sm font-medium ${
              tab === key
                ? "border-ink bg-ink text-white"
                : "border-hairline bg-white text-ink hover:border-brass"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 1. Leads Tab (no status column) */}
      {tab === "leads" && (
        <div className="mt-6">
          {leads.length === 0 ? (
            <p className="border border-hairline bg-linen p-6 text-sm text-ink/75">
              No leads submitted yet.
            </p>
          ) : (
            <>
              <div className="space-y-4 md:hidden">
                {leads.map((item) => (
                  <div key={item.id} className="space-y-2 border border-hairline bg-white p-4 text-sm">
                    <p className="font-medium text-ink">{item.name}</p>
                    <p>
                      <span className="text-ink/60">Phone no: </span>
                      <span className="text-deep-brass">{item.phone}</span>
                    </p>
                    <p>
                      <span className="text-ink/60">Email ID: </span>
                      <span>{item.email || "—"}</span>
                    </p>
                    <p>
                      <span className="text-ink/60">Project details: </span>
                      <span>
                        {[item.service, item.message].filter(Boolean).join(" — ") || "—"}
                      </span>
                    </p>
                    <p>
                      <span className="text-ink/60">Date: </span>
                      <span>{new Date(item.created_at).toLocaleDateString("en-IN")}</span>
                    </p>
                  </div>
                ))}
              </div>

              <div className="hidden overflow-x-auto border border-hairline md:block">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-hairline bg-linen text-xs uppercase tracking-wider text-ink">
                    <tr>
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Phone no</th>
                      <th className="px-4 py-3">Email ID</th>
                      <th className="px-4 py-3">Project details</th>
                      <th className="px-4 py-3">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    {leads.map((item) => (
                      <tr key={item.id}>
                        <td className="px-4 py-3 font-medium text-ink">{item.name}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-deep-brass">
                          {item.phone}
                        </td>
                        <td className="px-4 py-3 text-ink/80">{item.email || "—"}</td>
                        <td className="max-w-md px-4 py-3 text-ink/80">
                          {[item.service, item.message].filter(Boolean).join(" — ") || "—"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-xs text-ink/70">
                          {new Date(item.created_at).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}

      {/* 2. Images Tab (max 8 images, any size including >5MB, Add / Replace / Delete) */}
      {tab === "images" && (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleImageUpload}
            className="space-y-4 border border-hairline bg-white p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-heading text-2xl text-ink">
                <Upload className="h-5 w-5 text-deep-brass" aria-hidden="true" />
                <span>Add image</span>
              </h2>
              <span className="border border-hairline bg-linen px-2.5 py-1 text-xs font-medium text-ink">
                {imageCount} / {MAX_IMAGES} used
              </span>
            </div>
            <p className="text-sm text-ink/75">
              Maximum {MAX_IMAGES} images on the website, up to 2 MB each for fast loading.
            </p>

            <div>
              <label htmlFor="img-file" className="block text-sm font-medium text-ink">
                Image file (max 2 MB) *
              </label>
              <input
                id="img-file"
                type="file"
                accept="image/*"
                disabled={atImageLimit}
                onChange={(e) => setImgFile(e.target.files?.[0] ?? null)}
                className="mt-1.5 block w-full border border-hairline bg-linen/50 p-2 text-sm disabled:opacity-50"
              />
            </div>

            <div>
              <label htmlFor="img-title" className="block text-sm font-medium text-ink">
                Title *
              </label>
              <input
                id="img-title"
                type="text"
                required
                disabled={atImageLimit}
                placeholder="e.g. 2 BHK Modular Kitchen in Khopat"
                value={imgTitle}
                onChange={(e) => setImgTitle(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full border border-hairline px-3.5 text-sm disabled:opacity-50"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="img-room" className="block text-sm font-medium text-ink">
                  Room type
                </label>
                <select
                  id="img-room"
                  disabled={atImageLimit}
                  value={imgRoomType}
                  onChange={(e) => setImgRoomType(e.target.value as RoomType)}
                  className="mt-1.5 min-h-[44px] w-full border border-hairline bg-white px-3 text-sm disabled:opacity-50"
                >
                  {ROOM_TYPES.map((rt) => (
                    <option key={rt} value={rt}>
                      {rt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="img-type" className="block text-sm font-medium text-ink">
                  Image label
                </label>
                <select
                  id="img-type"
                  disabled={atImageLimit}
                  value={imgType}
                  onChange={(e) => setImgType(e.target.value as ImageType)}
                  className="mt-1.5 min-h-[44px] w-full border border-hairline bg-white px-3 text-sm disabled:opacity-50"
                >
                  <option value="completed_work">Completed work</option>
                  <option value="3d_design">3D design</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="img-location" className="block text-sm font-medium text-ink">
                Location
              </label>
              <input
                id="img-location"
                type="text"
                disabled={atImageLimit}
                value={imgLocation}
                onChange={(e) => setImgLocation(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full border border-hairline px-3.5 text-sm disabled:opacity-50"
              />
            </div>

            <div>
              <label htmlFor="img-alt" className="block text-sm font-medium text-ink">
                Description / Alt text
              </label>
              <input
                id="img-alt"
                type="text"
                disabled={atImageLimit}
                placeholder="Brief description of the room"
                value={imgAltText}
                onChange={(e) => setImgAltText(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full border border-hairline px-3.5 text-sm disabled:opacity-50"
              />
            </div>

            {imgMessage && (
              <p
                className={`border px-3 py-2 text-sm ${
                  imgMessage.type === "ok"
                    ? "border-brass bg-linen text-ink"
                    : "border-red-300 bg-red-50 text-red-800"
                }`}
              >
                {imgMessage.text}
              </p>
            )}

            <button
              type="submit"
              disabled={imgUploading || atImageLimit}
              className="min-h-[44px] w-full bg-brass px-5 text-sm font-medium text-ink hover:bg-sandstone disabled:opacity-50"
            >
              {atImageLimit
                ? `Limit reached (${MAX_IMAGES}/${MAX_IMAGES}) — replace or delete`
                : imgUploading
                  ? "Uploading..."
                  : "Upload image"}
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-heading text-2xl text-ink">Website images</h2>
            {projects.length === 0 ? (
              <p className="border border-hairline bg-linen p-6 text-sm text-ink/75">
                No images on the website yet. Use the form on the left to add up to {MAX_IMAGES} images.
              </p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {projects.map((project) => {
                  const img = project.images[0];
                  if (!img) return null;
                  const isBusy = busyId === img.id;
                  return (
                    <div key={project.id} className="border border-hairline bg-white">
                      <div className="relative aspect-[16/10] w-full bg-linen">
                        <Image
                          src={img.storage_path}
                          alt={img.alt_text}
                          fill
                          quality={65}
                          loading="lazy"
                          sizes="(max-width: 768px) 100vw, 320px"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <p className="truncate font-medium text-ink">{project.title}</p>
                        <p className="text-xs text-deep-brass">
                          {project.room_type} ·{" "}
                          {img.image_type === "3d_design" ? "3D design" : "Completed work"}
                        </p>
                        <div className="mt-3 flex gap-2">
                          <label className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 border border-hairline bg-linen px-3 text-xs font-medium text-ink hover:border-brass">
                            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{isBusy ? "Replacing..." : "Replace"}</span>
                            <input
                              type="file"
                              accept="image/*"
                              disabled={isBusy}
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0] ?? null;
                                e.target.value = "";
                                if (file) {
                                  handleReplaceImage(project.id, img.id, img.storage_path, file);
                                }
                              }}
                            />
                          </label>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              handleDeleteImage(project.id, img.id, img.storage_path)
                            }
                            aria-label={`Delete ${project.title}`}
                            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border border-hairline px-3 text-xs font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Admins Tab (no role field) */}
      {tab === "admins" && (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleAddAdmin}
            className="space-y-4 border border-hairline bg-white p-6 lg:col-span-5"
          >
            <h2 className="flex items-center gap-2 font-heading text-2xl text-ink">
              <UserPlus className="h-5 w-5 text-deep-brass" aria-hidden="true" />
              <span>Add new admin</span>
            </h2>

            <div>
              <label htmlFor="new-admin-email" className="block text-sm font-medium text-ink">
                Email *
              </label>
              <input
                id="new-admin-email"
                type="email"
                required
                placeholder="staff@suvidhainteriors.com"
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full border border-hairline px-3.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="new-admin-password" className="block text-sm font-medium text-ink">
                Password (min 8 characters) *
              </label>
              <input
                id="new-admin-password"
                type="password"
                required
                minLength={8}
                value={newAdminPassword}
                onChange={(e) => setNewAdminPassword(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full border border-hairline px-3.5 text-sm"
              />
            </div>

            {adminMessage && (
              <p
                className={`border px-3 py-2 text-sm ${
                  adminMessage.type === "ok"
                    ? "border-brass bg-linen text-ink"
                    : "border-red-300 bg-red-50 text-red-800"
                }`}
              >
                {adminMessage.text}
              </p>
            )}

            <button
              type="submit"
              disabled={adminBusy}
              className="min-h-[44px] w-full bg-brass px-5 text-sm font-medium text-ink hover:bg-sandstone disabled:opacity-60"
            >
              {adminBusy ? "Adding..." : "Add admin"}
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-heading text-2xl text-ink">Current admins</h2>
            <div className="divide-y divide-hairline border border-hairline bg-white">
              {admins.map((admin) => {
                const isSelf = admin.user_id === currentUserId;
                return (
                  <div
                    key={admin.user_id}
                    className="flex items-center justify-between gap-4 p-4"
                  >
                    <p className="truncate font-medium text-ink">
                      {admin.email} {isSelf && <span className="text-xs text-deep-brass">(You)</span>}
                    </p>
                    <button
                      type="button"
                      disabled={isSelf}
                      onClick={() => handleDeleteAdmin(admin.user_id, admin.email)}
                      title={isSelf ? "You cannot delete your own account" : "Delete admin"}
                      className="inline-flex min-h-[40px] items-center gap-1.5 border border-hairline px-3 text-xs font-medium text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

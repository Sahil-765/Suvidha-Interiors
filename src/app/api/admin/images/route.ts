import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { SEED_PROJECTS } from "@/data/site-data";
import { getAdminSession } from "@/features/admin/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const BUCKET = "project-images";
const MAX_IMAGES = 8;
const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB max

const VALID_ROOM_TYPES = new Set([
  "Living & Dining",
  "Modular Kitchen",
  "Bedroom",
  "Balcony",
  "Commercial",
  "Full Home",
]);

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function revalidatePublicSite() {
  revalidateTag("projects", "max");
  revalidatePath("/");
  revalidatePath("/portfolio");
}

/**
 * GET /api/admin/images?fileName=photo.jpg
 * Returns a direct-to-Supabase signed upload URL so large (>5 MB) images upload in 1 hop.
 */
export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const adminClient = createSupabaseAdminClient();
  if (!adminClient) {
    return NextResponse.json({ error: "Supabase service key not configured" }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const fileName = searchParams.get("fileName") ?? "image.jpg";
  const fileSize = Number(searchParams.get("fileSize") ?? 0);
  if (fileSize > MAX_FILE_BYTES) {
    return NextResponse.json(
      { error: "Image must be 2 MB or smaller." },
      { status: 400 }
    );
  }
  const ext = fileName.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const objectPath = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  let { data, error } = await adminClient.storage
    .from(BUCKET)
    .createSignedUploadUrl(objectPath);

  if (error && error.message.toLowerCase().includes("bucket")) {
    await adminClient.storage.createBucket(BUCKET, { public: true });
    const retry = await adminClient.storage.from(BUCKET).createSignedUploadUrl(objectPath);
    data = retry.data;
    error = retry.error;
  }

  if (error || !data) {
    return NextResponse.json(
      { error: error?.message ?? "Failed to create upload URL" },
      { status: 500 }
    );
  }

  const {
    data: { publicUrl },
  } = adminClient.storage.from(BUCKET).getPublicUrl(objectPath);

  return NextResponse.json({
    signedUrl: data.signedUrl,
    publicUrl,
  });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const adminClient = createSupabaseAdminClient();
  if (!adminClient) {
    return NextResponse.json({ error: "Supabase service key not configured" }, { status: 500 });
  }

  const body = (await request.json().catch(() => null)) as {
    publicUrl?: string;
    title?: string;
    roomType?: string;
    locationArea?: string;
    altText?: string;
    imageType?: string;
  } | null;

  if (!body?.publicUrl) {
    return NextResponse.json({ error: "Missing uploaded image URL." }, { status: 400 });
  }

  const title = String(body.title ?? "").trim();
  const roomType = String(body.roomType ?? "Living & Dining").trim();
  const locationArea = String(body.locationArea ?? "Thane").trim();
  const altText = String(body.altText ?? "").trim() || title;
  const imageType = String(body.imageType ?? "completed_work").trim();

  if (title.length < 2) {
    return NextResponse.json({ error: "Please enter a project / image title." }, { status: 400 });
  }
  if (!VALID_ROOM_TYPES.has(roomType)) {
    return NextResponse.json({ error: "Invalid room type." }, { status: 400 });
  }
  if (imageType !== "completed_work" && imageType !== "3d_design") {
    return NextResponse.json({ error: "Invalid image label." }, { status: 400 });
  }

  const { data: existingProjects } = await adminClient.from("projects").select("slug");
  const dbSlugs = new Set((existingProjects ?? []).map((p) => p.slug));
  const remainingSeedCount = SEED_PROJECTS.filter((p) => !dbSlugs.has(p.slug)).length;
  const totalCount = (existingProjects?.length ?? 0) + remainingSeedCount;

  if (totalCount >= MAX_IMAGES) {
    return NextResponse.json(
      { error: `Maximum of ${MAX_IMAGES} images reached. Replace or delete an existing image first.` },
      { status: 400 }
    );
  }

  const slug = `${slugify(title) || "project"}-${Date.now().toString().slice(-5)}`;
  const { data: project, error: projectErr } = await adminClient
    .from("projects")
    .insert({
      title,
      slug,
      room_type: roomType,
      location_area: locationArea || "Thane",
      scope: `${roomType} interior work`,
      materials: [],
      timeline: "Custom",
      summary: altText,
      featured: true,
      published: true,
    })
    .select("*")
    .single();

  if (projectErr || !project) {
    return NextResponse.json(
      { error: projectErr?.message ?? "Failed to create project record" },
      { status: 500 }
    );
  }

  const { data: imageRow, error: imgErr } = await adminClient
    .from("project_images")
    .insert({
      project_id: project.id,
      storage_path: body.publicUrl,
      alt_text: altText,
      image_type: imageType,
      sort_order: 1,
    })
    .select("*")
    .single();

  if (imgErr || !imageRow) {
    return NextResponse.json(
      { error: imgErr?.message ?? "Failed to save image record" },
      { status: 500 }
    );
  }

  revalidatePublicSite();

  return NextResponse.json(
    {
      project: {
        ...project,
        images: [imageRow],
      },
    },
    { status: 201 }
  );
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const adminClient = createSupabaseAdminClient();
  if (!adminClient) {
    return NextResponse.json({ error: "Supabase service key not configured" }, { status: 500 });
  }

  const body = (await request.json().catch(() => null)) as {
    projectId?: string;
    imageId?: string;
    oldStoragePath?: string;
    publicUrl?: string;
  } | null;

  if (!body?.projectId || !body?.imageId || !body?.publicUrl) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const seedProject = SEED_PROJECTS.find((p) => p.id === body.projectId);
  if (seedProject) {
    const { data: createdProject, error: projErr } = await adminClient
      .from("projects")
      .upsert(
        {
          title: seedProject.title,
          slug: seedProject.slug,
          room_type: seedProject.room_type,
          location_area: seedProject.location_area,
          scope: seedProject.scope,
          materials: seedProject.materials,
          timeline: seedProject.timeline,
          summary: seedProject.summary,
          featured: seedProject.featured,
          published: true,
        },
        { onConflict: "slug" }
      )
      .select("*")
      .single();

    if (projErr || !createdProject) {
      return NextResponse.json(
        { error: projErr?.message ?? "Failed to persist project" },
        { status: 500 }
      );
    }

    const oldSeedImg = seedProject.images[0];
    const { data: newImg, error: imgErr } = await adminClient
      .from("project_images")
      .insert({
        project_id: createdProject.id,
        storage_path: body.publicUrl,
        alt_text: oldSeedImg?.alt_text ?? seedProject.title,
        image_type: oldSeedImg?.image_type ?? "completed_work",
        sort_order: 1,
      })
      .select("*")
      .single();

    if (imgErr || !newImg) {
      return NextResponse.json(
        { error: imgErr?.message ?? "Failed to save replacement image" },
        { status: 500 }
      );
    }

    revalidatePublicSite();
    return NextResponse.json({
      publicUrl: body.publicUrl,
      projectId: createdProject.id,
      imageId: newImg.id,
    });
  }

  const { error: updateErr } = await adminClient
    .from("project_images")
    .update({ storage_path: body.publicUrl })
    .eq("id", body.imageId);

  if (updateErr) {
    return NextResponse.json({ error: updateErr.message }, { status: 500 });
  }

  if (
    body.oldStoragePath &&
    body.oldStoragePath.includes(`/storage/v1/object/public/${BUCKET}/`)
  ) {
    const oldObject = body.oldStoragePath.split(`/storage/v1/object/public/${BUCKET}/`)[1];
    if (oldObject) {
      await adminClient.storage.from(BUCKET).remove([oldObject]).catch(() => {});
    }
  }

  revalidatePublicSite();
  return NextResponse.json({
    publicUrl: body.publicUrl,
    projectId: body.projectId,
    imageId: body.imageId,
  });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    imageId?: string;
    projectId?: string;
    storagePath?: string;
  } | null;

  if (!body?.imageId || !body?.projectId) {
    return NextResponse.json({ error: "Missing imageId or projectId" }, { status: 400 });
  }

  const adminClient = createSupabaseAdminClient();
  if (!adminClient) {
    return NextResponse.json({ error: "Supabase service key not configured" }, { status: 500 });
  }

  const seedProject = SEED_PROJECTS.find((p) => p.id === body.projectId);
  if (seedProject) {
    await adminClient.from("projects").upsert(
      {
        title: seedProject.title,
        slug: seedProject.slug,
        room_type: seedProject.room_type,
        location_area: seedProject.location_area,
        scope: seedProject.scope,
        materials: seedProject.materials,
        timeline: seedProject.timeline,
        summary: seedProject.summary,
        featured: false,
        published: false,
      },
      { onConflict: "slug" }
    );
    revalidatePublicSite();
    return NextResponse.json({ ok: true });
  }

  const { error: delImgErr } = await adminClient
    .from("project_images")
    .delete()
    .eq("id", body.imageId);

  if (delImgErr) {
    return NextResponse.json({ error: delImgErr.message }, { status: 500 });
  }

  if (body.storagePath && body.storagePath.includes(`/storage/v1/object/public/${BUCKET}/`)) {
    const objectName = body.storagePath.split(`/storage/v1/object/public/${BUCKET}/`)[1];
    if (objectName) {
      await adminClient.storage.from(BUCKET).remove([objectName]).catch(() => {});
    }
  }

  const { count } = await adminClient
    .from("project_images")
    .select("id", { count: "exact", head: true })
    .eq("project_id", body.projectId);

  if (count === 0) {
    await adminClient.from("projects").delete().eq("id", body.projectId);
  }

  revalidatePublicSite();
  return NextResponse.json({ ok: true });
}

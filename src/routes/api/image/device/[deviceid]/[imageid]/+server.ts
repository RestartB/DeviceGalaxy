import { existsSync } from 'fs';
import { readFile } from 'fs/promises';
import { join } from 'path';

import { db } from '#lib/server/db/index.ts';
import { eq, and } from 'drizzle-orm';
import { userDevices, shares } from '#lib/server/db/schema.ts';

import { DATA_PATH } from '$app/env/private';

export async function GET({ locals, url, params }) {
  // Get share ID
  const shareId = url.searchParams.get('share');

  if (!locals.user && !shareId) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const deviceId = params.deviceid;
  if (!deviceId) {
    return Response.json({ message: 'Device ID is required' }, { status: 400 });
  }

  const imageId = params.imageid;
  if (!imageId) {
    return Response.json({ message: 'Image ID is required' }, { status: 400 });
  }

  let device;
  if (shareId) {
    // Get share
    const share = await db.select().from(shares).where(eq(shares.id, shareId)).get();

    if (!share) {
      return Response.json({ error: 'Share not found' }, { status: 404 });
    }

    if (share.type !== 0 && share.sharedDevice !== parseInt(deviceId)) {
      return Response.json({ error: 'Device does not match share' }, { status: 401 });
    }

    device = await db
      .select()
      .from(userDevices)
      .where(and(eq(userDevices.id, parseInt(deviceId)), eq(userDevices.userId, share.userId)))
      .get();
  } else if (locals.user) {
    device = await db
      .select()
      .from(userDevices)
      .where(and(eq(userDevices.id, parseInt(deviceId)), eq(userDevices.userId, locals.user.id)))
      .get();
  }

  if (!device) {
    return Response.json({ error: 'Device not found' }, { status: 404 });
  }

  if (
    !device.internalImages ||
    !Array.isArray(device.internalImages) ||
    device.internalImages.length === 0 ||
    !device.internalImages.includes(imageId)
  ) {
    return Response.json({ error: 'Image not found' }, { status: 404 });
  }

  // src/routes/api/image/device/[deviceid]/[imageid]/+server.ts
  const imagePath = join(DATA_PATH, 'device', deviceId, imageId + '.webp');
  if (!existsSync(imagePath)) {
    return Response.json({ error: 'Image not found' }, { status: 404 });
  }

  const imageBuffer = await readFile(imagePath);
  return new Response(imageBuffer, {
    headers: {
      'Content-Type': 'image/webp',
      'Content-Length': imageBuffer.length.toString(),
      'Cache-Control': 'private, max-age=31536000, immutable'
    }
  });
}

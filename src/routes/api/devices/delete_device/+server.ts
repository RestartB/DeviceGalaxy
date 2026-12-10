import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db/index.ts';
import { eq, and } from 'drizzle-orm';
import { userDevices, cpus, gpus, memory, storage, os, brands } from '#lib/server/db/schema.ts';

import deleteOrphans from '#lib/deleteOrphans.ts';

import { existsSync } from 'fs';
import { rm } from 'fs/promises';
import { join } from 'path';

import { DATA_PATH } from '$app/env/private';
import { deviceActionLimiter } from '#lib/server/limiters/passwordReset.ts';

export async function DELETE(event) {
  // Check if the user is authenticated
  if (!event.locals.user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (await deviceActionLimiter.isLimited(event))
    throw error(429, 'Slow down, please wait a few seconds before trying again.');

  const deviceId = event.url.searchParams.get('id');
  if (!deviceId) {
    return Response.json({ message: 'Device ID is required' }, { status: 400 });
  }

  try {
    const device = await db
      .select()
      .from(userDevices)
      .where(
        and(eq(userDevices.id, parseInt(deviceId)), eq(userDevices.userId, event.locals.user.id))
      )
      .get();

    if (!device) {
      return Response.json({ error: 'Device not found' }, { status: 404 });
    }

    await db.transaction(async (tx) => {
      if (!event.locals.user) {
        return Response.json({ error: 'Unauthorized' }, { status: 401 });
      }

      await tx.delete(userDevices).where(eq(userDevices.id, parseInt(deviceId)));

      // Check if any other devices exist for each parameter
      if (device.cpu !== null && device.cpu !== undefined) {
        await deleteOrphans(tx, cpus, device.cpu, event.locals.user.id, 'cpu');
      }

      if (device.gpu !== null && device.gpu !== undefined) {
        await deleteOrphans(tx, gpus, device.gpu, event.locals.user.id, 'gpu');
      }

      if (device.memory !== null && device.memory !== undefined) {
        await deleteOrphans(tx, memory, device.memory, event.locals.user.id, 'memory');
      }

      if (device.storage !== null && device.storage !== undefined) {
        await deleteOrphans(tx, storage, device.storage, event.locals.user.id, 'storage');
      }

      if (device.os !== null && device.os !== undefined) {
        await deleteOrphans(tx, os, device.os, event.locals.user.id, 'os');
      }

      if (device.brand !== null && device.brand !== undefined) {
        await deleteOrphans(tx, brands, device.brand, event.locals.user.id, 'brand');
      }

      // Delete device's image folder
      const deviceImagePath = join(DATA_PATH, 'device', deviceId.toString());
      if (existsSync(deviceImagePath)) {
        await rm(deviceImagePath, { recursive: true });
      }
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error('Error deleting device:', error);
    return Response.json({ error: 'Failed to delete device' }, { status: 500 });
  }
}

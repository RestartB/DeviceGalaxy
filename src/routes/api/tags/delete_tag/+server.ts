import { error } from '@sveltejs/kit';
import { db } from '#lib/server/db/index.ts';
import { eq, and, sql } from 'drizzle-orm';
import { userDevices, tags } from '#lib/server/db/schema.ts';
import { tagActionLimiter } from '#lib/server/limiters/passwordReset.ts';

export async function DELETE(event) {
  if (!event.locals.user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (await tagActionLimiter.isLimited(event))
    throw error(429, 'Slow down, please wait a few seconds before trying again.');

  const tagId = event.url.searchParams.get('id');
  if (!tagId) {
    return Response.json({ message: 'Tag ID is required' }, { status: 400 });
  }

  // Validate tagId is a number
  const tagIdInt = parseInt(tagId, 10);
  if (isNaN(tagIdInt)) {
    return Response.json({ error: 'Invalid tag ID' }, { status: 400 });
  }

  // Check the tag exists and that it belongs to the user
  const tagExists = await db
    .select()
    .from(tags)
    .where(and(eq(tags.id, tagIdInt), eq(tags.userId, event.locals.user.id)))
    .get();

  if (!tagExists) {
    return Response.json({ error: 'Tag not found' }, { status: 404 });
  }

  try {
    await db.transaction(async (tx) => {
      if (!event.locals.user) {
        return Response.json({ error: 'Unauthorized' }, { status: 401 });
      }

      // Get all devices with id
      const devicesWithTag = await tx
        .select()
        .from(userDevices)
        .where(
          and(
            eq(userDevices.userId, event.locals.user.id),
            sql`EXISTS (SELECT 1 FROM json_each(${userDevices.tags}) WHERE json_each.value = ${tagIdInt})`
          )
        )
        .all();

      for (const device of devicesWithTag) {
        if (device.tags && Array.isArray(device.tags)) {
          // Remove the tag
          const updatedTags = device.tags.filter((tag) => tag !== tagIdInt);

          // Update the device with new tags
          await tx
            .update(userDevices)
            .set({ tags: updatedTags })
            .where(eq(userDevices.id, device.id));
        }
      }

      // Delete the tag
      await tx.delete(tags).where(eq(tags.id, tagIdInt));
    });

    return Response.json({ message: 'Tag deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting tag:', error);
    return Response.json({ error: 'Failed to delete tag' }, { status: 500 });
  }
}

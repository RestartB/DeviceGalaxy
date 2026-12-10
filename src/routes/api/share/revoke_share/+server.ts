import { auth } from '#lib/server/auth.ts';
import { db } from '#lib/server/db/index.ts';
import { eq, and } from 'drizzle-orm';
import { shares } from '#lib/server/db/schema.ts';

export async function DELETE({ locals, url }) {
  if (!locals.user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const shareId = url.searchParams.get('id');
  if (!shareId) {
    return Response.json({ message: 'Share ID is required' }, { status: 400 });
  }

  // Check the share exists and that it belongs to the user
  const shareExists = await db
    .select()
    .from(shares)
    .where(
      and(eq(shares.id, shareId), eq(shares.userId, locals.user.id), eq(shares.internal, false))
    )
    .get();

  if (!shareExists) {
    return Response.json({ error: 'Share not found' }, { status: 404 });
  }

  try {
    await db
      .delete(shares)
      .where(
        and(eq(shares.id, shareId), eq(shares.userId, locals.user.id), eq(shares.internal, false))
      );

    return Response.json({ message: 'Share deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting share:', error);
    return Response.json({ error: 'Failed to delete share' }, { status: 500 });
  }
}

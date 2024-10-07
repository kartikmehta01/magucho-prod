'use server';

import { revalidateTag } from 'next/cache';

export async function refetchServerCalls(tag: string) {
  revalidateTag(tag);
}

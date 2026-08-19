import type { MemberLike, UserSummary } from '@/components/groups/types';

/**
 * Group endpoints return members either as membership rows with a nested
 * `user`, or as plain user objects. Collapse both to a plain user list.
 */
export function normalizeMembers(members: readonly MemberLike[] | null | undefined): UserSummary[] {
  if (!Array.isArray(members)) return [];
  return members
    .filter(Boolean)
    .map((member) => ('user' in member && member.user ? member.user : (member as UserSummary)));
}

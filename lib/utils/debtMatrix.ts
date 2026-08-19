import type { Expense, Settlement } from '@/components/groups/types';

/**
 * Members may be supplied as ids or as objects carrying an id, since callers
 * hold either a normalized user list or a bare list of user ids.
 */
export type MemberRef = string | { id: string };

function toId(member: MemberRef): string {
  return typeof member === 'string' ? member : member.id;
}

/**
 * Builds a matrix of who owes whom, keyed by user id.
 *
 * `matrix[a][b] > 0` means `a` owes `b` that amount; the inverse entry carries
 * the negation, so a pair's two entries always sum to zero.
 */
export default function createDebtMatrix(
  members: readonly MemberRef[],
  expenses: readonly Expense[],
  settlements: readonly Settlement[]
) {
  const DebtMatrix: { [key: string]: { [key: string]: number } } = {};

  const memberIds = (members ?? []).map(toId).filter(Boolean);

  memberIds.forEach((memberId) => {
    DebtMatrix[memberId] = {};
    memberIds.forEach((otherId) => {
      if (memberId !== otherId) {
        DebtMatrix[memberId][otherId] = 0;
      }
    });
  });

  // Process expenses to populate DebtMatrix
  (expenses ?? []).forEach((expense) => {
    const payerId = expense.paidById;
    const splits = expense.splits ?? [];
    splits.forEach((split) => {
      const debtorId = split.userId;
      const amountOwed = split.amount ?? 0;
      if (!DebtMatrix[debtorId]) {
        DebtMatrix[debtorId] = {};
      }
      if (!DebtMatrix[payerId]) {
        DebtMatrix[payerId] = {};
      }
      if (payerId !== debtorId) {
        DebtMatrix[debtorId][payerId] = (DebtMatrix[debtorId][payerId] ?? 0) + amountOwed;
        DebtMatrix[payerId][debtorId] = (DebtMatrix[payerId][debtorId] ?? 0) - amountOwed;
      }
    });
  });

  // Process settlements to update DebtMatrix
  (settlements ?? []).forEach((settle) => {
    const fromId = settle.fromUserId;
    const toId = settle.toUserId;
    const amountSettled = settle.amount ?? 0;
    if (!DebtMatrix[fromId]) DebtMatrix[fromId] = {};
    if (!DebtMatrix[toId]) DebtMatrix[toId] = {};
    DebtMatrix[fromId][toId] = (DebtMatrix[fromId][toId] ?? 0) - amountSettled;
    DebtMatrix[toId][fromId] = (DebtMatrix[toId][fromId] ?? 0) + amountSettled;
  });

  return DebtMatrix;
}

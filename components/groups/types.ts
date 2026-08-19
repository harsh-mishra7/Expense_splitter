/**
 * Shapes returned by the group-scoped API routes.
 *
 * Group endpoints select only `id`/`name`/`username` for related users, so they
 * return `UserSummary` rather than the full `User` record that `/api/auth/me`
 * and the friends endpoints return.
 */
export interface UserSummary {
  id: string;
  username: string;
  name?: string | null;
}

export interface User extends UserSummary {
  email: string;
  createdAt: string;
}

/** A membership row, as returned by `GET /api/groups/[id]`. */
export interface GroupMembership {
  id: string;
  userId: string;
  groupId: string;
  joinedAt: string;
  isAdmin: boolean;
  user: UserSummary;
}

/**
 * Members arrive either as membership rows (group detail) or as plain users
 * (members endpoint), so consumers normalize with `normalizeMembers`.
 */
export type MemberLike = GroupMembership | UserSummary;

export interface Settlement {
  id: string;
  fromUserId: string;
  toUserId: string;
  groupId: string;
  amount: number;
  status: string;
  // Dates from APIs are usually strings; keep them serializable
  createdAt: string;
  updatedAt: string;
  settledAt?: string | null;
  fromUser?: UserSummary;
  toUser?: UserSummary;
}

export interface ExpenseSplit {
  id: string;
  expenseId?: string;
  userId: string;
  amount: number;
  percentage?: number | null;
  isPaid: boolean;
  user?: UserSummary;
}

export interface Expense {
  id: string;
  title: string;
  description?: string | null;
  amount: number;
  date?: string;
  createdAt?: string;
  updatedAt?: string;
  groupId?: string;
  paidById: string;
  paidBy?: UserSummary;
  splits: ExpenseSplit[];
}

export interface Group {
  id: string;
  name: string;
  description?: string | null;
  creator: UserSummary;
  members: UserSummary[];
  expenses: Expense[];
  settlements: Settlement[];
  debtMatrix: { [key: string]: { [key: string]: number } };
  createdAt: string;
}

export type DistributionMethod = 'exact' | 'percentage';

export interface ExpenseDistributionStep {
  step: 'members' | 'distribution';
  selectedMembers: string[];
  distributionMethod: DistributionMethod;
  splits: ExpenseSplit[];
}

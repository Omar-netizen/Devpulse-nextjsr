import { User } from "../lib/fetchUsers";

export interface UserStats {
  totalUsers: number;
  bizUsers: number;
  bizUserList: User[];
  companies: number;
  companyList: string[];
  hasWebsite: number;
}

export function getUserStats(users: User[]): UserStats {
  const bizUserList = users.filter((user) => user.email.endsWith(".biz"));

  const companyNames = [...new Set(users.map((user) => user.company.name))];

  return {
    totalUsers: users.length,
    bizUsers: bizUserList.length,
    bizUserList,
    companies: companyNames.length,
    companyList: companyNames,
    hasWebsite: users.filter((u) => u.website).length,
  };
}

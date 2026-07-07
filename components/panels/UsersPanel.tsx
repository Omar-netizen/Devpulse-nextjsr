import Badge from "../shared/Badge";
import SectionTitle from "../shared/SectionTitle";
import StatCard from "../shared/StatCard";
import { Users, Mail, Building2, Globe } from "lucide-react";
import { UserStats } from "@/modules/userStats";

export interface UsersPanelProps {
  userStats: UserStats;
}

export default function UsersPanel({ userStats }: UsersPanelProps) {
  return (
    <div className="w-full">
      <SectionTitle title="Users" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full mb-4">
        <StatCard title="Total Users" value={userStats?.totalUsers ?? 0} icon={Users} />
        <StatCard title=".biz Emails" value={userStats?.bizUsers ?? 0} icon={Mail} />
        <StatCard title="Companies" value={userStats?.companies ?? 0} icon={Building2} />
        <StatCard title="Has Website" value={userStats?.hasWebsite ?? 0} icon={Globe} />
      </div>

      <div className="w-full bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm mb-4">
        <p className="m-0 mb-3 font-semibold text-[15px] text-slate-900 dark:text-slate-100">
          Companies
        </p>
        <div className="flex flex-wrap gap-2">
          {userStats?.companyList?.map((company, idx) => (
            <Badge key={idx} text={company} />
          ))}
        </div>
      </div>

      <div className="w-full bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm mb-4">
        <p className="m-0 mb-3 font-semibold text-[15px] text-slate-900 dark:text-slate-100">
          Website Check
        </p>
        <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
          <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-3.5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-1 flex-1">
            <p className="m-0 text-[13px] text-slate-500 dark:text-slate-400">Has Website</p>
            <strong className="text-xl text-green-500 dark:text-green-400">
              {userStats?.hasWebsite ?? 0}
            </strong>
          </div>
          <div className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-3.5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-1 flex-1">
            <p className="m-0 text-[13px] text-slate-500 dark:text-slate-400">No Website</p>
            <strong className="text-xl text-red-500 dark:text-red-400">
              {(userStats?.totalUsers ?? 0) - (userStats?.hasWebsite ?? 0)}
            </strong>
          </div>
        </div>
      </div>

      <div className="w-full bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm mb-4">
        <p className="m-0 mb-3 font-semibold text-[15px] text-slate-900 dark:text-slate-100">
          .biz Users
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {userStats?.bizUserList?.map((user, idx) => (
            <div key={idx} className="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-3.5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col gap-1">
              <p className="m-0 font-semibold text-[15px] text-slate-900 dark:text-slate-100">
                {user.name}
              </p>
              <p className="m-0 text-[13px] text-slate-500 dark:text-slate-400">{user.email}</p>
              <p className="m-0 text-[13px] text-slate-500 dark:text-slate-400">
                {user.company.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

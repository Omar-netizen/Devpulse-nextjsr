import StatCard from "../shared/StatCard";
import SectionTitle from "../shared/SectionTitle";
import { Users, FileText, Globe, HelpCircle } from "lucide-react";
import { UserStats } from "@/modules/userStats";
import { PostStats } from "@/modules/postStats";
import { TriviaStats } from "@/modules/triviaStats";
import { CountryStats } from "@/modules/countryStats";

export interface OverviewPanelProps {
  userStats: UserStats;
  postStats: PostStats;
  triviaStats: TriviaStats;
  countryStats: CountryStats;
}

export default function OverviewPanel({
  userStats,
  postStats,
  triviaStats,
  countryStats,
}: OverviewPanelProps) {
  const totalQuestions = triviaStats?.questions?.length ?? 0;

  return (
    <div className="w-full">
      <SectionTitle title="Overview" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        <StatCard
          title="Total Users"
          value={userStats?.totalUsers ?? 0}
          icon={Users}
        />
        <StatCard
          title="Total Posts"
          value={postStats?.totalPosts ?? 0}
          icon={FileText}
        />
        <StatCard
          title="Trivia Questions"
          value={totalQuestions}
          icon={HelpCircle}
        />
        <StatCard
          title="Asian Countries"
          value={countryStats?.totalCountries ?? 0}
          icon={Globe}
        />
      </div>
    </div>
  );
}

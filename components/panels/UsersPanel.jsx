import Badge from "../shared/Badge";
import SectionTitle from "../shared/SectionTitle";
import StatCard from "../shared/StatCard";
import { Users, Mail, Building2, Globe } from "lucide-react";

const statGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "16px",
  width: "100%",
  marginBottom: "16px",
};

const cardStyle = {
  background: "var(--surface)",
  borderRadius: "10px",
  padding: "14px 16px",
  border: "1px solid var(--border)",
  boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const sectionCard = {
  width: "100%",
  background: "var(--surface)",
  borderRadius: "12px",
  padding: "20px",
  border: "1px solid var(--border)",
  boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.04)",
  boxSizing: "border-box",
  marginBottom: "16px",
};

export default function UsersPanel({ userStats }) {
  return (
    <div style={{ width: "100%" }}>
      <SectionTitle title="Users" />

      <div style={statGrid}>
        <StatCard title="Total Users" value={userStats?.totalUsers ?? 0} icon={Users} />
        <StatCard title=".biz Emails" value={userStats?.bizUsers ?? 0} icon={Mail} />
        <StatCard title="Companies" value={userStats?.companies ?? 0} icon={Building2} />
        <StatCard title="Has Website" value={userStats?.hasWebsite ?? 0} icon={Globe} />
      </div>

      <div style={sectionCard}>
        <p style={{ margin: "0 0 12px", fontWeight: 600, fontSize: "15px", color: "var(--text-primary)" }}>
          Companies
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {userStats?.companyList?.map((company, idx) => (
            <Badge key={idx} text={company} />
          ))}
        </div>
      </div>

      <div style={sectionCard}>
        <p style={{ margin: "0 0 12px", fontWeight: 600, fontSize: "15px", color: "var(--text-primary)" }}>
          Website Check
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <div style={{ ...cardStyle, flex: 1 }}>
            <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>Has Website</p>
            <strong style={{ fontSize: "20px", color: "var(--success)" }}>
              {userStats?.hasWebsite ?? 0}
            </strong>
          </div>
          <div style={{ ...cardStyle, flex: 1 }}>
            <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>No Website</p>
            <strong style={{ fontSize: "20px", color: "var(--danger)" }}>
              {(userStats?.totalUsers ?? 0) - (userStats?.hasWebsite ?? 0)}
            </strong>
          </div>
        </div>
      </div>

      <div style={sectionCard}>
        <p style={{ margin: "0 0 12px", fontWeight: 600, fontSize: "15px", color: "var(--text-primary)" }}>
          .biz Users
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
          {userStats?.bizUserList?.map((user, idx) => (
            <div key={idx} style={cardStyle}>
              <p style={{ margin: 0, fontWeight: 600, fontSize: "15px", color: "var(--text-primary)" }}>
                {user.name}
              </p>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>{user.email}</p>
              <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>
                {user.company.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function getUserStats(users) {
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

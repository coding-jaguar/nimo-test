const employment = {
  current: {
    company: "Nimo Industries",
    title: "Software Engineer",
    startDate: "2022-03-01",
    salary: {
      amount: 95000,
      currency: "AUD",
      period: "annual",
    },
  },
  previous: [
    {
      company: "Tech Corp",
      title: "Junior Dev",
      endDate: "2022-02-28",
      salary: { amount: 3500000, period: "annual" },
    },
    {
      company: "StartupXYZ",
      title: "Intern",
      endDate: "2020-06-30",
      salary: { amount: 25000, period: "annual" },
    },
  ],
};

export const highestSalaryCalculation = (employment) => {
  const currentSalary = employment.current.salary.amount;
  const previousCompanies = employment.previous;

  let maxSalary = currentSalary;
  previousCompanies.map((company) => {
    if (company.salary.amount > maxSalary) maxSalary = company.salary.amount;
  });

  return maxSalary;
};

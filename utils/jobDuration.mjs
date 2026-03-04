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
      salary: { amount: 3500, period: "annual" },
    },
    {
      company: "StartupXYZ",
      title: "Intern",
      endDate: "2020-06-30",
      salary: { amount: 25000, period: "annual" },
    },
  ],
};

export const currJobDuration = (employment) => {
  console.log("EMP");
  console.log(employment);
  const stateDateCurrentJob = employment.current.startDate;
  const jd =
    new Date().getFullYear() - new Date(stateDateCurrentJob).getFullYear();
  console.log(jd);
  return jd;
};

currJobDuration(employment);

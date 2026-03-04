import { addressMapper } from "./utils/addressFromObject.mjs";
import getAge from "./utils/calculateAge.mjs";
import { highestSalaryCalculation } from "./utils/higestSalary.mjs";
import { currJobDuration } from "./utils/jobDuration.mjs";

const rawData = {
  user: {
    personal: {
      firstName: "John",
      lastName: "Smith",
      dob: "1990-05-15",
    },
    contact: {
      email: "john.smith@gmail.com",
      mobile: "+61412345678",
      address: {
        unit: "2A",
        street: "Collins Street",
        suburb: "Melbourne",
        state: "VIC",
        country: "Australia",
        postcode: "3000",
      },
    },
  },
  employment: {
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
  },
  financials: {
    loan: {
      id: "LN-00492",
      amount: 25000,
      balance: -18500,
      interestRate: 8.5,
      repayment: {
        frequency: "fortnightly",
        amount: 450,
      },
    },
  },
};

const { user } = rawData;
const address = user.contact.address;
const loan = rawData.lo;

// customerId — derived from the user's name, formatted in a specific way
// address — combine multiple address fields into one single string
// yearsOld — calculate from dob
// currentRole — combines two fields from employment.current
// highestSalary — look across ALL jobs, watch out for different salary periods
// totalJobDuration — in months, across ALL jobs including current
// previousRoles — pull from the previous array, not all fields are needed
// weeklyRepayment — repayment frequency is not weekly, you'll need to convert
// totalRepaid — derive from two loan fields
// percentagePaidOff — round to 2 decimal places

const requestObject = {
  customerId: (
    user.personal.firstName +
    "." +
    user.personal.lastName
  ).toLowerCase(),
  fullname: user.personal.firstName + " " + user.personal.lastName,
  dataOfbirth: user.personal.dob,
  address: addressMapper(address),
  yearsOld: getAge(user.personal.dob),

  employment: {
    currentRole: rawData.employment.current.title,
    currentCompany: rawData.employment.current.company,
    highestSalary: highestSalaryCalculation(rawData.employment),
    currentJobDuration: currJobDuration(rawData.employment),
    previousRoles: rawData.employment.previous.map((ele) => ele.title),
  },
};

console.log(requestObject);
// // target schema
// {
//   customerId:       String,
//   fullName:         String,
//   dateOfBirth:      String,
//   address:          String,
//   yearsOld:         Number,

//   employment: {
//     currentRole:      String,
//     currentCompany:   String,
//     highestSalary:    Number,
//     totalJobDuration: Number,
//     previousRoles:    Array,
//   },

//   loan: {
//     loanId:            String,
//     principalAmount:   Number,
//     currentBalance:    Number,
//     interestRatePct:   Number,
//     weeklyRepayment:   Number,
//     totalRepaid:       Number,
//     percentagePaidOff: Number,
//   }
// }

const getAge = (dob) => {
  if (!dob) {
    console.log(dob);
    throw new Error("bad input");
  }

  const startDate = new Date(dob);
  const today = new Date();

  const age = today.getFullYear() - startDate.getFullYear();
  return age;
};

export default getAge;

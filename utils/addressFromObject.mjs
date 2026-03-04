export const addressMapper = (address) => {
  const { unit, street, suburb, state, postcode } = address;

  try {
    const addressString = `${unit ? unit + ", " : ""}${street ? street + ", " : " "}${suburb ? suburb + ", " : " "}${state ? state + ", " : ""}${postcode ? postcode : ""}`;

    return addressString;
  } catch (error) {
    console.error(error.message);
    throw new Error("something went wrong");
  }
};

const address = {
  unit: "2A",
  street: "Collins Street",
  suburb: "Melbourne",
  state: "VIC",
  // country: "Australia",
  postcode: "3000",
};

addressMapper(address);

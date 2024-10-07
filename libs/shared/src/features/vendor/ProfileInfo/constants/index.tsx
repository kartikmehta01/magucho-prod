export const testAadhaar = (input?: string) => {
  const aadhaarRegex = /^[2-9]\d{11}$/;
  return aadhaarRegex.test(`${input}`);
};

export const testCIN = (input: string) => {
  const cinRegex = /^[UL]\d{5}[A-Za-z]{2}\d{4}[A-Za-z]{3}\d{6}$/;
  return cinRegex.test(input);
};

export const testGst = (input?: string) => {
  const gstRegex =
    /^[0-9]{2}[A-Z]{3}[P|C|A|F|H|T]{1}[A-Z]{1}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[A-Z0-9]{1}$/i;
  return gstRegex.test(`${input}`);
};

export const testPAN = (input: string) => {
  const panRegex = /^[A-Z]{3}[P|C|A|F|H|T]{1}[A-Z]{1}[0-9]{4}[A-Z]{1}$/i;
  return panRegex.test(input);
};

export const isEnglish = (text: string) => {
  const englishRegex = /^[A-Za-z\s0-9.,!?'"-]+$/;
  return englishRegex.test(text);
};

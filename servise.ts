export const validateNumberPrime = (number: number): boolean => {
  if (number < 2) {
    return false;
  }
  if (number === 2 || number === 3) {
    return true;
  }
  if (number % 2 === 0 || number % 3 === 0) {
    return false;
  }
  const limit = Math.sqrt(number);
  for (let i = 5; i <= limit; i += 6) {
    if (number % i === 0) {
      return false;
    }
    if (number % (i + 2) === 0) {
      return false;
    }
  }
  return true;
};

export const getPrimeNumbers = (amount: number): [number[], number] => {
  const startDate = new Date();
  const primes: number[] = [];
  let num = 2;
  while (primes.length < amount) {
    if (validateNumberPrime(num)) {
      primes.push(num);
    }
    num++;
  }
  const endDate = new Date();
  const time = (endDate.getTime() - startDate.getTime()) / 1000;
  return [primes, time];
};

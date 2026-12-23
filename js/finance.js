// The money math behind every console, kept free of DOM code so it can be tested.
// Rates are yearly percentages (7 means 7%). Months are the compounding period.

/** Balance at the end of each year, starting with year 0. Deposits land at month end. */
export function growth({ start, monthly, rate, years }) {
  const points = [start];
  let balance = start;
  for (let month = 1; month <= years * 12; month++) {
    balance = balance * (1 + rate / 1200) + monthly;
    if (month % 12 === 0) points.push(balance);
  }
  return points;
}

/** Closed-form value of a fixed monthly deposit. Matches growth() with start = 0. */
export function futureValue(monthly, rate, years) {
  const i = rate / 1200;
  const n = years * 12;
  return i ? (monthly * (Math.pow(1 + i, n) - 1)) / i : monthly * n;
}

/** Monthly payment on a fixed-rate loan. */
export function loanPayment(amount, rate, years) {
  const i = rate / 1200;
  const n = years * 12;
  return i ? (amount * i) / (1 - Math.pow(1 + i, -n)) : amount / n;
}

/**
 * Months and total interest to clear a card balance.
 * Leave out `payment` to pay only the minimum: the larger of $25, or 1% of the
 * balance plus interest. Returns null when the payment never beats the interest.
 */
export function cardPayoff(balance, apr, payment) {
  const i = apr / 1200;
  if (payment !== undefined && payment <= balance * i) return null;
  let months = 0;
  let interest = 0;
  while (balance > 0.005 && months < 1200) {
    const charge = balance * i;
    const due = payment ?? Math.max(25, balance * 0.01 + charge);
    interest += charge;
    balance += charge - Math.min(due, balance + charge);
    months++;
  }
  return { months, interest };
}

/** Two-week paycheck from an hourly wage. `withholding` is the federal share in percent. */
export function paycheck({ wage, hours, withholding }) {
  const gross = wage * hours * 2;
  const fica = gross * 0.0765;
  const federal = (gross * withholding) / 100;
  return { gross, fica, federal, net: gross - fica - federal };
}

/** Side-hustle profit after costs, with 20% of profit set aside for taxes. */
export function sideHustle({ rate, hours, weeks, costs }) {
  const total = hours * weeks;
  const gross = rate * total;
  const profit = gross - costs;
  const tax = Math.max(0, profit) * 0.2;
  const net = profit - tax;
  return {
    gross,
    profit,
    tax,
    net,
    hours: total,
    hourly: total ? net / total : 0,
    margin: gross ? (profit / gross) * 100 : 0,
  };
}

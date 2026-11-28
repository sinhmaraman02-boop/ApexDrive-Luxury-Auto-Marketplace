export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateMonthlyEmi(
  vehiclePrice: number,
  downPaymentPercent: number,
  tenureMonths: number,
  annualRate = 0.0865
): { downPaymentAmount: number; monthlyEmi: number } {
  const downPaymentAmount = vehiclePrice * (downPaymentPercent / 100);
  const principal = vehiclePrice - downPaymentAmount;
  const monthlyRate = annualRate / 12;

  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  const emi = (principal * monthlyRate * factor) / (factor - 1);

  return {
    downPaymentAmount,
    monthlyEmi: Math.round(emi),
  };
}

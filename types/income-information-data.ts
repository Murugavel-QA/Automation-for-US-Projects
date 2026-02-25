export interface IncomeData1 {
  dataKey: string;
  incomeDes1: string,
  amount1: string,
  amountD: string,
  amountW: string,
  amountETW: string,
  amountM: string,
  payFrequency1: string,
  payFrequencyD: string,
  payFrequencyW: string,
  payFrequencyETW: string,
  payFrequencyM: string,
  annualizedIncome1: string,
  annualizedIncomeD: string,
  annualizedIncomeW: string,
  annualizedIncomeETW: string,
  annualizedIncomeM: string,
  comments1: string,
}

export interface IncomeData2 {
  dataKey: string;
  incomeDes2: string;
  amount2: string;
  payFrequency2: string;
  annualizedIncome2: string;
  comments2: string;
  incomeDes2U: string;
  amount2U: string;
  payFrequency2U: string;
  annualizedIncome2U: string;
  comments2U: string;
}

export interface IncomeData3 {
  dataKey: string;
  incomeDes3: string;
  amount3: string;
  payFrequency3: string;
  averageHrsPerWeek: string;
  annualizedIncome3: string;
  comments3: string;
}

export interface IncomeData4 {
  dataKey: string;
  incomeDes4: string;
  amount4: string;
  payFrequency4: string;
  annualizedIncome4: string;
  comments4: string;
}

export interface IncomeData5 {
  dataKey: string;
  incomeDes5: string;
  amount5: string;
  payFrequency5: string;
  annualizedIncome5: string;
  comments5: string;
}

export interface IncomeData6 {
  dataKey: string;
  incomeDes6: string;
  amount6: string;
  payFrequency6: string;
  annualizedIncome6: string;
  comments6: string;
}

export interface AllIncomeDetails {
  IncomeData1: IncomeData1;
  IncomeData2: IncomeData2;
  IncomeData3: IncomeData3;
  IncomeData4: IncomeData4;
  IncomeData5: IncomeData5;
  IncomeData6: IncomeData6;
}

export interface IncomeDetailsFile {
  IncomeDetails: AllIncomeDetails;
}



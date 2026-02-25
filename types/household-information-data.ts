export interface HouseholdData {
  dataKey: string;
  prefix: string;
  firstName: string;
  middleInitial: string;
  lastName: string;
  suffix: string;
  borrowerType: string;
  relationtoBorrower: string;
  hasIncome: boolean;
  veteran?: boolean;
  isAdult: boolean;
  isStudent: boolean;
}
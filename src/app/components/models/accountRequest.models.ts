import { ClientSimple } from "./accountResponse.models";

export enum AccountType{
  CURRENT = 'CURRENT',
  SAVINGS = 'SAVINGS'
}

export interface AccountRequest{
  balance?: number;
  accountType: AccountType;
  currency: string;
}

export interface AccountInfo{
  accountNumber: string;
  type: AccountType;
  currency: string;
  balance: number;
  owner: ClientSimple;
  isActive: boolean;
}

import { AccountType } from "./accountRequest.models";

export interface ClientSimple{
  userId: number;
  firstname: string;
  lastname: string;
  email:string;
}

export interface AccountResponse{
  accountId: number;
  balance: number;
  accountNumber: string;
  accountType: AccountType;
  currency: string;
  isDefaultAccount: boolean;
  client: ClientSimple;
  createdAt: string;
  updatedAt: string;
}

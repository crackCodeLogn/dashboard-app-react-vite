import {useEffect, useState} from "react";
import {DataPacket} from "../../assets/proto/generated/DataPacket.ts";
import CustomError from "../error/CustomError.tsx";
import {fetchBankingData} from "../../services/MarketPortfolioService.tsx";
import {Bank, BankAccount, BankAccounts, BankList} from "../../assets/proto/generated/Bank.ts";
import BankingDataComponent from "../banking/BankingDataComponent.tsx";

// Toggle to `false` once ready to use the live data proto response
const USE_MOCK_DATA = false;

// Mock data matching your proto shape (IFSC links BankAccount -> Bank)
const MOCK_BANKS = [
  {name: "TD Canada Trust", IFSC: "TDOMCATTTOR", isActive: true},
  {name: "Royal Bank of Canada", IFSC: "ROYCCAT2", isActive: true},
  {name: "Wealthsimple", IFSC: "WSIMCAT1", isActive: true},
  {name: "Excr", IFSC: "", isActive: true},
  {name: "okwok", IFSC: "WSIMCAT1", isActive: true},
] as unknown as Bank[];

const MOCK_ACCOUNTS = [
  {
    id: "1",
    name: "Every Day Chequing",
    number: "****4921",
    balance: 4250.75,
    bank: {IFSC: "TDOMCATTTOR"},
    isActive: true
  },
  {id: "2", name: "Cash Back Visa", number: "****8832", balance: -1120.40, bank: {IFSC: "TDOMCATTTOR"}, isActive: true},
  {
    id: "3",
    name: "High Interest eSavings",
    number: "****1004",
    balance: 18500.00,
    bank: {IFSC: "ROYCCAT2"},
    isActive: true
  },
  {
    id: "4",
    name: "Avion Visa Infinite",
    number: "****3319",
    balance: -640.15,
    bank: {IFSC: "ROYCCAT2"},
    isActive: true
  },
  {
    id: "5",
    name: "Student Line of Credit",
    number: "****7701",
    balance: -4500.00,
    bank: {IFSC: "ROYCCAT2"},
    isActive: true
  },
  {id: "6", name: "Cash Account", number: "****9920", balance: 9120.50, bank: {IFSC: "WSIMCAT1"}, isActive: true},
  {id: "7", name: "TFSA Managed", number: "****5543", balance: 24300.00, bank: {IFSC: "WSIMCAT1"}, isActive: true},
] as unknown as BankAccount[];

const PortfolioBankingDataComponent = () => {
  const [banks, setBanks] = useState<Bank[] | null>(null);
  const [bankAccounts, setBankAccounts] = useState<BankAccount[] | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (USE_MOCK_DATA) {
      setBanks(MOCK_BANKS);
      setBankAccounts(MOCK_ACCOUNTS);
      setIsLoading(false);
      return;
    }

    fetchBankingData()
      .then((result) => {
        if (!result) {
          throw new Error("no banking data found");
        }
        // proto deserialization
        const binaryData = new Uint8Array(result);
        const dataPacket: DataPacket = DataPacket.deserializeBinary(binaryData);

        const bankList: BankList = BankList.deserializeBinary(dataPacket.bytes[0]);
        const accounts: BankAccounts = BankAccounts.deserializeBinary(dataPacket.bytes[1]);

        setBanks([...bankList.banks]);
        setBankAccounts([...accounts.accounts]);
      })
      .catch((err) => {
        console.error(err);
        setErrorMsg(`error encountered => ${err}`);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return <div className="banking-loading">Loading banking portfolio...</div>;
  }

  return (
    <>
      {banks && bankAccounts ? (
        <BankingDataComponent banks={banks} bankAccounts={bankAccounts} showBank={true}/>
      ) : (
        <CustomError errorMsg={!errorMsg ? "No Banking data fetched" : errorMsg}/>
      )}
    </>
  );
};

export default PortfolioBankingDataComponent;
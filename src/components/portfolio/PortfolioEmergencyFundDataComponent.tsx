import {useEffect, useState} from "react";
import {DataPacket} from "../../assets/proto/generated/DataPacket.ts";
import CustomError from "../error/CustomError.tsx";
import {fetchEmergencyFund} from "../../services/MarketPortfolioService.tsx";
import {Bank, BankAccount, BankAccounts, BankList} from "../../assets/proto/generated/Bank.ts";
import BankingDataComponent from "../banking/BankingDataComponent.tsx";

// Base copy from PortfolioBankingDataComponent.tsx
const PortfolioEmergencyFundDataComponent = () => {
  const [banks, setBanks] = useState<Bank[] | null>(null);
  const [bankAccounts, setBankAccounts] = useState<BankAccount[] | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchEmergencyFund()
      .then((result) => {
        if (!result) {
          throw new Error("no emergency fund data found");
        }
        // proto deserialization
        const binaryData = new Uint8Array(result);
        const dataPacket: DataPacket = DataPacket.deserializeBinary(binaryData);

        const bankList: BankList = BankList.deserializeBinary(dataPacket.bytes[0]);
        const accounts: BankAccounts = BankAccounts.deserializeBinary(dataPacket.bytes[1]);

        setBanks([...bankList.banks]);
        setBankAccounts([...accounts.accounts]);
        console.log(accounts.accounts);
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
        <BankingDataComponent banks={banks} bankAccounts={bankAccounts} showBank={false}/>
      ) : (
        <CustomError errorMsg={!errorMsg ? "No Banking data fetched" : errorMsg}/>
      )}
    </>
  );
};

export default PortfolioEmergencyFundDataComponent;
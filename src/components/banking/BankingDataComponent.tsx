import {useMemo} from "react";
import {Bank, BankAccount} from "../../assets/proto/generated/Bank.ts";
import "./BankingDataComponent.css";

interface BankingDataComponentProps {
  banks: Bank[];
  bankAccounts: BankAccount[];
  showBank: boolean;
}

interface GroupedBank {
  bank: Bank;
  accounts: BankAccount[];
  totalBalance: number;
}

const formatCurrency = (amount: number): string => {
  const absFormatted = Math.abs(amount).toLocaleString("en-CA", {
    style: "currency",
    currency: "CAD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return amount < 0 ? `-${absFormatted}` : `+${absFormatted}`;
};

const BankingDataComponent = ({banks, bankAccounts, showBank}: BankingDataComponentProps) => {
  const groupedBanks = useMemo<GroupedBank[]>(() => {
    const accountsByIfsc = new Map<string, BankAccount[]>();

    for (const account of bankAccounts) {
      const ifsc = account.bank?.IFSC;
      if (!ifsc) continue;

      const list = accountsByIfsc.get(ifsc) ?? [];
      list.push(account);
      accountsByIfsc.set(ifsc, list);
    }

    const groups: GroupedBank[] = banks.map((bank) => {
      const matchedAccounts = accountsByIfsc.get(bank.IFSC) ?? [];
      const sortedAccounts = [...matchedAccounts].sort((a, b) => b.balance - a.balance);
      const totalBalance = sortedAccounts.reduce((sum, acc) => sum + (acc.balance || 0), 0);

      return {
        bank,
        accounts: sortedAccounts,
        totalBalance,
      };
    });

    return groups.sort((a, b) => b.totalBalance - a.totalBalance);
  }, [banks, bankAccounts]);

  const grandTotal = useMemo(
    () => groupedBanks.reduce((sum, group) => sum + group.totalBalance, 0),
    [groupedBanks]
  );

  if (groupedBanks.length === 0) {
    return <div className="banking-empty">No banks to display.</div>;
  }

  return (
    <div className="banking-wrapper">
      {/* Grand Total Header */}
      <div className="portfolio-summary">
        <div className="portfolio-summary-meta">
          {/*<span className="portfolio-label">Grand Total</span>*/}
          <span className="portfolio-counts">
            {showBank && (
              <>
                {groupedBanks.length} {groupedBanks.length === 1 ? "bank" : "banks"} ·{" "}
              </>
            )}
            {bankAccounts.length} {bankAccounts.length === 1 ? "account" : "accounts"}
          </span>
        </div>
        <div
          className={`portfolio-grand-total ${
            grandTotal >= 0 ? "amount-positive" : "amount-negative"
          }`}
        >
          {formatCurrency(grandTotal)}
        </div>
      </div>

      {/* Bank Grid */}
      <div className="banking-container">
        {groupedBanks.map(({bank, accounts, totalBalance}) => (
          <section key={bank.IFSC} className="bank-card">
            {showBank && (
              <>
                <header className="bank-header">
                  <div className="bank-header-info">
                    <h2 className="bank-name">{bank.name}</h2>
                    <div className="bank-meta-row">
                      <span className="bank-ifsc">{bank.IFSC}</span>
                      <span className="bank-account-count">[{accounts.length}]</span>
                    </div>
                  </div>
                  <div
                    className={`bank-total ${
                      totalBalance >= 0 ? "amount-positive" : "amount-negative"
                    }`}
                  >
                    {formatCurrency(totalBalance)}
                  </div>
                </header>
              </>
            )}

            <div className="accounts-list">
              {accounts.length === 0 ? (
                <div className="account-row-empty">No linked accounts</div>
              ) : (
                accounts.map((account) => (
                  <div key={account.id} className="account-row">
                    <div className="account-info">
                      <span className="account-name">{account.name}</span>
                      {account.number && (
                        <span className="account-number">{account.number}</span>
                      )}
                    </div>
                    <div
                      className={`account-balance ${
                        account.balance >= 0 ? "amount-positive" : "amount-negative"
                      }`}
                    >
                      {formatCurrency(account.balance)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default BankingDataComponent;
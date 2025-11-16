
import React, { useEffect, useState } from 'react';
import { fetchLoanOptions } from '../../services/geminiService';
import { LoanOption } from '../../types';
import { Icons } from '../icons';
import { useAppContext } from '../../context/AppContext';

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-96">
    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
  </div>
);

const LoanCard: React.FC<{ option: LoanOption }> = ({ option }) => {
    const { user, createLoanApplication } = useAppContext();

    const handleApplyNow = () => {
        if (!user) {
            alert("Please log in to apply for a loan.");
            return;
        }
        const application = {
            userId: user.id,
            userName: user.name,
            provider: option.provider,
            type: option.type,
            amount: option.maxAmount,
            status: 'Pending' as const,
        };
        createLoanApplication(application);
        alert(`Your application for the ${option.type} has been submitted!`);
    };

    return (
        <div className="bg-surface p-6 rounded-lg shadow-md transform hover:-translate-y-1 transition-transform duration-300">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-lg font-bold text-text-primary">{option.type}</h3>
                    <p className="text-sm text-text-secondary">{option.provider}</p>
                </div>
                <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{option.interestRate.toFixed(2)}%</p>
                    <p className="text-xs text-text-secondary">Interest Rate (p.a.)</p>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4 text-center">
                <div>
                    <p className="font-bold text-text-primary">${option.maxAmount.toLocaleString()}</p>
                    <p className="text-xs text-text-secondary">Max Amount</p>
                </div>
                 <div>
                    <p className="font-bold text-text-primary">{option.termMonths} Months</p>
                    <p className="text-xs text-text-secondary">Max Term</p>
                </div>
            </div>
            <button 
              onClick={handleApplyNow}
              className="w-full mt-6 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors duration-300">
                Apply Now
            </button>
        </div>
    );
}

const LoanFinance: React.FC = () => {
  const [loans, setLoans] = useState<LoanOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLoans = async () => {
      setLoading(true);
      const data = await fetchLoanOptions();
      setLoans(data);
      setLoading(false);
    };
    loadLoans();
  }, []);

  return (
    <div className="p-8">
      <div className="flex items-center mb-6">
        <Icons.Loan className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold text-text-primary ml-3">Loan & Finance</h1>
      </div>
      {loading ? (
        <LoadingSpinner />
      ) : loans.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loans.map(loan => <LoanCard key={loan.id} option={loan} />)}
        </div>
      ) : (
        <p className="text-text-secondary text-center py-10">Could not fetch loan options. Please try again later.</p>
      )}
    </div>
  );
};

export default LoanFinance;

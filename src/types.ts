export interface LoanType {
  id: string;
  title: string;
  description: string;
  icon: string;
  interestRate: number;
  maxAmount: number;
  term: string;
}

export interface CreditScoreData {
  score: number;
  history: { month: string; score: number }[];
  factors: { name: string; impact: 'Cao' | 'Trung bình' | 'Thấp'; status: 'Tốt' | 'Khá' | 'Yếu' }[];
}

export interface UserLoan {
  id: string;
  type: string;
  amount: number;
  remaining: number;
  dueDate: string;
  status: 'Đang vay' | 'Đã tất toán' | 'Quá hạn';
}

export interface SpendingData {
  category: string;
  amount: number;
}

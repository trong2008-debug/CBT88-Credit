import { LoanType, CreditScoreData, UserLoan, SpendingData } from './types';

export const LOAN_TYPES: LoanType[] = [
  {
    id: 'personal',
    title: 'Vay tiêu dùng',
    description: 'Giải pháp tài chính linh hoạt cho các nhu cầu cá nhân với lãi suất cạnh tranh.',
    icon: 'User',
    interestRate: 8.5,
    maxAmount: 500000000,
    term: '6 - 60 tháng',
  },
  {
    id: 'student',
    title: 'Vay sinh viên',
    description: 'Đầu tư cho tương lai với gói vay giáo dục lãi suất ưu đãi đặc biệt.',
    icon: 'GraduationCap',
    interestRate: 4.2,
    maxAmount: 100000000,
    term: '12 - 48 tháng',
  },
  {
    id: 'business',
    title: 'Vay kinh doanh',
    description: 'Mở rộng quy mô doanh nghiệp với các giải pháp vốn lưu động tối ưu.',
    icon: 'Briefcase',
    interestRate: 7.8,
    maxAmount: 5000000000,
    term: '12 - 120 tháng',
  },
  {
    id: 'mortgage',
    title: 'Vay mua nhà',
    description: 'Hiện thực hóa ước mơ sở hữu ngôi nhà riêng với kế hoạch trả góp linh hoạt.',
    icon: 'Home',
    interestRate: 3.5,
    maxAmount: 10000000000,
    term: '5 - 25 năm',
  },
  {
    id: 'credit-card',
    title: 'Thẻ tín dụng',
    description: 'Thẻ hạng sang với nhiều đặc quyền hoàn tiền và chấp nhận thanh toán toàn cầu.',
    icon: 'CreditCard',
    interestRate: 14.9,
    maxAmount: 200000000,
    term: 'Gia hạn hàng năm',
  },
];

export const MOCK_CREDIT_SCORE: CreditScoreData = {
  score: 742,
  history: [
    { month: 'T10', score: 710 },
    { month: 'T11', score: 715 },
    { month: 'T12', score: 725 },
    { month: 'T1', score: 730 },
    { month: 'T2', score: 738 },
    { month: 'T3', score: 742 },
  ],
  factors: [
    { name: 'Lịch sử thanh toán', impact: 'Cao', status: 'Tốt' },
    { name: 'Sử dụng hạn mức', impact: 'Cao', status: 'Khá' },
    { name: 'Độ tuổi tín dụng', impact: 'Trung bình', status: 'Tốt' },
    { name: 'Yêu cầu mới', impact: 'Thấp', status: 'Tốt' },
  ],
};

export const MOCK_USER_LOANS: UserLoan[] = [
  {
    id: 'L-8821',
    type: 'Vay tiêu dùng',
    amount: 150000000,
    remaining: 84500000,
    dueDate: '15/04/2026',
    status: 'Đang vay',
  },
  {
    id: 'L-4412',
    type: 'Vay mua xe',
    amount: 320000000,
    remaining: 210000000,
    dueDate: '22/04/2026',
    status: 'Đang vay',
  },
];

export const MOCK_SPENDING: SpendingData[] = [
  { category: 'Nhà ở', amount: 12000000 },
  { category: 'Ăn uống', amount: 4500000 },
  { category: 'Di chuyển', amount: 3000000 },
  { category: 'Tiện ích', amount: 2000000 },
  { category: 'Giải trí', amount: 1500000 },
];

import { useEffect, useState } from 'react';
import { DollarSign, CreditCard, Wallet, Banknote, TrendingUp } from 'lucide-react';
import { supabase, Customer } from '../lib/supabase';

export function PaymentsPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    total: 0,
    cash: 0,
    upi: 0,
    card: 0,
  });

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      const { data, error } = await supabase
        .from('customers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        setCustomers(data);
        calculateStats(data);
      }
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (data: Customer[]) => {
    const total = data.reduce((sum, c) => sum + Number(c.payment_amount), 0);
    const cash = data
      .filter((c) => c.payment_mode === 'Cash')
      .reduce((sum, c) => sum + Number(c.payment_amount), 0);
    const upi = data
      .filter((c) => c.payment_mode === 'UPI')
      .reduce((sum, c) => sum + Number(c.payment_amount), 0);
    const card = data
      .filter((c) => c.payment_mode === 'Card')
      .reduce((sum, c) => sum + Number(c.payment_amount), 0);

    setStats({ total, cash, upi, card });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getPaymentIcon = (mode: string) => {
    switch (mode) {
      case 'Cash':
        return <Banknote className="w-5 h-5" />;
      case 'UPI':
        return <Wallet className="w-5 h-5" />;
      case 'Card':
        return <CreditCard className="w-5 h-5" />;
      default:
        return <DollarSign className="w-5 h-5" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Payment Tracking</h1>
        <p className="text-gray-600 mt-2">Monitor all payments and revenue</p>
      </div>

      {/* STATS BOXES */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-3xl font-bold">${stats.total.toFixed(2)}</h3>
          <p className="text-blue-100 text-sm mt-1">Total Revenue</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-md p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <Banknote className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-3xl font-bold">${stats.cash.toFixed(2)}</h3>
          <p className="text-green-100 text-sm mt-1">Cash Payments</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-md p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <Wallet className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-3xl font-bold">${stats.upi.toFixed(2)}</h3>
          <p className="text-purple-100 text-sm mt-1">UPI Payments</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-md p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <CreditCard className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-3xl font-bold">${stats.card.toFixed(2)}</h3>
          <p className="text-orange-100 text-sm mt-1">Card Payments</p>
        </div>
      </div>

      {/* RECENT TRANSACTIONS TABLE */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
        </div>

        {customers.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-gray-500 text-lg">No payment records found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Method
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Amount
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {customers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-gray-50 transition-all">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900">{customer.name}</div>
                        <div className="text-sm text-gray-500">{customer.ll_number}</div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-700">
                      {formatDate(customer.created_at)}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {getPaymentIcon(customer.payment_mode)}
                        <span className="text-sm font-medium">{customer.payment_mode}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="text-lg font-semibold text-gray-900">
                        ${Number(customer.payment_amount).toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>
    </div>
  );
}

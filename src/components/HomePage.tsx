import { useEffect, useState } from 'react';
import { Users, DollarSign, Calendar, TrendingUp } from 'lucide-react';
import { supabase } from '../lib/supabase';

type Page = 'home' | 'register' | 'customers' | 'payments';

export function HomePage({ goTo }: { goTo: (p: Page) => void }) {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    activeCustomers: 0,
    totalRevenue: 0,
    thisMonth: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    const { data: customers } = await supabase.from('customers').select('*');

    if (customers) {
      const now = new Date();

      const active = customers.filter((c) => new Date(c.end_date) >= now);

      const thisMonthData = customers.filter((c) => {
        const d = new Date(c.start_date);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      });

      const total = customers.reduce((sum, c) => sum + Number(c.payment_amount), 0);
      const month = thisMonthData.reduce((s, c) => s + Number(c.payment_amount), 0);

      setStats({
        totalCustomers: customers.length,
        activeCustomers: active.length,
        totalRevenue: total,
        thisMonth: month,
      });
    }

    setLoading(false);
  }

  if (loading)
    return (
      <div className="flex h-64 justify-center items-center">
        <div className="border-b-2 border-blue-600 w-12 h-12 rounded-full animate-spin" />
      </div>
    );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-3">Dashboard Overview</h1>
      <p className="text-gray-600 mb-8">Welcome back! Here's what's happening.</p>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card icon={<Users />} label="Total Customers" value={stats.totalCustomers} />
        <Card icon={<Calendar />} label="Active Students" value={stats.activeCustomers} />
        <Card icon={<DollarSign />} label="Total Revenue" value={`$${stats.totalRevenue.toFixed(2)}`} />
        <Card icon={<TrendingUp />} label="This Month" value={`$${stats.thisMonth.toFixed(2)}`} />
      </div>

      {/* QUICK ACTIONS */}
      <div className="bg-white rounded-xl p-6 border shadow-sm">
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ActionCard
            text="Add New Student"
            desc="Register a new customer"
            onClick={() => goTo('register')}
          />

          <ActionCard
            text="View All Students"
            desc="Manage all registered students"
            onClick={() => goTo('customers')}
          />

          <ActionCard
            text="Track Payments"
            desc="Monitor payment history"
            onClick={() => goTo('payments')}
          />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------
   CARD COMPONENT – FULLY TYPED
-------------------------------- */

interface CardProps {
  icon: JSX.Element;
  label: string;
  value: string | number;
}

function Card({ icon, label, value }: CardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border">
      <div className="text-blue-600 mb-3">{icon}</div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-gray-600 text-sm">{label}</div>
    </div>
  );
}

/* -------------------------------
   ACTION CARD – FULLY TYPED
-------------------------------- */

interface ActionCardProps {
  text: string;
  desc: string;
  onClick: () => void;
}

function ActionCard({ text, desc, onClick }: ActionCardProps) {
  return (
    <div
      onClick={onClick}
      className="p-4 border-2 border-dashed rounded-lg hover:border-blue-500 cursor-pointer"
    >
      <h3 className="font-semibold text-gray-900 mb-1">{text}</h3>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );
}

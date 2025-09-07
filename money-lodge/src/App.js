import React, { useState } from 'react';
import { Plus, Trash2, Edit3, Save, X, PieChart, TrendingUp, Calculator, Target, Calendar, DollarSign, Wallet, TrendingDown, AlertTriangle, CheckCircle, Info, BarChart3, PlusCircle, MinusCircle, ClipboardList } from 'lucide-react';

const MoneyLodgeApp = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMonth, setSelectedMonth] = useState(8);
  const [selectedYear, setSelectedYear] = useState(2025);
  const [financialData, setFinancialData] = useState({});
  const [editingItem, setEditingItem] = useState(null);
  const [newItem, setNewItem] = useState({ description: '', amount: '', category: '' });
  const [budgetGoals, setBudgetGoals] = useState({
    savingsRate: 20,
    emergencyFundGoal: 50000,
    monthlyBudget: 30000
  });
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [newBudgetItem, setNewBudgetItem] = useState({ category: '', budgeted: '', description: '' });
  const [editingSavings, setEditingSavings] = useState(false);
  const [savingsAction, setSavingsAction] = useState({ type: 'add', amount: '', description: '' });

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const expenseCategories = [
    'Food & Dining', 'Transportation', 'Housing & Rent', 'Utilities & Bills', 'Entertainment & Lifestyle',
    'Healthcare & Insurance', 'Shopping & Personal', 'Education & Development', 'Business & Professional', 
    'Technology & Software', 'Travel & Accommodation', 'Investments & Savings', 'Taxes & Legal', 'Other'
  ];

  const incomeCategories = [
    'Primary Salary', 'Secondary Income', 'Freelance & Consulting', 'Business Revenue', 'Investment Returns',
    'Rental Income', 'Commission & Bonuses', 'Government Benefits', 'Side Hustles', 'Other Income'
  ];

  const budgetCategories = [
    'Food & Groceries', 'Transportation', 'Housing & Rent', 'Utilities', 'Entertainment', 'Healthcare',
    'Shopping', 'Education', 'Business Expenses', 'Technology', 'Travel', 'Insurance', 'Emergency Fund',
    'Investments', 'Debt Payments', 'Personal Care', 'Gifts & Donations', 'Other'
  ];

  const getCurrentMonthKey = () => `${selectedYear}-${selectedMonth}`;

  const getCurrentMonthData = () => {
    const key = getCurrentMonthKey();
    return financialData[key] || { 
      income: [], 
      expenses: [], 
      savings: [], 
      budget: [],
      totalSavings: 0 
    };
  };

  const updateFinancialData = (newData) => {
    const key = getCurrentMonthKey();
    setFinancialData(prev => ({
      ...prev,
      [key]: newData
    }));
  };

  const addItem = () => {
    if (!newItem.description || !newItem.amount) return;
    
    const currentData = getCurrentMonthData();
    const item = {
      id: Date.now(),
      description: newItem.description,
      amount: parseFloat(newItem.amount),
      category: newItem.category,
      date: new Date().toISOString().split('T')[0]
    };

    if (activeTab === 'income') {
      currentData.income.push(item);
    } else {
      currentData.expenses.push(item);
    }

    updateFinancialData(currentData);
    setNewItem({ description: '', amount: '', category: '' });
  };

  const addBudgetItem = () => {
    if (!newBudgetItem.category || !newBudgetItem.budgeted) return;
    
    const currentData = getCurrentMonthData();
    const budgetItem = {
      id: Date.now(),
      category: newBudgetItem.category,
      budgeted: parseFloat(newBudgetItem.budgeted),
      description: newBudgetItem.description,
      date: new Date().toISOString().split('T')[0]
    };

    currentData.budget.push(budgetItem);
    updateFinancialData(currentData);
    setNewBudgetItem({ category: '', budgeted: '', description: '' });
  };

  const deleteBudgetItem = (id) => {
    const currentData = getCurrentMonthData();
    currentData.budget = currentData.budget.filter(item => item.id !== id);
    updateFinancialData(currentData);
  };

  const processSavingsAction = () => {
    if (!savingsAction.amount) return;
    
    const currentData = getCurrentMonthData();
    const amount = parseFloat(savingsAction.amount);
    const savingsEntry = {
      id: Date.now(),
      type: savingsAction.type,
      amount: amount,
      description: savingsAction.description || `Savings ${savingsAction.type === 'add' ? 'deposit' : 'withdrawal'}`,
      date: new Date().toISOString().split('T')[0]
    };

    currentData.savings.push(savingsEntry);
    
    if (savingsAction.type === 'add') {
      currentData.totalSavings = (currentData.totalSavings || 0) + amount;
    } else {
      currentData.totalSavings = Math.max(0, (currentData.totalSavings || 0) - amount);
    }

    updateFinancialData(currentData);
    setSavingsAction({ type: 'add', amount: '', description: '' });
    setEditingSavings(false);
  };

  const updateItem = (type, id, updatedItem) => {
    const currentData = getCurrentMonthData();
    const items = currentData[type];
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updatedItem };
      updateFinancialData(currentData);
    }
    setEditingItem(null);
  };

  const deleteItem = (type, id) => {
    const currentData = getCurrentMonthData();
    currentData[type] = currentData[type].filter(item => item.id !== id);
    updateFinancialData(currentData);
  };

  const calculateTotals = () => {
    const currentData = getCurrentMonthData();
    const totalIncome = currentData.income.reduce((sum, item) => sum + item.amount, 0);
    const totalExpenses = currentData.expenses.reduce((sum, item) => sum + item.amount, 0);
    const totalSavingsTransactions = currentData.savings.reduce((sum, item) => 
      item.type === 'add' ? sum + item.amount : sum - item.amount, 0);
    const currentSavings = currentData.totalSavings || 0;
    const netIncome = totalIncome - totalExpenses - totalSavingsTransactions;
    const savingsRate = totalIncome > 0 ? ((totalSavingsTransactions / totalIncome) * 100) : 0;
    
    return { 
      totalIncome, 
      totalExpenses, 
      netIncome, 
      savingsRate, 
      totalSavingsTransactions,
      currentSavings 
    };
  };

  const getBudgetAnalysis = () => {
    const currentData = getCurrentMonthData();
    const budgetTotal = currentData.budget.reduce((sum, item) => sum + item.budgeted, 0);
    const actualExpenses = currentData.expenses.reduce((sum, item) => sum + item.amount, 0);
    const budgetVariance = budgetTotal - actualExpenses;
    
    const categoryAnalysis = currentData.budget.map(budgetItem => {
      const actualSpent = currentData.expenses
        .filter(expense => expense.category === budgetItem.category)
        .reduce((sum, expense) => sum + expense.amount, 0);
      
      return {
        ...budgetItem,
        actualSpent,
        variance: budgetItem.budgeted - actualSpent,
        utilizationRate: budgetItem.budgeted > 0 ? (actualSpent / budgetItem.budgeted) * 100 : 0
      };
    });

    return { budgetTotal, actualExpenses, budgetVariance, categoryAnalysis };
  };

  const getExpensesByCategory = () => {
    const currentData = getCurrentMonthData();
    const categoryTotals = {};
    
    currentData.expenses.forEach(expense => {
      const category = expense.category || 'Other';
      categoryTotals[category] = (categoryTotals[category] || 0) + expense.amount;
    });
    
    return Object.entries(categoryTotals)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 8);
  };

  const getFinancialHealth = () => {
    const { totalIncome, totalExpenses, netIncome, savingsRate } = calculateTotals();
    const { budgetVariance } = getBudgetAnalysis();
    
    let score = 0;
    let status = 'Critical';
    let color = 'text-red-400';
    
    if (totalIncome > 0) score += 20;
    if (netIncome > 0) score += 25;
    if (savingsRate >= budgetGoals.savingsRate) score += 25;
    if (totalExpenses <= budgetGoals.monthlyBudget) score += 20;
    if (budgetVariance >= 0) score += 10;
    
    if (score >= 80) { status = 'Excellent'; color = 'text-green-400'; }
    else if (score >= 60) { status = 'Good'; color = 'text-yellow-400'; }
    else if (score >= 40) { status = 'Fair'; color = 'text-orange-400'; }
    
    return { score, status, color };
  };

  const { totalIncome, totalExpenses, netIncome, savingsRate, totalSavingsTransactions, currentSavings } = calculateTotals();
  const expensesByCategory = getExpensesByCategory();
  const financialHealth = getFinancialHealth();
  const budgetAnalysis = getBudgetAnalysis();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Executive Header */}
      <div className="bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4 lg:py-6">
            <div className="flex items-center space-x-4">
              <div className="bg-black/20 p-2 rounded-lg">
                <Wallet className="h-8 w-8 text-black" />
              </div>
              <div>
                <h1 className="text-2xl lg:text-4xl font-bold text-black tracking-tight">Money Lodge</h1>
                <p className="text-black/80 text-sm lg:text-base font-medium">Executive Financial Management Suite</p>
                <p className="text-black/60 text-xs">by Empire Domination</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 lg:space-x-4">
              <div className="hidden sm:flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-black/80" />
                <span className="text-black/80 font-medium text-sm">Period:</span>
              </div>
              <select 
                value={selectedMonth} 
                onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                className="bg-black/90 text-yellow-400 border border-yellow-600/50 rounded-lg px-3 py-2 text-sm lg:text-base font-medium shadow-lg"
              >
                {months.map((month, index) => (
                  <option key={index} value={index + 1}>{month}</option>
                ))}
              </select>
              <input
                type="number"
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                className="bg-black/90 text-yellow-400 border border-yellow-600/50 rounded-lg px-3 py-2 w-20 lg:w-24 text-sm lg:text-base font-medium shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-gray-900/95 backdrop-blur-sm border-b border-yellow-600/30 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:hidden flex justify-between items-center py-3">
            <span className="text-yellow-400 font-semibold">
              {months[selectedMonth - 1]} {selectedYear}
            </span>
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="text-yellow-400 p-2"
            >
              <BarChart3 className="h-6 w-6" />
            </button>
          </div>
          
          <nav className={`${showMobileMenu ? 'block' : 'hidden'} lg:block`}>
            <div className="flex flex-col lg:flex-row lg:space-x-8 py-2 lg:py-0">
              {[
                { id: 'dashboard', label: 'Executive Dashboard', icon: PieChart },
                { id: 'income', label: 'Revenue Streams', icon: TrendingUp },
                { id: 'expenses', label: 'Expenditure Analysis', icon: Calculator },
                { id: 'savings', label: 'Savings Management', icon: Wallet },
                { id: 'budgeting', label: 'Budget Planning', icon: ClipboardList },
                { id: 'planning', label: 'Strategic Planning', icon: Target }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => {
                    setActiveTab(id);
                    setShowMobileMenu(false);
                  }}
                  className={`flex items-center space-x-3 px-4 py-3 lg:py-4 border-l-4 lg:border-l-0 lg:border-b-2 transition-all duration-200 ${
                    activeTab === id 
                      ? 'border-yellow-500 bg-yellow-500/10 text-yellow-400' 
                      : 'border-transparent text-gray-400 hover:text-yellow-300 hover:bg-yellow-500/5'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-semibold text-sm lg:text-base">{label}</span>
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="mb-6 lg:mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-yellow-400 mb-2">
              {months[selectedMonth - 1]} {selectedYear}
            </h2>
            <p className="text-gray-400">Monthly Financial Analysis</p>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center space-x-4">
            <div className={`px-4 py-2 rounded-lg bg-gray-800/50 border ${financialHealth.color.replace('text-', 'border-')}`}>
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${financialHealth.color.replace('text-', 'bg-')}`}></div>
                <span className="text-sm font-medium">Health: {financialHealth.status}</span>
              </div>
            </div>
            <div className="px-4 py-2 rounded-lg bg-blue-800/50 border border-blue-600">
              <div className="flex items-center space-x-2">
                <Wallet className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium">Savings: KSh {currentSavings.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {activeTab === 'dashboard' && (
          <div className="space-y-6 lg:space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-green-500/20 p-3 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-green-400" />
                  </div>
                  <span className="text-xs font-medium text-gray-400 uppercase">Revenue</span>
                </div>
                <div>
                  <p className="text-2xl lg:text-3xl font-bold text-green-400">KSh {totalIncome.toLocaleString()}</p>
                  <p className="text-sm text-gray-400">Monthly Income</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-red-500/20 p-3 rounded-lg">
                    <TrendingDown className="h-6 w-6 text-red-400" />
                  </div>
                  <span className="text-xs font-medium text-gray-400 uppercase">Expenses</span>
                </div>
                <div>
                  <p className="text-2xl lg:text-3xl font-bold text-red-400">KSh {totalExpenses.toLocaleString()}</p>
                  <p className="text-sm text-gray-400">Monthly Expenditure</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-blue-500/20 p-3 rounded-lg">
                    <Wallet className="h-6 w-6 text-blue-400" />
                  </div>
                  <span className="text-xs font-medium text-gray-400 uppercase">Savings</span>
                </div>
                <div>
                  <p className="text-2xl lg:text-3xl font-bold text-blue-400">KSh {currentSavings.toLocaleString()}</p>
                  <p className="text-sm text-gray-400">Current Balance</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${netIncome >= 0 ? 'bg-green-500/20' : 'bg-red-500/20'} p-3 rounded-lg`}>
                    <DollarSign className={`h-6 w-6 ${netIncome >= 0 ? 'text-green-400' : 'text-red-400'}`} />
                  </div>
                  <span className="text-xs font-medium text-gray-400 uppercase">Net Flow</span>
                </div>
                <div>
                  <p className={`text-2xl lg:text-3xl font-bold ${netIncome >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    KSh {netIncome.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-400">Available Cash</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-yellow-400">Monthly Spending Analysis</h3>
                  <PieChart className="h-6 w-6 text-yellow-400/60" />
                </div>
                <div className="space-y-4">
                  {expensesByCategory.length > 0 ? expensesByCategory.map(([category, amount]) => (
                    <div key={category} className="flex items-center justify-between p-3 bg-black/30 rounded-lg">
                      <div className="flex-1">
                        <span className="text-white font-medium">{category}</span>
                        <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                          <div 
                            className="bg-gradient-to-r from-yellow-500 to-yellow-400 h-2 rounded-full" 
                            style={{ width: `${totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="ml-4 text-right">
                        <span className="text-white font-bold">KSh {amount.toLocaleString()}</span>
                        <p className="text-sm text-gray-400">{totalExpenses > 0 ? ((amount / totalExpenses) * 100).toFixed(1) : 0}%</p>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-8 text-gray-400">
                      <Calculator className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No expenses recorded this month</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-yellow-400">Financial Health Assessment</h3>
                  <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
                    financialHealth.status === 'Excellent' ? 'bg-green-500/20 border border-green-500/30' :
                    financialHealth.status === 'Good' ? 'bg-yellow-500/20 border border-yellow-500/30' :
                    financialHealth.status === 'Fair' ? 'bg-orange-500/20 border border-orange-500/30' :
                    'bg-red-500/20 border border-red-500/30'
                  }`}>
                    {financialHealth.status === 'Excellent' ? <CheckCircle className="h-5 w-5 text-green-400" /> :
                     financialHealth.status === 'Good' ? <Info className="h-5 w-5 text-yellow-400" /> :
                     <AlertTriangle className="h-5 w-5 text-red-400" />}
                    <span className={`font-semibold ${financialHealth.color}`}>
                      {financialHealth.status} ({financialHealth.score}/100)
                    </span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-black/40 rounded-lg">
                    <span className="text-gray-300">Budget Adherence:</span>
                    <span className={`font-bold flex items-center space-x-2 ${totalExpenses <= budgetGoals.monthlyBudget ? 'text-green-400' : 'text-red-400'}`}>
                      {totalExpenses <= budgetGoals.monthlyBudget ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
                      <span>{totalExpenses <= budgetGoals.monthlyBudget ? 'On Track' : 'Over Budget'}</span>
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-black/40 rounded-lg">
                    <span className="text-gray-300">Savings Rate:</span>
                    <span className={`font-bold ${savingsRate >= budgetGoals.savingsRate ? 'text-green-400' : 'text-yellow-400'}`}>
                      {savingsRate.toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-black/40 rounded-lg">
                    <span className="text-gray-300">Emergency Coverage:</span>
                    <span className="font-bold text-blue-400">
                      {totalExpenses > 0 ? `${(currentSavings / totalExpenses).toFixed(1)} months` : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'savings' && (
          <div className="space-y-6 lg:space-y-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-yellow-400">Savings Account Management</h3>
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-400">KSh {currentSavings.toLocaleString()}</div>
                  <div className="text-sm text-gray-400">Current Balance</div>
                </div>
              </div>

              {!editingSavings ? (
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => {
                      setEditingSavings(true);
                      setSavingsAction({ type: 'add', amount: '', description: '' });
                    }}
                    className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors"
                  >
                    <PlusCircle size={20} />
                    <span>Add to Savings</span>
                  </button>
                  <button
                    onClick={() => {
                      setEditingSavings(true);
                      setSavingsAction({ type: 'withdraw', amount: '', description: '' });
                    }}
                    className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors"
                  >
                    <MinusCircle size={20} />
                    <span>Withdraw from Savings</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        {savingsAction.type === 'add' ? 'Deposit Amount' : 'Withdrawal Amount'} (KSh)
                      </label>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={savingsAction.amount}
                        onChange={(e) => setSavingsAction(prev => ({ ...prev, amount: e.target.value }))}
                        className="w-full bg-black/50 border border-yellow-600/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-300 mb-2">Description (Optional)</label>
                      <input
                        type="text"
                        placeholder={`Reason for ${savingsAction.type === 'add' ? 'deposit' : 'withdrawal'}...`}
                        value={savingsAction.description}
                        onChange={(e) => setSavingsAction(prev => ({ ...prev, description: e.target.value }))}
                        className="w-full bg-black/50 border border-yellow-600/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <button
                      onClick={processSavingsAction}
                      className={`flex items-center space-x-2 px-6 py-3 rounded-lg text-white font-medium transition-colors ${
                        savingsAction.type === 'add' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
                      }`}
                    >
                      <Save size={20} />
                      <span>{savingsAction.type === 'add' ? 'Deposit' : 'Withdraw'}</span>
                    </button>
                    <button
                      onClick={() => {
                        setEditingSavings(false);
                        setSavingsAction({ type: 'add', amount: '', description: '' });
                      }}
                      className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition-colors"
                    >
                      <X size={20} />
                      <span>Cancel</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-yellow-400 mb-6">Savings Transaction History</h3>
              <div className="space-y-4">
                {getCurrentMonthData().savings.map(transaction => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-black/40 rounded-lg border border-gray-700/50">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-lg ${transaction.type === 'add' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                        {transaction.type === 'add' ? (
                          <PlusCircle className="h-5 w-5 text-green-400" />
                        ) : (
                          <MinusCircle className="h-5 w-5 text-red-400" />
                        )}
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{transaction.description}</h4>
                        <p className="text-gray-400 text-sm">{new Date(transaction.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`font-bold text-lg ${transaction.type === 'add' ? 'text-green-400' : 'text-red-400'}`}>
                      {transaction.type === 'add' ? '+' : '-'}KSh {transaction.amount.toLocaleString()}
                    </span>
                  </div>
                ))}
                {getCurrentMonthData().savings.length === 0 && (
                  <div className="text-center py-12 text-gray-400">
                    <Wallet className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <h4 className="text-xl font-semibold mb-2">No Savings Transactions</h4>
                    <p className="text-gray-500">Start managing your savings by adding deposits or withdrawals above.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'budgeting' && (
          <div className="space-y-6 lg:space-y-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-yellow-400 mb-6">Create Budget Plan</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                  <select
                    value={newBudgetItem.category}
                    onChange={(e) => setNewBudgetItem(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full bg-black/50 border border-yellow-600/30 rounded-lg px-4 py-3 text-white focus:border-yellow-500 focus:outline-none transition-colors"
                  >
                    <option value="">Select Category</option>
                    {budgetCategories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Budgeted Amount (KSh)</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={newBudgetItem.budgeted}
                    onChange={(e) => setNewBudgetItem(prev => ({ ...prev, budgeted: e.target.value }))}
                    className="w-full bg-black/50 border border-yellow-600/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Description (Optional)</label>
                  <input
                    type="text"
                    placeholder="Budget notes..."
                    value={newBudgetItem.description}
                    onChange={(e) => setNewBudgetItem(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full bg-black/50 border border-yellow-600/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={addBudgetItem}
                    className="w-full bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-black font-bold py-3 px-6 rounded-lg flex items-center justify-center space-x-2 transition-all duration-200 shadow-lg"
                  >
                    <Plus size={20} />
                    <span>Add Budget</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-yellow-400 mb-6">Budget Performance Analysis</h3>
              <div className="space-y-4">
                {budgetAnalysis.categoryAnalysis.map(item => (
                  <div key={item.id} className="p-4 bg-black/40 rounded-lg border border-gray-700/50">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
                      <div className="flex items-center space-x-4">
                        <h4 className="text-white font-semibold text-lg">{item.category}</h4>
                        {item.description && <p className="text-gray-400 text-sm">({item.description})</p>}
                      </div>
                      <button
                        onClick={() => deleteBudgetItem(item.id)}
                        className="text-red-400 hover:text-red-300 p-2 rounded-lg bg-red-400/10 hover:bg-red-400/20 transition-colors self-start sm:self-center"
                        title="Delete budget item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-3">
                      <div className="text-center p-3 bg-blue-500/10 rounded-lg">
                        <div className="text-lg font-bold text-blue-400">KSh {item.budgeted.toLocaleString()}</div>
                        <div className="text-xs text-gray-400">Budgeted</div>
                      </div>
                      <div className="text-center p-3 bg-red-500/10 rounded-lg">
                        <div className="text-lg font-bold text-red-400">KSh {item.actualSpent.toLocaleString()}</div>
                        <div className="text-xs text-gray-400">Spent</div>
                      </div>
                      <div className="text-center p-3 bg-gray-500/10 rounded-lg">
                        <div className={`text-lg font-bold ${item.variance >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          KSh {Math.abs(item.variance).toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-400">{item.variance >= 0 ? 'Under' : 'Over'}</div>
                      </div>
                      <div className="text-center p-3 bg-yellow-500/10 rounded-lg">
                        <div className={`text-lg font-bold ${item.utilizationRate <= 100 ? 'text-green-400' : 'text-red-400'}`}>
                          {item.utilizationRate.toFixed(1)}%
                        </div>
                        <div className="text-xs text-gray-400">Utilized</div>
                      </div>
                    </div>
                    
                    <div className="w-full bg-gray-700 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${item.utilizationRate <= 100 ? 'bg-green-500' : 'bg-red-500'}`}
                        style={{ width: `${Math.min(100, item.utilizationRate)}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
                
                {budgetAnalysis.categoryAnalysis.length === 0 && (
                  <div className="text-center py-12 text-gray-400">
                    <ClipboardList className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <h4 className="text-xl font-semibold mb-2">No Budget Items</h4>
                    <p className="text-gray-500">Create your first budget plan above to start tracking your spending goals.</p>
                  </div>
                )}
              </div>
            </div>

            {budgetAnalysis.categoryAnalysis.length > 0 && (
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
                <h3 className="text-xl font-bold text-yellow-400 mb-6">Monthly Budget Summary</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-black/40 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-blue-400 mb-1">
                      KSh {budgetAnalysis.budgetTotal.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-400">Total Budgeted</div>
                  </div>
                  <div className="bg-black/40 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-red-400 mb-1">
                      KSh {budgetAnalysis.actualExpenses.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-400">Actual Spent</div>
                  </div>
                  <div className="bg-black/40 rounded-lg p-4 text-center">
                    <div className={`text-2xl font-bold mb-1 ${budgetAnalysis.budgetVariance >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {budgetAnalysis.budgetVariance >= 0 ? '+' : ''}KSh {budgetAnalysis.budgetVariance.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-400">Budget Variance</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {(activeTab === 'income' || activeTab === 'expenses') && (
          <div className="space-y-6 lg:space-y-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-yellow-400 mb-6">
                Add New {activeTab === 'income' ? 'Revenue Entry' : 'Expense Entry'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="lg:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                  <input
                    type="text"
                    placeholder={`Enter ${activeTab} description...`}
                    value={newItem.description}
                    onChange={(e) => setNewItem(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full bg-black/50 border border-yellow-600/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Amount (KSh)</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={newItem.amount}
                    onChange={(e) => setNewItem(prev => ({ ...prev, amount: e.target.value }))}
                    className="w-full bg-black/50 border border-yellow-600/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                  <select
                    value={newItem.category}
                    onChange={(e) => setNewItem(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full bg-black/50 border border-yellow-600/30 rounded-lg px-4 py-3 text-white focus:border-yellow-500 focus:outline-none transition-colors"
                  >
                    <option value="">Select Category</option>
                    {(activeTab === 'income' ? incomeCategories : expenseCategories).map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-6">
                <button
                  onClick={addItem}
                  className="bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-black font-bold py-3 px-8 rounded-lg flex items-center space-x-2 transition-all duration-200 shadow-lg"
                >
                  <Plus size={20} />
                  <span>Add {activeTab === 'income' ? 'Income' : 'Expense'}</span>
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-yellow-400 mb-6">
                {activeTab === 'income' ? 'Revenue' : 'Expense'} Entries
              </h3>
              <div className="space-y-4">
                {getCurrentMonthData()[activeTab === 'income' ? 'income' : 'expenses'].map(item => (
                  <div key={item.id} className="bg-black/40 backdrop-blur-sm rounded-lg p-4 border border-gray-700/50">
                    {editingItem === item.id ? (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => updateItem(
                            activeTab === 'income' ? 'income' : 'expenses',
                            item.id,
                            { description: e.target.value }
                          )}
                          className="bg-gray-800/50 border border-yellow-600/30 rounded-lg px-3 py-2 text-white"
                        />
                        <input
                          type="number"
                          value={item.amount}
                          onChange={(e) => updateItem(
                            activeTab === 'income' ? 'income' : 'expenses',
                            item.id,
                            { amount: parseFloat(e.target.value) || 0 }
                          )}
                          className="bg-gray-800/50 border border-yellow-600/30 rounded-lg px-3 py-2 text-white"
                        />
                        <select
                          value={item.category || ''}
                          onChange={(e) => updateItem(
                            activeTab === 'income' ? 'income' : 'expenses',
                            item.id,
                            { category: e.target.value }
                          )}
                          className="bg-gray-800/50 border border-yellow-600/30 rounded-lg px-3 py-2 text-white"
                        >
                          {(activeTab === 'income' ? incomeCategories : expenseCategories).map(category => (
                            <option key={category} value={category}>{category}</option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-3 sm:space-y-0">
                        <div className="flex-1">
                          <h4 className="text-white font-semibold text-lg">{item.description}</h4>
                          <p className="text-gray-400 text-sm">{item.category || 'Uncategorized'}</p>
                          <p className="text-gray-500 text-xs">{new Date(item.date).toLocaleDateString()}</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <span className={`font-bold text-xl ${activeTab === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                            KSh {item.amount.toLocaleString()}
                          </span>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => setEditingItem(editingItem === item.id ? null : item.id)}
                              className="text-yellow-400 hover:text-yellow-300 p-2 rounded-lg bg-yellow-400/10 hover:bg-yellow-400/20 transition-colors"
                              title={editingItem === item.id ? "Save changes" : "Edit entry"}
                            >
                              {editingItem === item.id ? <Save size={18} /> : <Edit3 size={18} />}
                            </button>
                            <button
                              onClick={() => deleteItem(activeTab === 'income' ? 'income' : 'expenses', item.id)}
                              className="text-red-400 hover:text-red-300 p-2 rounded-lg bg-red-400/10 hover:bg-red-400/20 transition-colors"
                              title="Delete entry"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {getCurrentMonthData()[activeTab === 'income' ? 'income' : 'expenses'].length === 0 && (
                  <div className="text-center py-12 text-gray-400">
                    <div className="mb-4">
                      {activeTab === 'income' ? (
                        <TrendingUp className="h-16 w-16 mx-auto opacity-50" />
                      ) : (
                        <Calculator className="h-16 w-16 mx-auto opacity-50" />
                      )}
                    </div>
                    <h4 className="text-xl font-semibold mb-2">No {activeTab === 'income' ? 'Revenue' : 'Expenses'} Yet</h4>
                    <p className="text-gray-500">
                      Start by adding your first {activeTab === 'income' ? 'income entry' : 'expense'} above to begin tracking your financial flow.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'planning' && (
          <div className="space-y-6 lg:space-y-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-yellow-400">Strategic Financial Goals</h3>
                <Target className="h-6 w-6 text-yellow-400/60" />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Target Savings Rate (%)</label>
                  <input
                    type="number"
                    value={budgetGoals.savingsRate}
                    onChange={(e) => setBudgetGoals(prev => ({ ...prev, savingsRate: parseFloat(e.target.value) || 0 }))}
                    className="w-full bg-black/50 border border-yellow-600/30 rounded-lg px-4 py-3 text-white focus:border-yellow-500 focus:outline-none transition-colors"
                    placeholder="20"
                  />
                  <p className="text-xs text-gray-500 mt-1">Industry standard: 20-30%</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Emergency Fund Target (KSh)</label>
                  <input
                    type="number"
                    value={budgetGoals.emergencyFundGoal}
                    onChange={(e) => setBudgetGoals(prev => ({ ...prev, emergencyFundGoal: parseFloat(e.target.value) || 0 }))}
                    className="w-full bg-black/50 border border-yellow-600/30 rounded-lg px-4 py-3 text-white focus:border-yellow-500 focus:outline-none transition-colors"
                    placeholder="50000"
                  />
                  <p className="text-xs text-gray-500 mt-1">Recommended: 3-6 months expenses</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Monthly Budget Limit (KSh)</label>
                  <input
                    type="number"
                    value={budgetGoals.monthlyBudget}
                    onChange={(e) => setBudgetGoals(prev => ({ ...prev, monthlyBudget: parseFloat(e.target.value) || 0 }))}
                    className="w-full bg-black/50 border border-yellow-600/30 rounded-lg px-4 py-3 text-white focus:border-yellow-500 focus:outline-none transition-colors"
                    placeholder="30000"
                  />
                  <p className="text-xs text-gray-500 mt-1">Maximum monthly expenditure</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-600/30 rounded-xl p-6 shadow-xl">
              <h3 className="text-xl font-bold text-yellow-400 mb-6">50/30/20 Budget Framework</h3>
              <div className="space-y-4">
                <div className="bg-black/40 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Needs (50%)</span>
                    <span className="font-bold text-blue-400">KSh {(totalIncome * 0.5).toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div 
                      className="bg-blue-500 h-3 rounded-full" 
                      style={{ width: `${Math.min(100, totalIncome > 0 ? (totalExpenses / (totalIncome * 0.5)) * 100 : 0)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Housing, food, utilities, transportation</p>
                </div>
                
                <div className="bg-black/40 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Wants (30%)</span>
                    <span className="font-bold text-purple-400">KSh {(totalIncome * 0.3).toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div className="bg-purple-500 h-3 rounded-full" style={{ width: '0%' }}></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Entertainment, dining out, hobbies</p>
                </div>
                
                <div className="bg-black/40 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300">Savings (20%)</span>
                    <span className="font-bold text-green-400">KSh {(totalIncome * 0.2).toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div 
                      className="bg-green-500 h-3 rounded-full" 
                      style={{ width: `${Math.min(100, totalIncome > 0 ? (totalSavingsTransactions / (totalIncome * 0.2)) * 100 : 0)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Emergency fund, investments, debt repayment</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MoneyLodgeApp;
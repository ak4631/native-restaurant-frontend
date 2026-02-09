export const MemberWalletScreen = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 pb-32">
        <div className="flex items-center gap-4 mb-8">
          <button className="bg-white/20 p-2 rounded-full">
            <X size={20} />
          </button>
          <h1 className="text-xl font-bold">My Wallet</h1>
        </div>
        
        {/* Balance Card */}
        <Card className="bg-white/10 backdrop-blur-md border border-white/20 text-white">
          <div className="text-center mb-6">
            <p className="text-purple-200 text-sm mb-2">Available Balance</p>
            <div className="text-5xl font-bold mb-4">₹2,450</div>
            <div className="flex gap-3 justify-center">
              <button className="bg-white text-purple-600 px-6 py-2 rounded-lg font-medium">
                Add Money
              </button>
              <button className="bg-white/20 backdrop-blur-sm px-6 py-2 rounded-lg font-medium">
                Send
              </button>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Transaction History */}
      <div className="px-6 -mt-20">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Recent Transactions</h3>
          <button className="text-purple-600 text-sm font-medium">View All</button>
        </div>
        
        <div className="space-y-3 mb-20">
          <Card className="hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Plus className="text-green-600" size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">Money Added</h4>
                <p className="text-xs text-gray-500">Oct 10, 2025 • 3:45 PM</p>
              </div>
              <div className="text-right">
                <div className="font-bold text-green-600">+₹500</div>
                <p className="text-xs text-gray-500">UPI</p>
              </div>
            </div>
          </Card>
          
          <Card className="hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <ShoppingBag className="text-red-600" size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">Spice Garden</h4>
                <p className="text-xs text-gray-500">Oct 9, 2025 • 8:20 PM</p>
              </div>
              <div className="text-right">
                <div className="font-bold text-red-600">-₹450</div>
                <p className="text-xs text-gray-500">Payment</p>
              </div>
            </div>
          </Card>
          
          <Card className="hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Gift className="text-green-600" size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">Cashback Received</h4>
                <p className="text-xs text-gray-500">Oct 9, 2025 • 8:25 PM</p>
              </div>
              <div className="text-right">
                <div className="font-bold text-green-600">+₹45</div>
                <p className="text-xs text-gray-500">Reward</p>
              </div>
            </div>
          </Card>
          
          <Card className="hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Users className="text-purple-600" size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">Referral Bonus</h4>
                <p className="text-xs text-gray-500">Oct 8, 2025 • 2:15 PM</p>
              </div>
              <div className="text-right">
                <div className="font-bold text-green-600">+₹100</div>
                <p className="text-xs text-gray-500">Referral</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
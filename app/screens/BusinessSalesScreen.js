export const BusinessSalesScreen = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center gap-4 mb-4">
          <button className="p-2">
            <X size={20} />
          </button>
          <h1 className="text-xl font-bold text-gray-800">Sales History</h1>
        </div>
        
        {/* Date Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium whitespace-nowrap">
            Today
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium whitespace-nowrap">
            This Week
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium whitespace-nowrap">
            This Month
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium whitespace-nowrap">
            Custom
          </button>
        </div>
      </div>
      
      {/* Stats Summary */}
      <div className="p-6">
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Card className="text-center">
            <div className="text-2xl font-bold text-gray-800">₹5,450</div>
            <div className="text-xs text-gray-600 mt-1">Total Sales</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-gray-800">28</div>
            <div className="text-xs text-gray-600 mt-1">Orders</div>
          </Card>
          <Card className="text-center">
            <div className="text-2xl font-bold text-gray-800">₹195</div>
            <div className="text-xs text-gray-600 mt-1">Avg Order</div>
          </Card>
        </div>
        
        {/* Sales List */}
        <div className="mb-4">
          <h3 className="text-sm font-bold text-gray-800 mb-3">Today's Transactions</h3>
        </div>
        
        <div className="space-y-3 mb-20">
          <Card className="border-l-4 border-green-500">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-gray-800">#ORD-2847</h4>
                  <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-medium">
                    Completed
                  </span>
                </div>
                <p className="text-sm text-gray-600">Priya Sharma</p>
                <p className="text-xs text-gray-500">Table 5 • Dine-in</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-gray-800">₹850</div>
                <p className="text-xs text-gray-500">3:45 PM</p>
              </div>
            </div>
            <div className="flex gap-2 text-xs text-gray-600 mt-2 pt-2 border-t border-gray-100">
              <span>30% Discount Applied</span>
              <span>•</span>
              <span>Points Earned: 85</span>
            </div>
          </Card>
          
          <Card className="border-l-4 border-green-500">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-gray-800">#ORD-2846</h4>
                  <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-medium">
                    Completed
                  </span>
                </div>
                <p className="text-sm text-gray-600">Amit Patel</p>
                <p className="text-xs text-gray-500">Takeaway</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-gray-800">₹620</div>
                <p className="text-xs text-gray-500">2:30 PM</p>
              </div>
            </div>
            <div className="flex gap-2 text-xs text-gray-600 mt-2 pt-2 border-t border-gray-100">
              <span>Wallet Payment</span>
              <span>•</span>
              <span>Points Earned: 62</span>
            </div>
          </Card>
          
          <Card className="border-l-4 border-yellow-500">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-gray-800">#ORD-2845</h4>
                  <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded text-xs font-medium">
                    Pending
                  </span>
                </div>
                <p className="text-sm text-gray-600">Sneha Gupta</p>
                <p className="text-xs text-gray-500">Table 8 • Dine-in</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-gray-800">₹1,250</div>
                <p className="text-xs text-gray-500">1:15 PM</p>
              </div>
            </div>
            <div className="flex gap-2 text-xs text-gray-600 mt-2 pt-2 border-t border-gray-100">
              <span>Free Dessert Gift Applied</span>
            </div>
          </Card>
          
          <Card className="border-l-4 border-red-500">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-gray-800">#ORD-2844</h4>
                  <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs font-medium">
                    Cancelled
                  </span>
                </div>
                <p className="text-sm text-gray-600">Rohan Singh</p>
                <p className="text-xs text-gray-500">Delivery</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-gray-400">₹450</div>
                <p className="text-xs text-gray-500">12:00 PM</p>
              </div>
            </div>
            <div className="flex gap-2 text-xs text-red-600 mt-2 pt-2 border-t border-gray-100">
              <span>Order cancelled by customer</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
export const BusinessDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Spice Garden</h1>
            <p className="text-gray-600 text-sm">Restaurant Dashboard</p>
          </div>
          <button className="bg-purple-600 text-white p-2 rounded-lg">
            <Settings size={20} />
          </button>
        </div>
      </div>
      
      {/* Stats */}
      <div className="p-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="flex justify-between items-start mb-2">
              <span className="text-blue-100 text-sm">Total Sales</span>
              <TrendingUp size={20} />
            </div>
            <div className="text-3xl font-bold mb-1">₹45,320</div>
            <div className="text-blue-100 text-xs">+12% from last month</div>
          </Card>
          
          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="flex justify-between items-start mb-2">
              <span className="text-green-100 text-sm">Active Offers</span>
              <Tag size={20} />
            </div>
            <div className="text-3xl font-bold mb-1">6</div>
            <div className="text-green-100 text-xs">2 expiring soon</div>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="flex justify-between items-start mb-2">
              <span className="text-purple-100 text-sm">Members</span>
              <Users size={20} />
            </div>
            <div className="text-3xl font-bold mb-1">1,234</div>
            <div className="text-purple-100 text-xs">+45 this week</div>
          </Card>
          
          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <div className="flex justify-between items-start mb-2">
              <span className="text-orange-100 text-sm">Avg Rating</span>
              <Star size={20} />
            </div>
            <div className="text-3xl font-bold mb-1">4.7</div>
            <div className="text-orange-100 text-xs">From 892 reviews</div>
          </Card>
        </div>
        
        {/* Wallet Balance */}
        <Card className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <span className="text-gray-600 text-sm">Wallet Balance</span>
              <div className="text-2xl font-bold text-gray-800">₹8,750</div>
            </div>
            <Wallet className="text-purple-600" size={32} />
          </div>
          <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium">
            Withdraw Funds
          </button>
        </Card>
        
        {/* Active Offers */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-bold text-gray-800">Active Offers</h3>
            <button className="text-purple-600 text-sm font-medium flex items-center gap-1">
              <Plus size={16} />
              Create New
            </button>
          </div>
          
          <div className="space-y-3">
            <Card className="border-l-4 border-purple-600">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-gray-800">30% Off Weekend Special</h4>
                  <p className="text-sm text-gray-600">Valid on orders above ₹500</p>
                </div>
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-medium">
                  Active
                </span>
              </div>
              <div className="flex gap-4 text-xs text-gray-500 mt-2">
                <span>124 redemptions</span>
                <span>Expires: Dec 31, 2025</span>
              </div>
            </Card>
            
            <Card className="border-l-4 border-indigo-600">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-gray-800">Free Dessert Combo</h4>
                  <p className="text-sm text-gray-600">With main course purchase</p>
                </div>
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-medium">
                  Active
                </span>
              </div>
              <div className="flex gap-4 text-xs text-gray-500 mt-2">
                <span>87 redemptions</span>
                <span>Expires: Dec 15, 2025</span>
              </div>
            </Card>
          </div>
        </div>
        
        {/* Recent Reviews */}
        <div className="mb-20">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Recent Reviews</h3>
          <div className="space-y-3">
            <Card>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-medium text-gray-800">Priya Sharma</h4>
                  <div className="flex gap-1 mt-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />)}
                  </div>
                </div>
                <span className="text-xs text-gray-500">2 days ago</span>
              </div>
              <p className="text-sm text-gray-600">Amazing food and great ambiance! The staff was very courteous.</p>
            </Card>
            
            <Card>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-medium text-gray-800">Amit Patel</h4>
                  <div className="flex gap-1 mt-1">
                    {[1,2,3,4].map(i => <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />)}
                    <Star size={14} className="text-gray-300" />
                  </div>
                </div>
                <span className="text-xs text-gray-500">5 days ago</span>
              </div>
              <p className="text-sm text-gray-600">Good food but service was a bit slow during peak hours.</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

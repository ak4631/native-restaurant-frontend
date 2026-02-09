export const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-indigo-200 text-sm">RewardsHub Management</p>
          </div>
          <button className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
            <Menu size={24} />
          </button>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-3">
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 text-center">
            <Users size={20} className="mx-auto mb-1" />
            <div className="text-xl font-bold">5,423</div>
            <div className="text-xs text-indigo-200">Members</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 text-center">
            <ShoppingBag size={20} className="mx-auto mb-1" />
            <div className="text-xl font-bold">234</div>
            <div className="text-xs text-indigo-200">Businesses</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 text-center">
            <Tag size={20} className="mx-auto mb-1" />
            <div className="text-xl font-bold">1,245</div>
            <div className="text-xs text-indigo-200">Offers</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 text-center">
            <Activity size={20} className="mx-auto mb-1" />
            <div className="text-xl font-bold">₹12M</div>
            <div className="text-xs text-indigo-200">Revenue</div>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        {/* Management Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Wallet className="text-purple-600 mb-3" size={32} />
            <h3 className="font-bold text-gray-800 mb-1">Wallet Management</h3>
            <p className="text-sm text-gray-600">Monitor transactions & balances</p>
          </Card>
          
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Tag className="text-indigo-600 mb-3" size={32} />
            <h3 className="font-bold text-gray-800 mb-1">Offers & Schemes</h3>
            <p className="text-sm text-gray-600">Create and manage offers</p>
          </Card>
          
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Users className="text-blue-600 mb-3" size={32} />
            <h3 className="font-bold text-gray-800 mb-1">User Management</h3>
            <p className="text-sm text-gray-600">Manage members & businesses</p>
          </Card>
          
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Mail className="text-green-600 mb-3" size={32} />
            <h3 className="font-bold text-gray-800 mb-1">Notifications</h3>
            <p className="text-sm text-gray-600">SMS & Email campaigns</p>
          </Card>
        </div>
        
        {/* Payment Gateways */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Payment Gateways</h3>
          <Card>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-800">Razorpay</h4>
                  <p className="text-xs text-gray-600">Integration active</p>
                </div>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                  Connected
                </span>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-800">Stripe</h4>
                  <p className="text-xs text-gray-600">Integration active</p>
                </div>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                  Connected
                </span>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-800">PayU</h4>
                  <p className="text-xs text-gray-600">Integration pending</p>
                </div>
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-medium">
                  Pending
                </span>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Recent Activity */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Recent Activity</h3>
          <Card>
            <div className="space-y-3">
              <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Plus className="text-green-600" size={16} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800 font-medium">New business registered</p>
                  <p className="text-xs text-gray-500">The Royal Banquet joined the platform</p>
                  <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Tag className="text-blue-600" size={16} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800 font-medium">Offer campaign launched</p>
                  <p className="text-xs text-gray-500">Diwali Special - 40% discount campaign</p>
                  <p className="text-xs text-gray-400 mt-1">5 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Users className="text-purple-600" size={16} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800 font-medium">Member milestone reached</p>
                  <p className="text-xs text-gray-500">5,000+ active members on platform</p>
                  <p className="text-xs text-gray-400 mt-1">1 day ago</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
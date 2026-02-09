export const MemberHomeScreen = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 pb-20">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-purple-200 text-sm">Welcome back,</p>
            <h2 className="text-2xl font-bold">Rajesh Kumar</h2>
          </div>
          <div className="flex gap-3">
            <button className="bg-white/20 p-2 rounded-full"><Bell size={20} /></button>
            <button className="bg-white/20 p-2 rounded-full"><User size={20} /></button>
          </div>
        </div>
        
        {/* Wallet Card */}
        <Card className="bg-white/10 backdrop-blur-md border border-white/20 text-white">
          <div className="flex justify-between items-center mb-2">
            <span className="text-purple-200">Wallet Balance</span>
            <Wallet size={20} />
          </div>
          <div className="text-3xl font-bold mb-4">₹2,450</div>
          <div className="flex gap-2">
            <button className="flex-1 bg-white text-purple-600 py-2 rounded-lg font-medium text-sm">
              Add Money
            </button>
            <button className="flex-1 bg-white/20 backdrop-blur-sm py-2 rounded-lg font-medium text-sm">
              History
            </button>
          </div>
        </Card>
      </div>
      
      {/* Content */}
      <div className="px-6 -mt-8">
        {/* Rewards Section */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-bold text-gray-800">My Rewards</h3>
            <a href="#" className="text-purple-600 text-sm font-medium">See All</a>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Card className="text-center">
              <Gift className="text-purple-600 mx-auto mb-2" size={24} />
              <div className="text-2xl font-bold text-gray-800">12</div>
              <div className="text-xs text-gray-600">Gifts</div>
            </Card>
            <Card className="text-center">
              <Tag className="text-indigo-600 mx-auto mb-2" size={24} />
              <div className="text-2xl font-bold text-gray-800">8</div>
              <div className="text-xs text-gray-600">Offers</div>
            </Card>
            <Card className="text-center">
              <Star className="text-yellow-500 mx-auto mb-2" size={24} />
              <div className="text-2xl font-bold text-gray-800">850</div>
              <div className="text-xs text-gray-600">Points</div>
            </Card>
          </div>
        </div>
        
        {/* Location-based Offers */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-bold text-gray-800">Offers Near You</h3>
            <MapPin className="text-purple-600" size={20} />
          </div>
          <div className="space-y-3">
            <Card className="flex items-center gap-4 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center text-white font-bold text-2xl">
                30%
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800">Spice Garden Restaurant</h4>
                <p className="text-sm text-gray-600">Get 30% off on orders above ₹500</p>
                <div className="flex items-center gap-1 mt-1">
                  <MapPin size={14} className="text-gray-400" />
                  <span className="text-xs text-gray-500">1.2 km away</span>
                </div>
              </div>
            </Card>
            
            <Card className="flex items-center gap-4 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-lg flex items-center justify-center text-white font-bold">
                <Gift size={32} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800">Café Delight</h4>
                <p className="text-sm text-gray-600">Free dessert with main course</p>
                <div className="flex items-center gap-1 mt-1">
                  <MapPin size={14} className="text-gray-400" />
                  <span className="text-xs text-gray-500">0.8 km away</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
        
        {/* Referral Section */}
        <Card className="bg-gradient-to-r from-green-400 to-emerald-500 text-white mb-20">
          <h3 className="font-bold text-lg mb-2">Refer & Earn ₹100</h3>
          <p className="text-sm text-green-50 mb-4">Invite friends and get ₹100 when they sign up</p>
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm p-3 rounded-lg">
            <span className="flex-1 font-mono text-sm">REF-RAJ2024</span>
            <button className="bg-white text-green-600 px-4 py-1 rounded font-medium text-sm">
              Share
            </button>
          </div>
        </Card>
      </div>
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3">
        <div className="flex justify-around items-center">
          <button className="flex flex-col items-center gap-1 text-purple-600">
            <Home size={24} />
            <span className="text-xs font-medium">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <Search size={24} />
            <span className="text-xs">Explore</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <Wallet size={24} />
            <span className="text-xs">Wallet</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <User size={24} />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const MemberProfileScreen = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6">
        <div className="flex items-center gap-4 mb-6">
          <button className="bg-white/20 p-2 rounded-full">
            <X size={20} />
          </button>
          <h1 className="text-xl font-bold">Profile</h1>
        </div>
        
        {/* Profile Info */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-3xl font-bold">
            RK
          </div>
          <div>
            <h2 className="text-xl font-bold">Rajesh Kumar</h2>
            <p className="text-purple-200 text-sm">rajesh.kumar@email.com</p>
            <p className="text-purple-200 text-sm">+91 98765 43210</p>
          </div>
        </div>
        
        {/* Loyalty Points */}
        <Card className="bg-white/10 backdrop-blur-md border border-white/20 text-white">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-purple-200 text-sm">Loyalty Points</p>
              <div className="text-3xl font-bold">850</div>
            </div>
            <Star size={40} className="text-yellow-400 fill-yellow-400" />
          </div>
        </Card>
      </div>
      
      {/* Menu Options */}
      <div className="p-6 space-y-3 mb-20">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <User size={20} className="text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">Edit Profile</h3>
              <p className="text-xs text-gray-500">Update your personal information</p>
            </div>
          </div>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Gift size={20} className="text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">My Rewards</h3>
              <p className="text-xs text-gray-500">View all your gifts and rewards</p>
            </div>
          </div>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
              <Star size={20} className="text-orange-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">My Reviews</h3>
              <p className="text-xs text-gray-500">See all your ratings and reviews</p>
            </div>
          </div>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Users size={20} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">Referrals</h3>
              <p className="text-xs text-gray-500">Invite friends and earn rewards</p>
            </div>
          </div>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
              <Bell size={20} className="text-indigo-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">Notifications</h3>
              <p className="text-xs text-gray-500">Manage notification preferences</p>
            </div>
          </div>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <Settings size={20} className="text-gray-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">Settings</h3>
              <p className="text-xs text-gray-500">App preferences and security</p>
            </div>
          </div>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow cursor-pointer border border-red-200">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <LogIn size={20} className="text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-red-600">Logout</h3>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export const MemberAuthScreen = () => {
  const [isLogin, setIsLogin] = useState(true);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-indigo-100 p-6 flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Gift className="text-white" size={40} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">RewardsHub</h1>
          <p className="text-gray-600 mt-2">Your loyalty companion</p>
        </div>
        
        <Card>
          <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-md font-medium transition-all ${isLogin ? 'bg-white text-purple-600 shadow' : 'text-gray-600'}`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-md font-medium transition-all ${!isLogin ? 'bg-white text-purple-600 shadow' : 'text-gray-600'}`}
            >
              Register
            </button>
          </div>
          
          {!isLogin && <Input label="Full Name" placeholder="John Doe" icon={User} />}
          <Input label="Email" type="email" placeholder="you@example.com" icon={Mail} />
          {!isLogin && <Input label="Phone" type="tel" placeholder="+91 98765 43210" icon={Phone} />}
          <Input label="Password" type="password" placeholder="••••••••" />
          {!isLogin && <Input label="Referral Code (Optional)" placeholder="REF123" icon={Tag} />}
          
          {isLogin && (
            <div className="flex justify-end mb-4">
              <a href="#" className="text-sm text-purple-600 hover:underline">Forgot Password?</a>
            </div>
          )}
          
          <Button className="w-full mb-4">{isLogin ? 'Login' : 'Create Account'}</Button>
          
          {!isLogin && (
            <p className="text-xs text-gray-600 text-center">
              By registering, you agree to our Terms & Conditions
            </p>
          )}
        </Card>
      </div>
    </div>
  );
};
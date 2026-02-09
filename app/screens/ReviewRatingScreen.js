export const ReviewRatingScreen = () => {
  const [rating, setRating] = useState(0);
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <button className="p-2">
            <X size={20} />
          </button>
          <h1 className="text-xl font-bold text-gray-800">Rate Your Experience</h1>
        </div>
      </div>
      
      {/* Restaurant Info */}
      <div className="p-6">
        <Card className="mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              SG
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Spice Garden Restaurant</h3>
              <p className="text-sm text-gray-600">Order #ORD-2847</p>
              <p className="text-xs text-gray-500">Oct 10, 2025 • 3:45 PM</p>
            </div>
          </div>
        </Card>
        
        {/* Rating */}
        <Card className="mb-6">
          <h3 className="font-bold text-gray-800 mb-4 text-center">How was your experience?</h3>
          <div className="flex justify-center gap-2 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  size={40}
                  className={rating >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                />
              </button>
            ))}
          </div>
          <p className="text-center text-gray-600 text-sm">
            {rating === 0 && 'Tap to rate'}
            {rating === 1 && 'Poor'}
            {rating === 2 && 'Fair'}
            {rating === 3 && 'Good'}
            {rating === 4 && 'Very Good'}
            {rating === 5 && 'Excellent'}
          </p>
        </Card>
        
        {/* Review Form */}
        <Card className="mb-6">
          <h3 className="font-bold text-gray-800 mb-3">Share your feedback</h3>
          <textarea
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 mb-4"
            rows="4"
            placeholder="Tell us about your experience..."
          ></textarea>
          
          <div className="mb-4">
            <h4 className="font-medium text-gray-700 mb-2 text-sm">Rate specific aspects:</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Food Quality</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Service</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map((s) => (
                    <Star key={s} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                  <Star size={16} className="text-gray-300" />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Ambiance</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <Button className="w-full">Submit Review</Button>
        </Card>
        
        {/* Incentive */}
        <Card className="bg-gradient-to-r from-purple-100 to-indigo-100 border-2 border-purple-200">
          <div className="flex items-center gap-3">
            <Gift className="text-purple-600" size={32} />
            <div>
              <h4 className="font-bold text-gray-800">Earn 50 Points!</h4>
              <p className="text-sm text-gray-600">Complete this review to earn loyalty points</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
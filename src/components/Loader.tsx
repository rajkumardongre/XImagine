function Loader() {
  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-4 border-gray-200"></div>
          <div className="w-12 h-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin absolute top-0"></div>
        </div>
        <p className="text-sm text-gray-600">Loading your profile...</p>
    </div>
  )
}

export default Loader

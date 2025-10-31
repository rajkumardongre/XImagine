import "./style.css"
// import icon from "data-base64:assets/icon-logo/logo512.png"
import { sendToBackground } from "@plasmohq/messaging"
import { ErrorProvider } from "~contexts/ErrorContext"

function Welcome() {
  const handleHowItWorks = async () => {
    try {
      await chrome.tabs.create({
        url: chrome.runtime.getURL("tabs/get-started.html"),
        active: true,
    })
    } catch (error) {
      console.error("Failed to open how it works tab:", error)
    }
  }

  return (
    <div className="w-[400px] min-h-[400px] bg-black p-8 flex flex-col items-center justify-center">
      <div className="flex flex-col items-center mb-10">
        <div className="mb-6 bg-blue-500 rounded-2xl w-16 h-16 flex items-center justify-center shadow-lg shadow-blue-500/50">
          {/* <img
            src={icon}
            alt="Ximagine Logo"
            className="w-16 h-16 drop-shadow-lg rounded-2xl"
          /> */}
        </div>
        
        <h1 className="text-4xl font-bold text-white text-center mb-4">
          <span className="relative inline-block">
            <span className="absolute top-8 left-0 w-full h-3 bg-blue-500/50" />
            <span className="relative">Ximagine</span>
          </span>
        </h1>
        <p className="text-gray-400 text-base text-center">
          AI-powered image generation for your tweets
        </p>
      </div>

      <div className="w-full max-w-sm space-y-4 flex flex-col items-center">
        <button
          onClick={handleHowItWorks}
          className="w-[250px] group text-xl relative overflow-hidden bg-blue-500 hover:bg-blue-600 text-white border-2 border-blue-400 font-semibold py-4 px-6 rounded-full shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/70 transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-500/50"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-white/30 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          <span className="relative flex items-center justify-center gap-3">
            How it works
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
        </button>
        
        {/* <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Free to use</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span>Secure</span>
          </div>
        </div> */}
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-gray-500 leading-relaxed">
          By continuing, you agree to our{" "}
          <a href="https://nimish-gahlot.notion.site/TypeSmart-Terms-of-Use-22bab96795e080e994dfd46cf5fc8386" target="_blank" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="https://nimish-gahlot.notion.site/TypeSmart-Privacy-Policy-22dab96795e080468620ddc27cb2623a" target="_blank" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  )
}


function App() {

  return (
    <div className="w-[400px] min-h-[400px] bg-black">
      <Welcome />
    </div>
  )
}

function IndexPopup() {
  return (
    <ErrorProvider>
      <App />
    </ErrorProvider>
  )
}

export default IndexPopup

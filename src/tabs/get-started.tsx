import "../style.css"
import icon from "data-base64:assets/icon.png"
import step1 from "data-base64:assets/get-started/1.png"
import step2 from "data-base64:assets/get-started/2.png"
import step3 from "data-base64:assets/get-started/3.png"
import step4 from "data-base64:assets/get-started/4.png"
import step5 from "data-base64:assets/get-started/5.png"
import step6 from "data-base64:assets/get-started/6.png"
import step7 from "data-base64:assets/get-started/7.png"

export default function GetStarted() {

  const handleGoToX = async () => {
    await chrome.tabs.create({
      url: "https://x.com/compose/post",
    })
  }

  const steps = [
    {
      number: "01",
      title: "Enter Your Tweet",
      description: "Start by composing your tweet on X (Twitter). Write your message as you normally would.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      image: step1
    },
    {
      number: "02",
      title: "Click AI Image Button",
      description: "Look for the AI image generation button in the tweet composer toolbar and click it.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
        </svg>
      ),
      image: step2
    },
    {
      number: "03",
      title: "Select Your Style",
      description: "Choose from multiple AI art styles: Photorealistic, Pixel Art, or Cartoon. Pick the one that fits your tweet best.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
      image: step3
    },
    {
      number: "04",
      title: "Generate Image",
      description: "Click the 'Generate image' button and let the AI work its magic based on your tweet content.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      image: step4
    },
    {
      number: "05",
      title: "Wait for Processing",
      description: "The AI will generate your image in a few moments. This usually takes 10-30 seconds.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      image: step5
    },
    {
      number: "06",
      title: "Download Your Image",
      description: "Once generated, click the 'Download' button to save the AI-generated image to your computer.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      ),
      image: step6
    },
    {
      number: "07",
      title: "Attach to Tweet",
      description: "Use X's media upload feature to attach the downloaded image to your tweet and post it!",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      image: step7
      }
  ]

  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex flex-col items-center mb-12">
          <div className="bg-blue-500 flex justify-center rounded-2xl w-20 h-20 mb-6 shadow-lg shadow-blue-500/50">
            <img src={icon} alt="Ximagine Logo" className="w-20 h-20 rounded-xl" />
          </div>
          <h1 className="text-5xl font-bold text-white text-center mb-4">
            Welcome to{" "}
            <span className="relative inline-block">
              <span className="absolute top-8 left-0 w-full h-4 bg-blue-500/50" />
              <span className="relative">Ximagine</span>
            </span>
          </h1>
          <p className="text-gray-400 text-xl text-center max-w-2xl">
            Generate stunning AI images for your tweets in seconds. Here's how it works:
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:shadow-blue-500/20 border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50"
            >
              {/* Step number badge */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/50 transform group-hover:scale-110 transition-transform duration-300">
                <span className="text-lg font-bold text-white">{step.number}</span>
              </div>

              {/* Icon */}
              <div className="flex items-start gap-4 mb-3">
                <div className="flex-shrink-0 w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors duration-300">
                  {step.icon}
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed pl-16">
                {step.description}
              </p>

              {/* Image placeholder space */}
              <div className="mt-4 w-full h-[400px] bg-white/5 rounded-xl border-2 border-dashed border-white/10 flex items-center justify-center group-hover:border-blue-500/30 transition-colors duration-300">
                <img src={step.image} alt={step.title} className="w-full h-full object-contain" />
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="flex flex-col items-center space-y-6">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/10 max-w-2xl w-full">
            <h2 className="text-2xl font-bold text-white text-center mb-3">
              Ready to Create Amazing Tweets?
            </h2>
            <p className="text-gray-400 text-center mb-6">
              Head over to X and start generating AI-powered images for your posts!
            </p>
            <button
              onClick={handleGoToX}
              className="w-full group text-xl relative overflow-hidden bg-blue-500 hover:bg-blue-600 text-white border-2 border-blue-400 font-semibold py-4 px-8 rounded-full shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/70 transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-500/50"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-white/30 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <span className="relative flex items-center justify-center gap-3">
                Go to X (Twitter)
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </span>
            </button>
          </div>

          {/* Footer */}
          <div className="text-sm text-gray-500 text-center max-w-xl">
            By using this extension, you agree to our{" "}
            <a href="https://nimish-gahlot.notion.site/TypeSmart-Terms-of-Use-22bab96795e080e994dfd46cf5fc8386" target="_blank" className="text-blue-400 hover:text-blue-300 hover:underline font-medium transition-colors">Terms of Service</a> and{" "}
            <a href="https://nimish-gahlot.notion.site/TypeSmart-Privacy-Policy-22dab96795e080468620ddc27cb2623a" target="_blank" className="text-blue-400 hover:text-blue-300 hover:underline font-medium transition-colors">Privacy Policy</a>.
          </div>
        </div>
      </div>
    </div>
  );
}
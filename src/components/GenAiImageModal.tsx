import { useMessage } from "@plasmohq/messaging/hook"
import { useCallback, useState } from "react"
import { useTheme } from "~contexts/ThemeContext"
import { generateImage } from "~firebase/service"
import { useAiImageStyle } from "~contexts/AiImageStyleContext"
import type { AiImageStyle } from "~types"
import { storage } from "~utils/storage"
// import toast from "react-hot-toast"
// Theme-based styling configuration for modal
function getModalStyles(theme: 'light' | 'dim' | 'dark') {
    const baseStyles = {
        backdrop: "fixed inset-0 z-[999999] flex items-end sm:items-center justify-center",
        backdropOverlay: "absolute inset-0 backdrop-blur-sm",
        modalContainer: "relative w-full sm:w-[560px] mx-0 sm:mx-auto rounded-t-2xl sm:rounded-2xl border shadow-2xl overflow-hidden",
        header: "px-4 sm:px-6 py-4 border-b flex items-center justify-between",
        title: "text-lg font-semibold",
        closeButton: "transition-colors rounded-full w-8 h-8 flex items-center justify-center",
        content: "px-4 sm:px-6 py-4 space-y-4",
        label: "block text-lg mb-2",
        textarea: "w-full min-h-[120px] max-h-[240px] rounded-xl border px-3 py-2 outline-none focus:ring-2 resize-vertical",
        toggleContainer: "flex items-center justify-between",
        toggleLabel: "text-lg font-medium",
        toggleDescription: "text-lg",
        toggleButton: "relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200",
        toggleThumb: "inline-block h-5 w-5 transform rounded-full bg-white shadow transition",
        footer: "px-4 sm:px-6 py-4 border-t flex items-center justify-end gap-2",
        cancelButton: "h-9 px-3 rounded-full text-lg font-semibold transition-colors",
        generateButton: "inline-flex items-center gap-2 h-9 px-4 rounded-full text-lg font-semibold shadow hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed"
    }

    const themeStyles = {
        light: {
            backdropOverlay: "bg-black/40",
            modalContainer: "border-gray-200 bg-white",
            title: "text-gray-900",
            closeButton: "text-gray-500 hover:text-gray-700 hover:bg-gray-100",
            label: "text-gray-600",
            textarea: "border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-500 focus:ring-blue-500/40 focus:border-gray-300",
            toggleLabel: "text-gray-700",
            toggleDescription: "text-gray-500",
            toggleButton: "bg-gray-300",
            toggleButtonActive: "bg-blue-500",
            footer: "border-gray-200",
            cancelButton: "text-gray-600 hover:text-gray-800 hover:bg-gray-100",
            generateButton: "bg-blue-500 text-white hover:bg-blue-600"
        },
        dim: {
            backdropOverlay: "bg-black/60",
            modalContainer: "border-white/10 bg-[rgb(22,24,28)]/95",
            title: "text-gray-100",
            closeButton: "text-gray-400 hover:text-gray-200 hover:bg-gray-100",
            label: "text-gray-300",
            textarea: "border-white/10 bg-white/[0.04] text-gray-100 placeholder:text-gray-400 focus:ring-blue-500/40 focus:border-white/20",
            toggleLabel: "text-gray-200",
            toggleDescription: "text-gray-400",
            toggleButton: "bg-gray-600",
            toggleButtonActive: "bg-blue-500",
            footer: "border-white/10",
            cancelButton: "text-gray-300 hover:text-gray-100 hover:bg-white/5",
            generateButton: "bg-blue-500 text-white hover:bg-blue-600"
        },
        dark: {
            backdropOverlay: "bg-black/70",
            modalContainer: "border-white/10 bg-[rgb(0,0,0)]/95",
            title: "text-gray-100",
            closeButton: "text-gray-400 hover:text-gray-200 hover:bg-gray-100",
            label: "text-gray-300",
            textarea: "border-white/10 bg-white/[0.04] text-gray-100 placeholder:text-gray-400 focus:ring-blue-500/40 focus:border-white/20",
            toggleLabel: "text-gray-200",
            toggleDescription: "text-gray-400",
            toggleButton: "bg-gray-600",
            toggleButtonActive: "bg-blue-500",
            footer: "border-white/10",
            cancelButton: "text-gray-300 hover:text-gray-100 hover:bg-white/5",
            generateButton: "bg-blue-500 text-white hover:bg-blue-600"
        }
    }

    const currentThemeStyles = themeStyles[theme] || themeStyles.dim

    return {
        ...baseStyles,
        ...currentThemeStyles,
        // Combined classes for easy use
        modalClasses: `${baseStyles.modalContainer} ${currentThemeStyles.modalContainer}`,
        backdropClasses: `${baseStyles.backdropOverlay} ${currentThemeStyles.backdropOverlay}`,
        headerClasses: `${baseStyles.header} ${currentThemeStyles.modalContainer.includes('border-gray') ? 'border-gray-200' : 'border-white/10'}`,
        titleClasses: `${baseStyles.title} ${currentThemeStyles.title}`,
        closeButtonClasses: `${baseStyles.closeButton} ${currentThemeStyles.closeButton}`,
        labelClasses: `${baseStyles.label} ${currentThemeStyles.label}`,
        textareaClasses: `${baseStyles.textarea} ${currentThemeStyles.textarea}`,
        toggleLabelClasses: `${baseStyles.toggleLabel} ${currentThemeStyles.toggleLabel}`,
        toggleDescriptionClasses: `${baseStyles.toggleDescription} ${currentThemeStyles.toggleDescription}`,
        toggleButtonClasses: `${baseStyles.toggleButton} `,
        footerClasses: `${baseStyles.footer} ${currentThemeStyles.footer}`,
        cancelButtonClasses: `${baseStyles.cancelButton} ${currentThemeStyles.cancelButton}`,
        generateButtonClasses: `${baseStyles.generateButton} ${currentThemeStyles.generateButton}`
    }
}

type ModalScreen = 'styles' | 'loading' | 'success' | 'error' | 'max_limit_reach'

export default function GenAiImageModal() {
    const { theme } = useTheme()
    const modalStyles = getModalStyles(theme)
    const { styles, getFinalPrompt } = useAiImageStyle()
    
    // Internal state management
    const [open, setOpen] = useState(false)
    const [currentScreen, setCurrentScreen] = useState<ModalScreen>('styles')
    const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null)
    const [generatedImage, setGeneratedImage] = useState<{mimeType: string, data: string} | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [tweetThread, setTweetThread] = useState<string[] | null>(null)
    const [currentTweetIndex, setCurrentTweetIndex] = useState<number>(0)
    
    useMessage((req, res) => {
        if(req.name === "openGenerateImageModal") {
            const { tweets, currentEditedTweet, maxLimitReached } = req.body as {tweets: string[], currentEditedTweet: number, maxLimitReached: boolean}
            console.log(req.body)
            setTweetThread(tweets)
            setCurrentTweetIndex(currentEditedTweet)
            setOpen(true)
            if(maxLimitReached){
                setCurrentScreen('max_limit_reach')
            }else{
                setCurrentScreen('styles')
            }
            setSelectedStyleId(null)
            setGeneratedImage(null)
            setError(null)
            return res.send({success: true})
        }
    })

    const handleSubmit = useCallback(async () => {
        if (!selectedStyleId) return
        
        setCurrentScreen('loading')
        setError(null)
        
        try {
           
            const prompt = getFinalPrompt(selectedStyleId, tweetThread, currentTweetIndex)
            const image = await generateImage(prompt)
            
            if (image) {
                setGeneratedImage(image)
                setCurrentScreen('success')
                const dailyLimit :any = await storage.get("dailyLimit");
                await storage.set("dailyLimit", {value: dailyLimit.value - 1, date: dailyLimit.date})
            } else {
                setError("Failed to generate image. Please try again.")
                setCurrentScreen('error')
            }
        } catch (err) {
            console.error("Error generating image:", err)
            setError("Something went wrong. Please try again.")
            setCurrentScreen('error')
        }
    }, [selectedStyleId, tweetThread, currentTweetIndex])
    
    const handleClose = useCallback(() => {
        if (currentScreen !== 'loading') {
            setOpen(false)
            setCurrentScreen('styles')
            setSelectedStyleId(null)
            setGeneratedImage(null)
            setError(null)
        }
    }, [currentScreen])
    
    const handleBackdropClick = useCallback(() => {
        handleClose()
    }, [handleClose])
    
    const handleRegenerate = useCallback(() => {
        setCurrentScreen('styles')
        setSelectedStyleId(null)
        setGeneratedImage(null)
        setError(null)
    }, [])
    
    const handleDownload = useCallback(() => {
        if (generatedImage) {
            const link = document.createElement('a')
            link.href = `data:${generatedImage.mimeType};base64,${generatedImage.data}`
            link.download = `generated-image-${Date.now()}.${generatedImage.mimeType.split('/')[1]}`
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            // toast.success("Image downloaded!")
        }
    }, [generatedImage])
    
    const handleTryAgain = useCallback(() => {
        setCurrentScreen('styles')
        setError(null)
    }, [])

    const renderStylesScreen = () => {
        // Check if there's no tweet content
        if (!tweetThread || tweetThread.length === 0 || tweetThread.every(tweet => !tweet.trim())) {
            return (
                <>
                    <div className={modalStyles.content}>
                        <div className="flex flex-col items-center justify-center py-12 space-y-4">
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                                theme === 'light' ? 'bg-gray-100' : 'bg-white/5'
                            }`}>
                                <svg className={`w-8 h-8 ${modalStyles.toggleDescriptionClasses}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                            </div>
                            <div className="text-center space-y-2">
                                <h3 className={`text-lg font-semibold ${modalStyles.titleClasses}`}>No tweet content found</h3>
                                <p className={`text-lg ${modalStyles.toggleDescriptionClasses} max-w-lg`}>
                                    Please write your tweet first, then you can generate an AI image to accompany it.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className={modalStyles.footerClasses}>
                        <button
                            type="button"
                            onClick={handleClose}
                            className={modalStyles.cancelButtonClasses}
                        >
                            Close
                        </button>
                    </div>
                </>
            )
        }

        return (
            <>
                <div className={`${modalStyles.content} max-h-[400px] overflow-y-auto`}>
                    {/* Header */}
                    <div className="mb-4 space-y-2">
                        <h3 className={`text-lg font-semibold ${modalStyles.titleClasses}`}>Choose your style</h3>
                        <p className={`text-sm ${modalStyles.toggleDescriptionClasses}`}>
                            AI will generate an image based on your tweet content with Nano Banana
                        </p>
                    </div>

                    {/* Vertical Column Styles */}
                    <div className="space-y-3">
                        {styles.map((style: AiImageStyle) => (
                            <button
                                key={style.id}
                                onClick={() => setSelectedStyleId(style.id)}
                                className={`
                                    w-full relative overflow-hidden rounded-xl border-2 transition-all duration-200 text-left flex items-center gap-0
                                    ${selectedStyleId === style.id 
                                        ? 'border-blue-500 ring-2 ring-blue-500/20 bg-blue-50/5' 
                                        : theme === 'light' 
                                            ? 'border-gray-200 hover:border-gray-300 hover:bg-gray-50' 
                                            : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                                    }
                                `}
                            >
                                {/* Image */}
                                <div className="relative h-24 w-32 flex-shrink-0 overflow-hidden">
                                    <img 
                                        src={style.image} 
                                        alt={style.title}
                                        className="w-full h-full object-cover"
                                    />
                                    {selectedStyleId === style.id && (
                                        <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
                                            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                                                <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                
                                {/* Content */}
                                <div className="flex-1 py-3 px-3">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                        <h4 className={`font-semibold text-base ${modalStyles.titleClasses}`}>
                                            {style.title}
                                        </h4>
                                        <span className={`text-xs px-2 py-0.5 rounded-md font-medium flex-shrink-0
                                            ${theme === 'light' 
                                                ? 'bg-gray-100 text-gray-600' 
                                                : 'bg-white/10 text-gray-300'
                                            }`}
                                        >
                                            {style.category}
                                        </span>
                                    </div>
                                    <p className={`text-sm line-clamp-2 ${modalStyles.toggleDescriptionClasses}`}>
                                        {style.description}
                                    </p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                <div className={modalStyles.footerClasses}>
                    <button
                        type="button"
                        onClick={handleClose}
                        className={modalStyles.cancelButtonClasses}
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={!selectedStyleId}
                        className={modalStyles.generateButtonClasses}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Generate image
                    </button>
                </div>
            </>
        )
    }

    const renderLoadingScreen = () => (
        <div className={modalStyles.content}>
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <div className="text-center">
                    <h3 className={`text-lg font-semibold ${modalStyles.titleClasses}`}>Generating your image...</h3>
                    <p className={`text-lg ${modalStyles.toggleDescriptionClasses}`}>This may take a few moments</p>
                </div>
            </div>
        </div>
    )

    const renderSuccessScreen = () => (
        <>
            <div className={modalStyles.content}>
                <div className="space-y-4">
                    {/* <div className="text-center">
                        <h3 className={`text-lg font-semibold ${modalStyles.titleClasses}`}>Image Generated!</h3>
                        <p className={`text-sm ${modalStyles.toggleDescriptionClasses}`}>Your AI-generated image is ready</p>
                    </div> */}
                    
                    {generatedImage && (
                        <div className="flex justify-center">
                            <img
                                src={`data:${generatedImage.mimeType};base64,${generatedImage.data}`}
                                alt="Generated image"
                                className="max-w-full max-h-90 rounded-lg border border-gray-200 dark:border-white/10"
                            />
                        </div>
                    )}
                </div>
            </div>

            <div className={modalStyles.footerClasses}>
                <button
                    type="button"
                    onClick={handleRegenerate}
                    className={modalStyles.cancelButtonClasses}
                >
                    Regenerate
                </button>
                <button
                    type="button"
                    onClick={handleDownload}
                    className={modalStyles.generateButtonClasses}
                >
                    Download
                </button>
            </div>
        </>
    )

    const renderErrorScreen = () => (
        <>
            <div className={modalStyles.content}>
                <div className="flex flex-col items-center justify-center py-8 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                        <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                    </div>
                    <div className="text-center">
                        <h3 className={`text-lg font-semibold ${modalStyles.titleClasses}`}>Something went wrong</h3>
                        <p className={`text-sm ${modalStyles.toggleDescriptionClasses}`}>
                            {error || "Failed to generate image. Please try again."}
                        </p>
                    </div>
                </div>
            </div>

            <div className={modalStyles.footerClasses}>
                <button
                    type="button"
                    onClick={handleClose}
                    className={modalStyles.cancelButtonClasses}
                >
                    Close
                </button>
                <button
                    type="button"
                    onClick={handleTryAgain}
                    className={modalStyles.generateButtonClasses}
                >
                    Try Again
                </button>
            </div>
        </>
    )

    const renderMaxLimitScreen = () => {
        const handleUpgrade = () => {
            window.open('https://typesm.art', '_blank')
        }

        return (
            <>
                <div className={modalStyles.content}>
                    <div className="flex flex-col items-center justify-center py-8 space-y-6">
                        {/* Icon with blue background */}
                        <div className={`relative w-20 h-20 rounded-full flex items-center justify-center ${
                            theme === 'light' 
                                ? 'bg-blue-100' 
                                : 'bg-blue-500/20'
                        }`}>
                            <div className="absolute inset-0 rounded-full bg-blue-500 opacity-20 animate-pulse"></div>
                            <svg className="w-10 h-10 text-blue-500 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        
                        {/* Content */}
                        <div className="text-center space-y-3 max-w-sm">
                            <h3 className={`text-xl font-bold ${modalStyles.titleClasses}`}>
                                Daily Limit Reached
                            </h3>
                            <p className={`text-base leading-relaxed ${modalStyles.toggleDescriptionClasses}`}>
                                You've reached your daily generation limit. Upgrade to <span className="text-blue-500 font-semibold">Typesm.art</span> for unlimited AI image generations!
                            </p>
                        </div>
                        {/* Call to action */}
                        <button
                            type="button"
                            onClick={handleUpgrade}
                            className={`w-full group relative overflow-hidden bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/70 transform hover:-translate-y-0.5 transition-all duration-200`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-white/30 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                            <span className="relative flex items-center justify-center gap-2">
                                <span>Upgrade to Typesm.art</span>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </span>
                        </button>
                    </div>
                </div>

                <div className={modalStyles.footerClasses}>
                    <button
                        type="button"
                        onClick={handleClose}
                        className={modalStyles.cancelButtonClasses}
                    >
                        Maybe Later
                    </button>
                </div>
            </>
        )
    }

    if (!open) return null

    return (
        <div className={modalStyles.backdrop}>
            <div className={modalStyles.backdropClasses} onClick={handleBackdropClick} />
            <div className={modalStyles.modalClasses}>
                <div className={modalStyles.headerClasses}>
                    <div className="flex items-center gap-2">
                        {/* <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-gradient-to-br from-cyan-300 via-purple-500 to-orange-400 shadow-[0_0_12px_rgba(168,85,247,0.45)]">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                                <path d="M12 2l1.8 4.5L18 8l-4.2 1.5L12 14l-1.8-4.5L6 8l4.2-1.5L12 2z" fill="white" opacity="0.95"/>
                            </svg>
                        </span> */}
                        <h3 className={modalStyles.titleClasses}>Generate AI image with Nano Banana</h3>
                    </div>
                    <button onClick={handleClose} className={modalStyles.closeButtonClasses} aria-label="Close">
                        ✕
                    </button>
                </div>

                {currentScreen === 'styles' && renderStylesScreen()}
                {currentScreen === 'loading' && renderLoadingScreen()}
                {currentScreen === 'success' && renderSuccessScreen()}
                {currentScreen === 'error' && renderErrorScreen()}
                {currentScreen === 'max_limit_reach' && renderMaxLimitScreen()}
            </div>
        </div>
    )
}



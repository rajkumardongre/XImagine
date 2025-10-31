import type { PlasmoCSConfig, PlasmoGetInlineAnchorList  } from "plasmo"
import { sendToBackground } from "@plasmohq/messaging"
import { useCallback, useEffect, useState } from "react"
import cssText from "data-text:~style.css"
// import { storage } from "~utils/storage"
// import makeRequest, { makeFormDataRequest } from "~utils/api"
// import GenAiImageModal from "~components/GenAiImageModal"
import { ThemeProvider, useTheme } from "~contexts/ThemeContext"
import { useMessage } from "@plasmohq/messaging/hook"

export const config: PlasmoCSConfig = {
    matches: ["https://x.com/*"]
}

export const getStyle = () => {
    let updatedCssText = cssText.replaceAll(":root", ":host(plasmo-csui)")
    const style = document.createElement("style")
    style.textContent = updatedCssText
    return style
}

const SELECTOR = {
    COMPOSE_TOOLBAR: `div[data-testid="toolBar"] div[data-testid="ScrollSnap-List"]`,
}

// Theme-based styling configuration
function getButtonStyles(theme: 'light' | 'dim' | 'dark') {
    const baseStyles = {
        baseClasses: "inline-flex items-center justify-center rounded-full font-semibold transition-colors duration-200 ease-out text-xl p-1",
        iconSize: "w-5 h-5",
        textSpacing: "ml-2"
    }

    const themeStyles = {
        light: {
            textColor: "text-blue-500",
            backgroundColor: "bg-blue-50",
            hoverBackground: "hover:bg-blue-100"
        },
        dim: {
            textColor: "text-blue-400",
            backgroundColor: "bg-blue-400/10",
            hoverBackground: "hover:bg-blue-400/20"
        },
        dark: {
            textColor: "text-blue-400",
            backgroundColor: "bg-blue-400/10",
            hoverBackground: "hover:bg-blue-400/20"
        }
    }

    const currentThemeStyles = themeStyles[theme] || themeStyles.light

    return {
        ...baseStyles,
        ...currentThemeStyles,
        fullClasses: `${baseStyles.baseClasses} ${currentThemeStyles.textColor} ${currentThemeStyles.hoverBackground}`
    }
}

export const getInlineAnchorList: PlasmoGetInlineAnchorList = async () => {
    const anchors = document.querySelectorAll(SELECTOR.COMPOSE_TOOLBAR);
    return Array.from(anchors).map(anchor => ({
        element: anchor,
        insertPosition: "afterbegin",
    }))
}

function AIImageButton() {
    const { theme } = useTheme()
    const [trackingTweets, setTrackingTweets] = useState<boolean>(false);
    const handleGenerateClick = () => {
        // console.log("handleGenerateClick")
        sendToBackground({name: "openGenerateImageModal"})
    }

    useEffect(() => {
        sendToBackground({name: "getTweetTracking"})
    }, [])

    useMessage((req, res) => {
        // console.log("twitter-generate-image-btn req.name: ", req.name)
        if(req.name === "getTrackingTweets") {
            if(!req.body) return;
            const { trackingTweets } = req.body as { trackingTweets: boolean }
            setTrackingTweets(trackingTweets);
        }
    })

    const buttonStyles = getButtonStyles(theme)

    if(!trackingTweets) return null;

    return (
        <button
            type="button"
            onClick={handleGenerateClick}
            title="Generate AI image"
            className={buttonStyles.fullClasses}
        >
            {/* <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l1.8 4.5L18 8l-4.2 1.5L12 14l-1.8-4.5L6 8l4.2-1.5L12 2z"/>
                <path d="M6 14l1 2.5L9.5 18 7 18.5 6 21l-1-2.5L2.5 18 5 16.5 6 14z" opacity="0.7"/>
                <path d="M18 14l1 2.5L21.5 18 19 18.5 18 21l-1-2.5L14.5 18 17 16.5 18 14z" opacity="0.7"/>
            </svg> */}
            🍌
            {/* <span className={buttonStyles.textSpacing}>
                AI Image
            </span> */}
        </button>
    )
}

function TwitterComposeGenAiImageBtn() {
    return (
        <ThemeProvider>
            <div className="flex items-center">
                <AIImageButton />
            </div>
        </ThemeProvider>
    )
}

export default TwitterComposeGenAiImageBtn
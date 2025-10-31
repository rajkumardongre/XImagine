import type { PlasmoCSConfig, PlasmoGetOverlayAnchor } from "plasmo"
import GenAiImageModal from "~components/GenAiImageModal"
import { Toaster } from "react-hot-toast"

import cssText from "data-text:~style.css"
import { ThemeProvider } from "~contexts/ThemeContext"
import { AiImageStyleProvider } from "~contexts/AiImageStyleContext"
import { useEffect } from "react"

export const config: PlasmoCSConfig = {
    matches: ["https://x.com/*"]
}

export const getStyle = () => {
    let updatedCssText = cssText.replaceAll(":root", ":host(plasmo-csui)")
    const style = document.createElement("style")
    style.textContent = updatedCssText
    return style
}

// This creates an overlay anchor that will be used to mount our toast component
export const getOverlayAnchor: PlasmoGetOverlayAnchor = async () => {
    return document.querySelector('main[role="main"]') as HTMLElement;
}

const GenerateAiImageModal = () => {
    useEffect(() => {
    }, [])
    return (
        <ThemeProvider>
            <AiImageStyleProvider>
                <GenAiImageModal/>
            </AiImageStyleProvider>
            {/* <Toaster position="bottom-center" /> */}
        </ThemeProvider>
    )
}

export default GenerateAiImageModal
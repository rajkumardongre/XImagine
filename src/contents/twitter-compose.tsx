import type { PlasmoCSConfig, PlasmoGetOverlayAnchor } from "plasmo"
import { useEffect, useState } from "react"
import toast, { Toaster } from "react-hot-toast"
import cssText from "data-text:~style.css"
import { storage } from "~utils/storage"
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

// This creates an overlay anchor that will be used to mount our toast component
export const getOverlayAnchor: PlasmoGetOverlayAnchor = async () => {
  return document.querySelector('main[role="main"]') as HTMLElement;
}

const SELECTOR = {
  COMPOSE: ".DraftEditor-root",
  TWEET_BUTTON: `[data-testid="tweetButton"]`,
  TWEET_INLINE_BUTTON: `[data-testid="tweetButtonInline"]`,
  ATTACHMENT: `[data-testid="attachments"]`,
  TWEET_COMPOSE_MODAL_MASK : `div[data-testid="twc-cc-mask"]`,
}


const TwitterTweetTracker = () => {

  const [tweets, setTweets] = useState<string[]>([])
  const [currentEditedTweet, setCurrentEditedTweet] = useState<number>(0)
  // this trackingTweets is used to track if the tweets are being tracked, this will help in displaying the ai image button in the compose modal
  const [trackingTweets, setTrackingTweets] = useState<boolean>(false);

  useMessage((req, res) => {
    if (req.name === "getTweets") {
      res.send({
        tweets,
        currentEditedTweet
      })
    }
    if (req.name === "getTrackingTweets") {
      res.send({
        trackingTweets
      })
    }
  })

  useEffect(() => {
    // Create a MutationObserver instance
    const observer = new MutationObserver((mutations) => {
      const composeElement: NodeListOf<HTMLDivElement> = document.querySelectorAll(SELECTOR.COMPOSE)

      if (!composeElement) return

      const textContents: string[] = []
      const mediaUrls: string[][] = []
      let tweetsCount = 0;

      while (document.querySelector(`div[data-testid="tweetTextarea_${tweetsCount}_label"]`)) {
        const tweetTextarea: HTMLTextAreaElement = document.querySelector(`div[data-testid="tweetTextarea_${tweetsCount}_label"]`);
        const tweetContainer = tweetTextarea.parentElement.parentElement;
        let textContent = tweetTextarea.innerText;
        if (!tweetTextarea.querySelector(`span[data-text="true"]`)) {
          textContent = "";
        }
        const attachmentContainer = tweetContainer.querySelector(`div[data-testid="attachments"]`)
        const urls: string[] = []
        if (attachmentContainer) {
          const allMedia = attachmentContainer.querySelectorAll("div[aria-label='Media']")
          if (allMedia.length == 0) {
            // this means no media is attached to the tweet, so we can skip it, in this case the post will be reposting a quote
            // console.log("no media attached to the tweet, skipping it")
            // stop tracking tweets
            setTrackingTweets(false);
            return;
          }

          allMedia.forEach(async (media) => {
            const videoSourceElement: HTMLSourceElement = media.querySelector("video source")
            const imageElement: HTMLImageElement = media.querySelector("img")
            if (imageElement) {
              let type = "jpg"
              media.querySelectorAll("span").forEach((span) => {
                if (span.innerText.includes("GIF")) {
                  type = "gif"
                }
              })
              // const file = await blobUrlToFile(imageElement.src)
              if (type == "gif") {
                urls.push(null);
              } else {
                urls.push(imageElement.src)
              }
            } else if (videoSourceElement) {
              // currently no support for videos
              urls.push(null);
            }
          })
        }
        // start tracking tweets, because these tweets can be cross-posted to other platforms
        setTrackingTweets(true);
        textContents.push(textContent);
        mediaUrls.push(urls);
        tweetsCount++;
      }
      setTweets(textContents);

      if(textContents.length <= 1) setCurrentEditedTweet(0);
      else{
        const composeModalMask: HTMLDivElement = document.querySelector(SELECTOR.TWEET_COMPOSE_MODAL_MASK)
        const composeModalMaskParent: HTMLDivElement = composeModalMask.parentElement as HTMLDivElement;
        const composeTweetsContainer: HTMLDivElement = composeModalMaskParent.childNodes[1] as HTMLDivElement;
        for(let i = 0; i < composeTweetsContainer.childNodes.length; i++){
          const tweetContainer: HTMLDivElement = composeTweetsContainer.childNodes[i] as HTMLDivElement;
          if(tweetContainer.querySelector(`div[data-testid="toolBar"]`)){
            setCurrentEditedTweet(i);
            break;
          }
        }
      }
    })

    // Start observing the document body for changes
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true
    })

    // Cleanup function
    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <div>
      {/* Toaster component to render toast notifications */}
      <Toaster position="top-right" />
    </div>
  )
}


export async function blobUrlToFile(blobUrl: string, filename = "file") {
  const res = await fetch(blobUrl);                 // must run in the same context that owns the blob:
  if (!res.ok) throw new Error(`fetch blob failed: ${res.status}`);
  const blob = await res.blob();

  const mime = blob.type || "application/octet-stream";
  const extMap: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
    "video/mp4": "mp4",
  };
  const ext = extMap[mime] ?? (mime.split("/")[1] || "bin");

  return new File([blob], `${filename}.${ext}`, { type: mime });
}

export default TwitterTweetTracker
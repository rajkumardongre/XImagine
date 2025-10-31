import { sendToContentScript, type PlasmoMessaging } from "@plasmohq/messaging"

const handler: PlasmoMessaging.MessageHandler = async (req, res) => {
    const tabId = req.sender.tab.id;
    // console.log("tabId: ", 	tabId)
    const trackingTweets = await sendToContentScript({
        name: "getTrackingTweets",
        tabId: tabId,
    }) as any
    console.log("trackingTweets: ", trackingTweets)
    sendToContentScript({
        name: "getTrackingTweets" as never,
        tabId: tabId,
        body: trackingTweets,
    })
    res.send({
        success: true,
    })
}

export default handler
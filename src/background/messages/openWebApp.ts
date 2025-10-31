import type { PlasmoMessaging } from "@plasmohq/messaging"

const handler: PlasmoMessaging.MessageHandler = async (req, res) => {
    // Create a new tab with the login page
    const { url } = req.body
    const tab = await chrome.tabs.create({
      url: url,
      active: true
    })
    
    res.send({
      success: true,
      tabId: tab.id
    })
}

export default handler

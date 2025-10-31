import { sendToContentScript, type PlasmoMessaging } from "@plasmohq/messaging"
import { storage } from "~utils/storage";

const MAX_IMAGE_GENERATION_LIMIT = Number(process.env.PLASMO_PUBLIC_MAX_IMAGE_GENERATION_LIMIT);

const handler: PlasmoMessaging.MessageHandler = async (req, res) => {
    const tabId = req.sender.tab.id;
    // console.log("tabId: ", 	tabId)
    let maxLimitReached = false;
    const dailyLimit :any = await storage.get("dailyLimit");

    const todayDate = new Date();
    const today = `${todayDate.getFullYear()}-${todayDate.getMonth() + 1}-${todayDate.getDate()}`; 
    
    if(!dailyLimit){
        console.log("Setting daily limit to: ", 1, today)
      await storage.set("dailyLimit", {value: MAX_IMAGE_GENERATION_LIMIT, date: today})
    }else{
        // console.log({today, dailyLimit:dailyLimit.date}, dailyLimit.date == today)
        if(dailyLimit.date == today){
            if(dailyLimit.value <= 0){
                maxLimitReached = true;
            }
        }else{
        console.log("Setting daily limit to: ", 2, today)
            await storage.set("dailyLimit", {value: MAX_IMAGE_GENERATION_LIMIT, date: today})
        }
    }
    console.log("dailyLimit: ", dailyLimit)
    const tweets = await sendToContentScript({
        name: "getTweets",
        tabId: tabId,
    }) as any
    // console.log("tweets: ", tweets)
    sendToContentScript({
        name: "openGenerateImageModal" as never,
        tabId: tabId,
        body: {...tweets, maxLimitReached},
    })
    res.send({
        success: true,
    })
}

export default handler
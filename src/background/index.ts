const openGetStartedTab = async () => {
    // console.log("checking user is logged in or not")
    try {
        await chrome.tabs.create({
            url: chrome.runtime.getURL("tabs/get-started.html"),
            active: true,
        })
    } catch (error) {
        console.error("Failed to open get started tab:", error)
    }
}

chrome.runtime.onInstalled.addListener(openGetStartedTab);

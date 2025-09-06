// 监听content script的截图请求
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "captureScreenshot") {
    // 捕获当前标签页可视区域（activeTab权限必需）
    chrome.tabs.captureVisibleTab(
      null, // 当前窗口
      { format: "png" }, // 截图格式/质量
      (dataUrl) => {
        // 截图结果为data URL
        sendResponse({ url: dataUrl }); // 返回URL给content script
      }
    );
    return true; // 保持消息通道开放，等待异步响应
  }
});

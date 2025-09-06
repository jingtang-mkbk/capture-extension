// 向页面注入截图触发函数（通过外部文件加载，避免内联脚本）
function injectTriggerFunction() {
  const script = document.createElement("script");
  // 加载外部注入脚本（需在manifest中配置web_accessible_resources）
  script.src = chrome.runtime.getURL("injectedScript.js");
  document.documentElement.appendChild(script);
  // 加载完成后移除脚本标签
  script.onload = () => script.remove();
}

// 初始化时注入触发函数
injectTriggerFunction();

// 监听页面发送的截图请求（保留原有代码）
window.addEventListener("message", (event) => {
  if (event.source === window && event.data.type === "REQUEST_SCREENSHOT") {
    chrome.runtime.sendMessage({ action: "captureScreenshot" }, (response) => {
      window.postMessage(
        {
          type: "SCREENSHOT_RESULT",
          requestId: event.data.requestId,
          url: response.url,
        },
        "*"
      );
    });
  }
});

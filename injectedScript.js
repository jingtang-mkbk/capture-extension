// 页面调用此方法触发截图，返回Promise获取URL
window.triggerScreenshot = function () {
  return new Promise((resolve) => {
    const requestId = Date.now(); // 唯一请求ID
    // 监听插件返回的截图URL
    window.addEventListener("message", function listener(event) {
      if (
        event.source === window &&
        event.data.type === "SCREENSHOT_RESULT" &&
        event.data.requestId === requestId
      ) {
        window.removeEventListener("message", listener);
        resolve(event.data.url); // 将URL返回给页面
      }
    });
    // 向content script发送截图请求
    window.postMessage({ type: "REQUEST_SCREENSHOT", requestId }, "*");
  });
};

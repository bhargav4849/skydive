const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pilot", {
  transcript: (fn) => ipcRenderer.on("bhargav:transcript", (_, text) => fn(text)),
  send: (op, data) => ipcRenderer.invoke("bhargav:action", op, data),
  watch: (fn) => ipcRenderer.on("bhargav:event", (_, data) => fn(data)),
});

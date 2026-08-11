(function () {
  "use strict";

  const DB_NAME = "journey-interviews-v1";
  const DB_VERSION = 1;
  const RECORDING_STORE = "recordings";
  const INTERVIEW_STORE = "interviews";
  let databasePromise = null;

  function supported() {
    return typeof indexedDB !== "undefined";
  }

  function openDatabase() {
    if (!supported()) return Promise.reject(new Error("当前浏览器不能保存录音"));
    if (databasePromise) return databasePromise;
    databasePromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(RECORDING_STORE)) {
          const recordings = database.createObjectStore(RECORDING_STORE, { keyPath: "id" });
          recordings.createIndex("assignmentId", "assignmentId", { unique: false });
        }
        if (!database.objectStoreNames.contains(INTERVIEW_STORE)) {
          database.createObjectStore(INTERVIEW_STORE, { keyPath: "id" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("录音仓库打开失败"));
    });
    return databasePromise;
  }

  async function run(storeName, mode, executor) {
    const database = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, mode);
      const store = transaction.objectStore(storeName);
      let value;
      try {
        value = executor(store);
      } catch (error) {
        reject(error);
        return;
      }
      transaction.oncomplete = () => resolve(value);
      transaction.onerror = () => reject(transaction.error || new Error("录音保存失败"));
      transaction.onabort = () => reject(transaction.error || new Error("录音保存已中断"));
    });
  }

  async function requestValue(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("录音读取失败"));
    });
  }

  async function saveRecording(record) {
    if (!record?.id || !record?.assignmentId || !(record.blob instanceof Blob)) {
      throw new TypeError("录音记录缺少 id、assignmentId 或 Blob");
    }
    const item = {
      ...record,
      size: Number(record.blob.size) || 0,
      mime: record.blob.type || record.mime || "audio/webm",
      updatedAt: new Date().toISOString()
    };
    await run(RECORDING_STORE, "readwrite", (store) => store.put(item));
    return { ...item, blob: undefined };
  }

  async function getRecording(id) {
    const database = await openDatabase();
    const transaction = database.transaction(RECORDING_STORE, "readonly");
    return requestValue(transaction.objectStore(RECORDING_STORE).get(id));
  }

  async function listByAssignment(assignmentId) {
    const database = await openDatabase();
    const transaction = database.transaction(RECORDING_STORE, "readonly");
    const index = transaction.objectStore(RECORDING_STORE).index("assignmentId");
    return requestValue(index.getAll(assignmentId));
  }

  async function deleteRecording(id) {
    await run(RECORDING_STORE, "readwrite", (store) => store.delete(id));
  }

  async function deleteInterview(id) {
    await run(INTERVIEW_STORE, "readwrite", (store) => store.delete(id));
  }

  async function deleteByAssignment(assignmentId) {
    const recordings = await listByAssignment(assignmentId);
    await Promise.all(recordings.map((recording) => deleteRecording(recording.id)));
    await deleteInterview(`${assignmentId}:interview`);
  }

  async function saveInterview(interview) {
    if (!interview?.id) throw new TypeError("采访记录缺少 id");
    const item = { ...interview, updatedAt: new Date().toISOString() };
    await run(INTERVIEW_STORE, "readwrite", (store) => store.put(item));
    return item;
  }

  async function getInterview(id) {
    const database = await openDatabase();
    const transaction = database.transaction(INTERVIEW_STORE, "readonly");
    return requestValue(transaction.objectStore(INTERVIEW_STORE).get(id));
  }

  window.JourneyInterviewStore = Object.freeze({
    DB_NAME,
    supported,
    saveRecording,
    getRecording,
    listByAssignment,
    deleteRecording,
    deleteInterview,
    deleteByAssignment,
    saveInterview,
    getInterview
  });
}());

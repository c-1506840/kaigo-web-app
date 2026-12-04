import { db } from "./firebase.js";

import {
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

// HTMLの表示場所を取得
const facilityList = document.getElementById("facility-list");
const emptyMessage = document.getElementById("empty-message");

// Firestoreから施設情報を取得
onSnapshot(
  collection(db, "facilities"),

  (snapshot) => {
    console.log("取得したデータ件数:", snapshot.size);

    facilityList.replaceChildren();

    // データがない場合
    if (snapshot.empty) {
      emptyMessage.style.display = "block";
      return;
    }

    emptyMessage.style.display = "none";

    // 施設情報を1件ずつ表示
    snapshot.forEach((doc) => {
      const data = doc.data();

      // 施設カード
      const card = document.createElement("div");
      card.className = "facility-card";

      // 施設名
      const title = document.createElement("h2");
      title.textContent = data.name || "施設名なし";

      // 紹介文
      const description = document.createElement("p");
      description.textContent =
        data.description || "紹介文はありません。";

      card.appendChild(title);
      card.appendChild(description);

      // 1日の流れ
      if (data.dailyFlow && data.dailyFlow.length > 0) {
        const heading = document.createElement("h3");
        heading.textContent = "職員の1日の流れ";

        const flowList = document.createElement("ul");
        flowList.className = "daily-flow-list";

        data.dailyFlow.forEach((flow) => {
          const item = document.createElement("li");

          const time = document.createElement("span");
          time.className = "flow-time";
          time.textContent = flow.time || "";

          const task = document.createElement("span");
          task.className = "flow-task";
          task.textContent = flow.task || "";

          item.appendChild(time);
          item.appendChild(task);

          flowList.appendChild(item);
        });

        card.appendChild(heading);
        card.appendChild(flowList);
      }

      facilityList.appendChild(card);
    });
  },

  (error) => {
    console.error("データ取得エラー:", error);

    emptyMessage.textContent =
      "情報を読み込めませんでした。";

    emptyMessage.style.display = "block";
  }
);

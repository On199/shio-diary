"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface DiaryItem {
  text: string;
  date: string;
  color: string;
}

export default function Page() {
  const [diary, setDiary] = useState("");
  const [diaryList, setDiaryList] = useState<DiaryItem[]>([]);
  const [message, setMessage] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [months, setMonths] = useState<string[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("diaryList") || "[]") as DiaryItem[];
    setDiaryList(stored);
    const uniqueMonths = [
      ...new Set(
        stored.map(d =>
          new Date(d.date).toLocaleDateString("ja-JP", { year: "numeric", month: "long" })
        )
      ),
    ];
    setMonths(uniqueMonths);
  }, []);

  const randomColor = () => {
    const colors = ["#FFB6C1", "#FFC0CB", "#FFD6EC", "#FF82AB", "#FF69B4"];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const filteredDiary = diaryList.filter(d => {
    if (!selectedMonth) return true;
    return (
      new Date(d.date).toLocaleDateString("ja-JP", { year: "numeric", month: "long" }) ===
      selectedMonth
    );
  });

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "5vw",
        background: "linear-gradient(160deg, #F3E8FF, #FFE0F0, #FFD6EC)",
        minHeight: "100vh",
        color: "#333",
        fontFamily: "'Arial', sans-serif",
      }}
    >
      <h1
        style={{
          fontFamily: "'Comic Sans MS', cursive",
          color: "#D147A3",
          textAlign: "center",
          fontSize: "2vw",
          marginBottom: "2vw",
        }}
      >
        しおの日記 📓
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#AA479F",
          fontSize: "1.8vw",
          marginBottom: "3vw",
        }}
      >
        今日の気持ちを書こう💖
      </p>

      <textarea
        placeholder="ここに日記を書く…"
        value={diary}
        onChange={e => setDiary(e.target.value)}
        style={{
          width: "90%",
          maxWidth: "400px",
          height: "150px",
          marginBottom: "3vw",
          padding: "2vw",
          fontSize: "1.8vw",
          borderRadius: "10px",
          border: "2px solid #D147A3",
          backgroundColor: "rgba(255, 255, 255, 0.25)",
          color: "#333",
          backdropFilter: "blur(4px)",
        }}
      />

      <button
        onClick={() => {
          if (!diary.trim()) return;
          const newItem: DiaryItem = {
            text: diary,
            date: new Date().toLocaleDateString("ja-JP"),
            color: randomColor(),
          };
          const updated = [newItem, ...diaryList];
          setDiaryList(updated);
          localStorage.setItem("diaryList", JSON.stringify(updated));
          setMessage("💖 日記を保存しました！");
          setTimeout(() => setMessage(""), 2000);
          setDiary("");
        }}
        style={{
          marginBottom: "3vw",
          padding: "1.5vw 3vw",
          fontSize: "1.8vw",
          borderRadius: "10px",
          background: "linear-gradient(45deg, #FFB6C1, #FF82AB)",
          color: "white",
          border: "none",
          cursor: "pointer",
          fontWeight: "bold",
          width: "80%",
          maxWidth: "300px",
        }}
      >
        保存
      </button>

      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            style={{
              marginBottom: "3vw",
              padding: "1.5vw",
              backgroundColor: "rgba(255, 182, 193, 0.2)",
              borderRadius: "10px",
              textAlign: "center",
              fontWeight: "bold",
              color: "#D147A3",
              width: "90%",
              maxWidth: "300px",
              fontSize: "1.8vw",
            }}
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 月で絞るラベル＆ボタンを3分の1サイズに */}
      {months.length > 0 && (
        <div style={{ marginBottom: "3vw", width: "90%", maxWidth: "300px" }}>
          <label style={{ marginRight: "3px", fontWeight: "bold", fontSize: "0.6vw" }}>
            月で絞る：
          </label>
          <select
            value={selectedMonth}
            onChange={e => setSelectedMonth(e.target.value)}
            style={{
              padding: "0.5vw 1vw",
              borderRadius: "6px",
              border: "2px solid #D147A3",
              fontSize: "0.6vw",
              fontFamily: "'Arial', sans-serif",
              cursor: "pointer",
              backgroundColor: "rgba(255,255,255,0.25)",
              color: "#333",
            }}
          >
            <option value="">すべて表示</option>
            {months.map(month => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
        </div>
      )}

      <div style={{ width: "90%", maxWidth: "300px" }}>
        <AnimatePresence>
          {filteredDiary.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              style={{
                borderRadius: "12px",
                position: "relative",
                whiteSpace: "pre-wrap",
                padding: "1.5vw",
                marginTop: "10px",
                color: "#333",
                fontSize: "1.8vw",
                backdropFilter: "blur(4px)",
                border: "2px solid #D147A3",
                background: `linear-gradient(135deg, ${item.color}44, rgba(255,255,255,0.2))`,
                boxShadow: "0 0 5px rgba(209,105,180,0.25)",
              }}
            >
              <div style={{ fontSize: "1.2vw", color: "#AA479F" }}>{item.date}</div>
              <button
                onClick={() => {
                  const updated = diaryList.filter((_, i) => i !== index);
                  setDiaryList(updated);
                  localStorage.setItem("diaryList", JSON.stringify(updated));
                }}
                style={{
                  position: "absolute",
                  top: "5px",
                  right: "5px",
                  backgroundColor: "#FF6961",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  padding: "0.8vw 1.2vw",
                  cursor: "pointer",
                  fontSize: "1.2vw",
                }}
              >
                削除
              </button>
              <div style={{ marginTop: "4px" }}>{item.text}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </main>
  );
}

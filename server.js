// server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// ✅ 1) JSON 바디 파싱 (POST, PATCH에서 필요)
app.use(express.json());

// ✅ 2) public 정적 파일 (React HTML)
app.use(express.static(path.join(__dirname, "public")));

// ======== 임시 "DB" — 메모리에 있는 Todo 리스트 ========
let nextId = 3;
let todos = [
  { id: 1, text: "React + Express 연결하기", completed: false },
  { id: 2, text: "첫 Todo 리스트 풀스택 만들기", completed: true },
];

// ======== API 라우트 ========

// 전체 목록
app.get("/api/todos", (req, res) => {
  res.json(todos);
});

// 추가
app.post("/api/todos", (req, res) => {
  const { text } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: "text는 비어있을 수 없습니다." });
  }

  const newTodo = {
    id: nextId++,
    text: text.trim(),
    completed: false,
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// 상태/텍스트 수정
app.patch("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const { completed, text } = req.body;

  const todo = todos.find((t) => t.id === id);
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  if (typeof completed === "boolean") {
    todo.completed = completed;
  }
  if (typeof text === "string") {
    todo.text = text.trim();
  }

  res.json(todo);
});

// 삭제
app.delete("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const exists = todos.some((t) => t.id === id);

  if (!exists) {
    return res.status(404).json({ error: "Todo not found" });
  }

  todos = todos.filter((t) => t.id !== id);
  res.status(204).send();
});

// 서버 시작
app.listen(PORT, () => {
  console.log(`✅ Todo 서버가 http://localhost:${PORT} 에서 실행 중입니다`);
});

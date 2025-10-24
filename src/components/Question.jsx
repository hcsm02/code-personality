import React from "react";

export default function Question({ data, onAnswer }) {
  if (!data) {
    return <div className="text-red-500 text-center mt-10">⚠️ 没有题目数据，请检查 questions.js</div>;
  }

  if (!Array.isArray(data.choices)) {
    return (
      <div className="text-red-500 text-center mt-10">
        ⚠️ 数据加载出错，请检查 <b>questions.js</b> 文件内容。
        <br />
        （缺少 <code>choices</code> 字段或格式不正确）
      </div>
    );
  }

  return (
    <div className="text-center text-white">
      <h2 className="text-2xl mb-6">{data.question}</h2>
      <div className="flex flex-col items-center gap-3">
        {data.choices.map((choice, i) => (
          <button
            key={i}
            onClick={() => onAnswer(choice)}
            className="bg-white text-purple-700 font-semibold py-2 px-6 rounded-lg shadow hover:bg-purple-100 transition"
          >
            {choice.text}
          </button>
        ))}
      </div>
    </div>
  );
}

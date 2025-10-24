const questions = [
  {
    question: "写代码时，你更倾向于？",
    choices: [
      { text: "快速实现功能，边写边调", creativity: 3, logic: 1, structure: 1 },
      { text: "仔细设计结构，追求优雅", creativity: 1, logic: 2, structure: 3 },
      { text: "严格测试与优化性能", creativity: 1, logic: 3, structure: 2 },
    ],
  },
  {
    question: "面对复杂问题时，你通常会？",
    choices: [
      { text: "先写点代码看看效果", creativity: 3, logic: 1, structure: 1 },
      { text: "画图或写伪代码分析逻辑", creativity: 1, logic: 3, structure: 2 },
      { text: "整理模块，分步实现", creativity: 2, logic: 2, structure: 3 },
    ],
  },
  {
    question: "你写的代码通常被评价为？",
    choices: [
      { text: "风格独特，有创意", creativity: 3, logic: 1, structure: 1 },
      { text: "逻辑严谨，条理清晰", creativity: 1, logic: 3, structure: 2 },
      { text: "结构规范，维护方便", creativity: 1, logic: 2, structure: 3 },
    ],
  },
  {
    question: "遇到 bug 时，你的第一反应是？",
    choices: [
      { text: "直觉猜测问题所在", creativity: 3, logic: 1, structure: 1 },
      { text: "打印日志或断点调试", creativity: 1, logic: 3, structure: 2 },
      { text: "回溯流程，逐步排查", creativity: 1, logic: 2, structure: 3 },
    ],
  },
  {
    question: "你最喜欢的项目类型是？",
    choices: [
      { text: "创意性项目，比如游戏或艺术", creativity: 3, logic: 1, structure: 1 },
      { text: "算法或逻辑挑战", creativity: 1, logic: 3, structure: 2 },
      { text: "工程型项目，如企业系统", creativity: 1, logic: 2, structure: 3 },
    ],
  },
  {
    question: "你写注释的习惯是？",
    choices: [
      { text: "想到就写，不拘形式", creativity: 3, logic: 1, structure: 1 },
      { text: "逻辑性很强，解释每一步", creativity: 1, logic: 3, structure: 2 },
      { text: "按规范写，统一格式", creativity: 1, logic: 2, structure: 3 },
    ],
  },
  {
    question: "你最讨厌的 bug 是？",
    choices: [
      { text: "灵异 bug（莫名其妙的错）", creativity: 3, logic: 1, structure: 1 },
      { text: "逻辑 bug（条件判断错）", creativity: 1, logic: 3, structure: 2 },
      { text: "结构 bug（模块依赖乱）", creativity: 1, logic: 2, structure: 3 },
    ],
  },
  {
    question: "你更喜欢哪种团队角色？",
    choices: [
      { text: "点子多、能提出创意方向的人", creativity: 3, logic: 1, structure: 1 },
      { text: "负责技术难题的攻坚者", creativity: 1, logic: 3, structure: 2 },
      { text: "制定规范、保证质量的人", creativity: 1, logic: 2, structure: 3 },
    ],
  },
  {
    question: "你喜欢的代码审查风格是？",
    choices: [
      { text: "关注创新点，鼓励尝试", creativity: 3, logic: 1, structure: 1 },
      { text: "关注逻辑正确性", creativity: 1, logic: 3, structure: 2 },
      { text: "关注规范与一致性", creativity: 1, logic: 2, structure: 3 },
    ],
  },
  {
    question: "你最想改进的编程能力是？",
    choices: [
      { text: "想法更独特", creativity: 3, logic: 1, structure: 1 },
      { text: "逻辑更缜密", creativity: 1, logic: 3, structure: 2 },
      { text: "结构更完善", creativity: 1, logic: 2, structure: 3 },
    ],
  },
];

export default questions;

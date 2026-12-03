// A self-contained illustration. No Git commands, storage, or network access.
(() => {
  const root = document.getElementById('version-walkthrough');
  if (!root) return;
  const controls = root.querySelector('.demo-controls');
  const buttons = [...root.querySelectorAll('[data-step]')];
  const places = ['demo-file', 'demo-history', 'demo-remote'].map(id => document.getElementById(id));
  const states = [
    {
      title: '起点：三个地方都是第三版，缺少读者要求。',
      fixed: [false, false, false],
      explanation: '先看清起点，再点“① 补回并保存”。我们只追踪“面向普通读者，少用术语”这一句话。'
    },
    {
      title: '① 保存之后：只有当前文件补回了这句话。',
      fixed: [true, false, false],
      explanation: '打开电脑上的 SKILL.md，能读到补回的句子。本地最新提交和 GitHub 仍是第三版，都缺少这句话。'
    },
    {
      title: '② 提交之后：电脑里多了一条修复记录，GitHub 还没收到。',
      fixed: [true, true, false],
      explanation: '选好修复内容并提交后，本地历史新增第四版，说明是“补回读者要求”。此时刷新 GitHub，看到的仍然是第三版。'
    },
    {
      title: '③ 推送成功：GitHub 也有了补回的句子和修复记录。',
      fixed: [true, true, true],
      explanation: '新的提交已发送到对应的 GitHub 仓库。现在可以在网页文件和提交历史里分别确认这次修复。'
    }
  ];
  function showStep(index) {
    const state = states[index];
    buttons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.step) === index)));
    document.getElementById('demo-status').textContent = state.title;
    places.forEach((place, position) => {
      const fixed = state.fixed[position];
      const prefix = position === 0 ? (fixed ? '已保存 · ' : '第三版 · ') : (fixed ? '第四版 · ' : '第三版 · ');
      place.textContent = prefix + (fixed ? '已补回读者要求' : '缺少读者要求');
      place.dataset.fixed = String(fixed);
    });
    document.getElementById('demo-explanation').textContent = state.explanation;
  }
  buttons.forEach(button => button.addEventListener('click', () => showStep(Number(button.dataset.step))));
  showStep(0);
  controls.hidden = false;
})();

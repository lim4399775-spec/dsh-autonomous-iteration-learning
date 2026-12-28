// 自主迭代学习插件：注册四个长期技能和一段简洁的长期工作约定。
// 纯本地、无依赖、无网络、无凭据读取、无常驻计时器。
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
export const name = 'autonomous-iteration-learning';
export const inject = ['skills', 'systemPrompt'];

const SKILLS = [
  'chasi-video-craft',
  'chasi-douyin-growth',
  'chasi-self-iteration',
  'chasi-product-archive',
];

function frontmatterField(source, field) {
  const block = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source);
  if (!block) return undefined;
  const line = new RegExp(`^${field}:\\s*(.+)$`, 'm').exec(block[1]);
  return line ? line[1].trim() : undefined;
}

export function apply(ctx) {
  ctx.effect(() => {
    const disposers = [];
    for (const skillName of SKILLS) {
      const dir = join(ROOT, 'skills', skillName);
      const content = readFileSync(join(dir, 'SKILL.md'), 'utf8');
      const description = frontmatterField(content, 'description') || '茶三代自主迭代学习技能';
      const disposer = ctx.skills.register({
        name: skillName,
        description,
        content,
        source: 'bundled',
        invocation: { modelInvocable: true, userInvocable: true },
        resourceBase: { kind: 'directory', path: dir },
      });
      if (typeof disposer === 'function') disposers.push(disposer);
    }
    const guidance = readFileSync(join(ROOT, 'prompts', 'guidance.md'), 'utf8').trim();
    if (guidance) {
      const promptDisposer = ctx.systemPrompt.section({
        name: 'autonomous-iteration-learning:guidance',
        order: 5600,
        interpolate: false,
        text: guidance,
      });
      if (typeof promptDisposer === 'function') disposers.push(promptDisposer);
    }
    return () => {
      for (const dispose of disposers.splice(0)) {
        try { dispose(); } catch { /* 卸载时逐项释放，异常不影响其余清理 */ }
      }
    };
  });
}

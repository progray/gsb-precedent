# 测试报告

## 测试环境配置

| 项 | 配置 |
|------|-------------|
| 测试框架 | Vitest |
| 测试环境 | jsdom |
| 测试目录 | __tests__ (根目录) |
| 全局Mock | Clerk Auth 状态 |

## 测试用例

### 1. lib/utils.ts

| 函数 | 输入 | 预期结果 |
|---------|------|-----------------|
| cn | 'foo', 'bar' | 'foo bar' |
| cn | 'foo', { bar: true } | 'foo bar' |
| cn | 'foo', { bar: false } | 'foo' |
| cn | 'foo', ['bar', 'baz'] | 'foo bar baz' |
| cn | 'px-2', 'px-4' | 'px-4' (处理 Tailwind 冲突) |
| timeAgo | null/undefined | 'never' |
| timeAgo | 1分钟前的时间 | 包含 'm ago' |
| timeAgo | 1分钟前的时间, true | 包含 'm' |
| fetcher | '/api/test' (成功响应) | 返回 mock 数据 |
| fetcher | '/api/test' (错误响应带消息) | 抛出错误信息 |
| fetcher | '/api/test' (错误响应无消息) | 抛出通用错误 |
| nFormatter | 0 | '0' |
| nFormatter | 1000 | '1K' |
| nFormatter | 1500 | '1.5K' |
| nFormatter | 1000000 | '1M' |
| nFormatter | 1550, 2 | '1.55K' |
| capitalize | 'hello' | 'Hello' |
| capitalize | 'HELLO' | 'HELLO' |
| capitalize | '' | '' |
| capitalize | null | null |
| truncate | 'Hello World', 5 | 'Hello...' |
| truncate | 'Hello', 10 | 'Hello' |
| truncate | '', 5 | '' |
| truncate | null, 5 | null |

### 2. components/layout/navbar.tsx

| 场景 | 预期结果 |
|--------|-----------------|
| 渲染 NavBar | Logo 和标题 'Precedent' 显示 |
| 用户未登录 | 'Sign In' 按钮显示 |

### 3. components/layout/footer.tsx

| 场景 | 预期结果 |
|--------|-----------------|
| 渲染 Footer | 'A project by' 文本显示 |
| 渲染 Footer | 'Buy me a coffee' 链接显示 |

## 执行命令

```bash
# 运行测试 (watch 模式)
pnpm test

# 运行测试 (单次执行)
pnpm test:run

# 运行测试并生成覆盖率报告
pnpm test:coverage
```

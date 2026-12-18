# SSH 双通道终端（dsh-ssh-dual-terminal）

在 DSH 右侧栏里开一个标签，同时给**用户**和 **Agent** 两条独立的 SSH PTY。

本包是 [@winking-r/dsh-uniterminal](https://github.com/WinKing-R/dsh-uniterminal)（MIT）的本地 fork，沿用它的 SSH、主机管理、SFTP 与端口转发实现。

## 改变

- 新建连接时自动开两条 SSH 通道：`channel=user` 是用户正在看的终端；`channel=agent` 是 Agent 专用终端。
- 两条终端在同一右侧栏标签内左右并排，互不抢输入。
- `uniterminal_exec` 默认选择唯一一条 `channel=agent` 的会话；显式指向 `channel=user` 的会话会被拒绝，避免 Agent 误写用户终端。
- 关闭会话时两条通道一起关闭。刷新页面后仍按配对的会话 id 接回。

## 安装

在 DSH 左侧打开 **插件 / Plugins** → **添加插件 / Add plugin**，填入仓库地址：

```
https://github.com/moxi9997/dsh-uniterminal
```

安装后启用（如果 DSH 提示需要重启，重启一次）。仓库里已经提交了构建好的 `lib/`，不需要先 clone、装依赖或自己构建。

如果安装界面提示 `ssh2` / `cpu-features` 的构建脚本被阻止，允许这两个依赖的构建脚本后重试即可（它们是 SSH 连接的原生依赖）。

本包与原 UniTerminal 的会话/tool 名重叠；不要同时启用两个。

### 本地开发安装

改完源码后运行 `pnpm run build`，再在 **添加插件** 里选择本目录，或直接用 GitHub 地址重新安装。发布到 npm 时 `prepublishOnly` 会依次跑 typecheck、测试和构建。

### 从源码构建

```bash
git clone https://github.com/moxi9997/dsh-uniterminal.git
cd dsh-uniterminal
pnpm install
pnpm run build
```

## 限制

- 目前两条通道各开一条 SSH 连接（登录两次），不是同一条 SSH 连接里的两个 channel。
- 旧的单向会话（升级前建的）仍按原来的单终端显示。
- 没有在其他 SSH 协议（Telnet/serial）上验证双通道。

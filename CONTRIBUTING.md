# Contributing to Prism UI / 参与 Prism UI

[Suggest a gesture](https://github.com/yezhilei/prism-ui-skill/issues/new?template=interaction.md) · [Report a bug](https://github.com/yezhilei/prism-ui-skill/issues/new?template=bug.md)

A short reproduction helps more than a polished mockup. Tell us what page you were building, what you tried and how the interface should react when you stop halfway. Share only material you have permission to publish.

提需求时写清页面、操作和中途取消时的预期。反馈问题可附示例编号与浏览器版本。只分享可公开的内容。

## Try a change / 本地验证

1. Run `python -m http.server 8080 --bind 127.0.0.1` from the repository root and open [demo 32](http://127.0.0.1:8080/#demo-32). 从仓库根目录启动服务，打开对应编号。
2. Keep existing demo IDs stable. Check touch, keyboard, reduced motion and both languages at 390 and 1280 px. 保持旧链接可用，测试触屏、键盘、减少动画与中英文排版。
3. For installation changes run `node --test scripts/install.test.mjs`. Test the live client before claiming it works there. 安装目录测试与客户端实测请分开说明。
4. In a pull request, include the affected demo and how to reproduce the change. Mention remaining limitations. 在 PR 中写明效果、验证步骤和限制。

See the [MIT license](LICENSE) and [media exclusions](NOTICE.md). Keep published versioned ZIPs unchanged. 新版本请使用新的压缩包文件名。

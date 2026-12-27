/* ═══════ 全站搜索（Ctrl+K / ⌘K）═══════
   纯前端索引：覆盖全站页面、区块、工具与文章。
   依赖 theme.css 的变量与 theme.js 的注入模式。 */

(function () {
  const INDEX = [
    { t: "首页 · 个人主页", d: "index.html", u: "index.html", k: "home 主页 hero 终端" },
    { t: "📖 高性价比人生指南", d: "667 条循证建议 · 站长重点推荐", u: "live.html", k: "人生指南 live 生活 健康 长寿 省钱 理财 防骗 急救 法律 性价比 循证 存钱 失业 创业 恋爱 结婚" },
    { t: "技能", d: "前端 / 后端 / 数据库 / 工具链", u: "index.html#skills", k: "skills 技能栈 技术栈" },
    { t: "项目", d: "作品展示", u: "index.html#projects", k: "projects 项目 作品" },
    { t: "经历", d: "时间线", u: "index.html#timeline", k: "timeline 经历 时间线" },
    { t: "页面导航", d: "全站页面入口卡片", u: "index.html#pages", k: "导航 页面 sitemap" },
    { t: "联系我", d: "邮箱 · GitHub · X", u: "index.html#contact", k: "contact 联系 邮箱 email" },
    { t: "博客", d: "文章列表", u: "blog.html", k: "blog 博客 文章" },
    { t: "文章 · 用 AI 搭建自己的个人网站", d: "blog.html", u: "blog.html#/post/ai-site", k: "ai 建站 协作 github pages" },
    { t: "文章 · 27 软件工程考研备考路线", d: "blog.html", u: "blog.html#/post/kaoyan-plan", k: "考研 408 数学 政治 英语 规划" },
    { t: "文章 · 从零开始学前端", d: "blog.html", u: "blog.html#/post/frontend-road", k: "前端 javascript css html 学习路线" },
    { t: "相册", d: "SVG 插画 · 点击放大", u: "gallery.html", k: "gallery 相册 照片 插画" },
    { t: "工具箱", d: "14 个纯前端小工具", u: "tools.html", k: "tools 工具箱" },
    { t: "工具 · 字数统计", d: "字符 / 词数 / 行数", u: "tools.html#tc", k: "字数 统计 计数" },
    { t: "工具 · 时间戳转换", d: "Unix 时间戳 ↔ 日期", u: "tools.html#ts", k: "时间戳 timestamp 日期" },
    { t: "工具 · 颜色转换", d: "HEX / RGB / HSL", u: "tools.html#col", k: "颜色 color hex rgb hsl" },
    { t: "工具 · 密码生成", d: "随机强密码", u: "tools.html#pw", k: "密码 password 随机" },
    { t: "工具 · Base64 编解码", d: "UTF-8 安全", u: "tools.html#b64", k: "base64 编码 解码" },
    { t: "工具 · JSON 格式化", d: "美化与校验", u: "tools.html#json", k: "json 格式化 美化" },
    { t: "工具 · 考研倒计时", d: "距离 27 初试", u: "tools.html#cd", k: "考研 倒计时 countdown 初试" },
    { t: "工具 · 进制转换", d: "2 / 8 / 10 / 16 进制", u: "tools.html#radix", k: "进制 binary hex 转换" },
    { t: "工具 · 正则测试", d: "实时匹配与高亮", u: "tools.html#regex", k: "正则 regex regexp 匹配" },
    { t: "工具 · 文本对比", d: "逐行差异高亮", u: "tools.html#diff", k: "文本 对比 diff 差异 比较" },
    { t: "工具 · UUID 生成", d: "批量随机唯一 ID", u: "tools.html#uuid", k: "uuid guid 唯一 id 生成" },
    { t: "工具 · Markdown 预览", d: "实时渲染成网页", u: "tools.html#md", k: "markdown md 预览 渲染" },
    { t: "工具 · 摸鱼日历 & 签到", d: "距周末/下班/春节 + 连续打卡", u: "tools.html#fish", k: "摸鱼 日历 打卡 下班 周末 春节" },
    { t: "工具 · 网速测试", d: "延迟 / 下载 / 上传", u: "tools.html#speed", k: "网速 测速 speed 带宽 wifi" },
    { t: "期末模拟考", d: "纸笔模拟、速记卡、错题和五套限时上机", u: "exam.html", k: "计网 计组 马原 数据库 MySQL SQL 填空 模板 模拟考试 期末 试卷" },
    { t: "四科刷题中心", d: "806 道练习 · 科目切换、错题收藏、12 题摸底", u: "final-review.html", k: "计组 计网 马原 MySQL 四科 期末 自测 刷题 题库" },
    { t: "计算机组成原理刷题", d: "39 道计算与回忆自评题", u: "final-review.html#co", k: "计组 组成原理 cache 计算题 期末 刷题" },
    { t: "MySQL 上机模拟", d: "三套模拟、两套综合练习 · 下载 DataGrip 练习包", u: "mysql-lab.html", k: "数据库 SQL 模拟 综合练习 E-R 过程 触发器 datagrip 上机" },
    { t: "MySQL 数据库刷题", d: "174 道题 · 数据库基础、SQL 默写与五套上机练习", u: "final-review.html#sql", k: "数据库 mysql sql 关系模型 查询 视图 范式 授权 练习 期末 刷题 题库" },
    { t: "马原刷题", d: "2026 期末 · 300 道题，含材料分析、论述题和错题复习", u: "final-review.html#ma", k: "马克思主义基本原理 马原 哲学 政治 期末 题库 刷题 背题 mayuan quiz 2026" },
    { t: "计算机网络刷题", d: "期末题库 · 293 道单选、多选和判断题", u: "final-review.html#net", k: "计网 计算机网络 期末 考试 题库 刷题 背题 复习 错题本 network quiz" },
    { t: "考研大纲 · 政治（101）", d: "马原 / 毛中特 / 史纲 / 思修", u: "kaoyan.html#politics", k: "考研 政治 马原" },
    { t: "考研大纲 · 英语（201/204）", d: "题型分值与复习要点", u: "kaoyan.html#english", k: "考研 英语 单词 阅读 作文" },
    { t: "考研大纲 · 数学（301/302）", d: "高数 / 线代 / 概率", u: "kaoyan.html#math", k: "考研 数学 高数 线代 概率" },
    { t: "考研大纲 · 408 专业课", d: "数据结构 / 计组 / 操作系统 / 计网", u: "kaoyan.html#cs408", k: "考研 408 数据结构 计组 操作系统 计网" },
    { t: "考研大纲 · 备考时间线", d: "2026.9 → 2027.4 全程", u: "kaoyan.html#timeline", k: "考研 时间线 规划 复试" },
    { t: "考研 Word 指南下载", d: "软件工程专业考研全程复习指南.docx", u: "kaoyan.html#dl", k: "考研 下载 word docx 指南" },
    { t: "鹈鹕彩蛋", d: "纯 SVG 骑车动画", u: "pelican.html", k: "pelican 鹈鹕 动画 svg 彩蛋" },
    { t: "🕹 街机厅", d: "四台机台 + 全站荣誉墙", u: "arcade.html", k: "街机厅 arcade 游戏 厅 2048 俄罗斯方块 扫雷 翻牌 排行榜 荣誉墙" },
    { t: "2048 小游戏", d: "方向键 / 滑动，拼出 2048", u: "game.html", k: "游戏 2048 game 玩 合成 小游戏" },
    { t: "俄罗斯方块", d: "旋转消行 · 全站排名", u: "tetris.html", k: "俄罗斯方块 tetris 游戏 消行 旋转" },
    { t: "扫雷", d: "经典排雷 · 首点必安全 · 全站排名", u: "minesweeper.html", k: "扫雷 minesweeper 雷 插旗 游戏 排名 puzzle" },
    { t: "⌨️ 打字测速", d: "60 秒极速录入 · WPM 全站排名", u: "typing.html", k: "打字 测速 typing wpm 极速录入 键盘 速度 游戏" },
    { t: "友链", d: "朋友们的小站 · 申请友链", u: "links.html", k: "友链 friends 朋友 链接 申请" },
    { t: "留言板", d: "留下你的痕迹 · 云端同步 · 全员可见", u: "guestbook.html", k: "留言 guestbook 消息 打招呼 板" },
    { t: "AI 工具导航", d: "25+ 当红 AI 工具精选", u: "ai.html", k: "ai 工具 chatgpt claude deepseek kimi 豆包 cursor 导航 军火库" },
    { t: "我的年报", d: "来访/打卡/留言足迹报告", u: "report.html", k: "年报 report 数据 统计 足迹 打卡 留言" },
    { t: "小卖部", d: "站长手作好物 · 扫码付款", u: "shop.html", k: "小卖部 shop 商店 商品 买卖 付款 购买" },
    { t: "记忆翻牌", d: "配对小站图案 · 挑战最少步数", u: "memory.html", k: "记忆 翻牌 配对 游戏 memory 消消乐" },
    { t: "更新日志", d: "网站进化史", u: "index.html#log", k: "更新 日志 changelog 版本 历史" },
    { t: "文章 · 把整站从深色改成纸感", d: "覆盖层 · 四主题映射 · 噪点与衬线", u: "blog.html#/post/paper-redesign", k: "纸感 深色 改版 覆盖层 css 主题 噪点 衬线 设计 重构" },
    { t: "文章 · 粒子分身：从噪点到人形", d: "alpha 包围盒 · 梯度边缘 · 视频换帧", u: "blog.html#/post/particle-clone", k: "粒子 canvas 采样 包围盒 梯度 webp 视频 性能 看板娘" },
    { t: "文章 · 静态站的首屏优化", d: "删掉三个阻塞脚本 · 宠物延迟 · preconnect", u: "blog.html#/post/first-paint", k: "性能 首屏 阻塞 defer preconnect 优化 静态站 lcp" },
    { t: "文章 · 打字测速上线记", d: "词流 · WPM 算法 · 按键冲突", u: "blog.html#/post/typing-arcade", k: "打字测速 上线记 wpm 词流 键盘捕获 按键冲突 arcade 游戏" },
    { t: "文章 · 俄罗斯方块与全站排行榜", d: "材质三层上色 · 排行榜模块 · textdb 三坑", u: "blog.html#/post/tetris-lb", k: "俄罗斯方块 tetris 排行榜 leaderboard 游戏 云存储 textdb 材质 canvas" },
    { t: "文章 · GitHub Pages 上线指南", d: "blog.html", u: "blog.html#/post/gh-pages", k: "github pages 部署 上线 建站 域名" },
    { t: "文章 · CSS 变量全站换肤", d: "blog.html", u: "blog.html#/post/theme-css", k: "css 变量 换肤 主题 前端 data-theme" },
    { t: "文章 · 留言板上云踩坑记", d: "KV 审批 · 401 之谜 · 变量名 bug", u: "blog.html#/post/gb-cloud", k: "留言板 上云 踩坑 textdb kv edgeone 401 supabase" },
    { t: "文章 · GitHub 注册使用教程", d: "注册 · 核心概念 · CLI · 建站", u: "blog.html#/post/github-tutorial", k: "github 注册 教程 仓库 commit push cli 入门" },
    { t: "文章 · 摸鱼日历开发笔记", d: "倒计时的边界问题", u: "blog.html#/post/fish-notes", k: "摸鱼 日历 开发 边界 打卡 倒计时" },
    { t: "文章 · 用 AI 学习前端", d: "三步工作法 · 不做伸手党", u: "blog.html#/post/ai-learn", k: "ai 学习 前端 结对 方法 prompt" },
    { t: "文章 · 十四件工具的共同原则", d: "本地优先 · 零依赖", u: "blog.html#/post/toolbox-principles", k: "工具 原则 隐私 本地 零依赖" },
    { t: "成就柜", d: "16 枚徽章 · 解锁进度", u: "achievements.html", k: "成就 achievements 徽章 勋章 收集" },
    { t: "典藏版 · 全新布局", d: "OS 线框风的另一套 skin", u: "os/", k: "典藏版 os 全新布局 新版 skin" },
    { t: "新设计预览 v2", d: "下一版首页草稿", u: "v2/index.html", k: "v2 预览 新设计 draft" },
    { t: "命令 · 换到晨光 · 浅色", d: "立即切换主题", u: "", c: "paper", k: "晨光 paper 浅色 主题 theme" },
    { t: "命令 · 换到蓝红白 · 浅色", d: "立即切换主题", u: "", c: "tricolor", k: "蓝红白 tricolor 主题 theme 浅色" },
    { t: "命令 · 换到墨黑 · 深色", d: "立即切换主题", u: "", c: "deepseek", k: "墨黑 deepseek 深色 主题 theme" },
    { t: "命令 · 换到深空绿 · 终端", d: "立即切换主题", u: "", c: "legacy", k: "深空绿 legacy 终端 主题 theme" },
    { t: "命令 · 数字雨 开", d: "终端雨背景", u: "", c: "rain-on", k: "数字雨 rain 开 启动 背景" },
    { t: "命令 · 数字雨 关", d: "回到默认氛围", u: "", c: "rain-off", k: "数字雨 rain 关 闭 背景" },
    { t: "命令 · 回到顶部", d: "平滑滚动", u: "", c: "top", k: "顶部 回到 top scroll" },
    { t: "切换主题", d: "打开右下角 🎨 面板", u: "", k: "主题 theme 换肤 面板" },
  ];

  let sel = 0;
  let cur = [];

  function build() {
    const overlay = document.createElement("div");
    overlay.id = "searchOverlay";
    overlay.innerHTML = `
      <div id="searchPanel" role="dialog" aria-label="全站搜索">
        <input id="searchInput" type="text" placeholder="搜索全站…（页面 / 工具 / 文章）" autocomplete="off" />
        <div id="searchResults"></div>
        <div id="searchHint">
          <span><kbd>↑</kbd><kbd>↓</kbd>选择</span>
          <span><kbd>Enter</kbd>打开</span>
          <span><kbd>Esc</kbd>关闭</span>
        </div>
      </div>`;
    document.body.appendChild(overlay);

    const fab = document.createElement("button");
    fab.id = "searchFab";
    fab.type = "button";
    fab.title = "搜索（Ctrl + K）";
    fab.setAttribute("aria-label", "搜索");
    fab.textContent = "🔍";
    document.body.appendChild(fab);

    const input = overlay.querySelector("#searchInput");
    const results = overlay.querySelector("#searchResults");

    const open = () => {
      overlay.classList.add("open");
      input.value = "";
      render("");
      setTimeout(() => input.focus(), 30);
    };
    const close = () => overlay.classList.remove("open");
    const toggle = () => (overlay.classList.contains("open") ? close() : open());

    const openTheme = () => {
      const tb = document.getElementById("themeBtn");
      if (tb) tb.click();
    };

    fab.addEventListener("click", toggle);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });

    function highlight(text, q) {
      if (!q) return text;
      const i = text.toLowerCase().indexOf(q.toLowerCase());
      if (i < 0) return text;
      return (
        text.slice(0, i) +
        "<mark>" + text.slice(i, i + q.length) + "</mark>" +
        text.slice(i + q.length)
      );
    }

    function render(q) {
      q = q.trim().toLowerCase();
      cur = !q
        ? INDEX.slice(0, 10)
        : INDEX.filter((it) => (it.t + " " + it.d + " " + it.k).toLowerCase().includes(q));
      sel = 0;
      if (!cur.length) {
        results.innerHTML = `<div class="empty">没有找到「${q.replace(/</g, "&lt;")}」相关内容</div>`;
        return;
      }
      results.innerHTML = cur
        .map((it, i) => {
          const href = it.u || "#";
          const themeAttr = it.u ? "" : (it.c ? ' data-cmd="' + it.c + '"' : ' data-theme-open="1"');
          return (
            `<a href="${href}" class="${i === 0 ? "sel" : ""}" data-i="${i}"${themeAttr}>` +
            `<span class="st">${highlight(it.t, q)}</span><span class="sd">${it.d}</span></a>`
          );
        })
        .join("");
      results.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => close());
      });
    }

    function move(dir) {
      if (!cur.length) return;
      sel = (sel + dir + cur.length) % cur.length;
      results.querySelectorAll("a").forEach((a, i) => {
        a.classList.toggle("sel", i === sel);
        if (i === sel) a.scrollIntoView({ block: "nearest" });
      });
    }

    function go() {
      const it = cur[sel];
      if (!it) return;
      close();
      if (it.c) {
        runCmd(it.c);
        return;
      }
      if (it.u) location.href = it.u;
      else openTheme();
    }

    function runCmd(c) {
      if (c === "rain-on") { if (window.siteBg) window.siteBg("rain"); if (window.ACH) ACH.unlock("rain"); return; }
      if (c === "rain-off") { if (window.siteBg) window.siteBg(""); return; }
      if (c === "top") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      /* 其余 = 主题 id */
      if (window.__setTheme) window.__setTheme(c);
    }

    input.addEventListener("input", () => render(input.value));
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Enter") { e.preventDefault(); if (window.ACH) ACH.unlock("search"); go(); }
    });

    results.addEventListener("click", (e) => {
      const cmdA = e.target.closest("a[data-cmd]");
      if (cmdA) {
        e.preventDefault();
        close();
        runCmd(cmdA.dataset.cmd);
        return;
      }
      const a = e.target.closest("a");
      if (a && a.dataset.themeOpen !== undefined) {
        e.preventDefault();
        close();
        openTheme();
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
      } else if (e.key === "Escape") {
        close();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();

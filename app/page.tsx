"use client";

import { useEffect, useMemo, useState } from "react";

type Practice = {
  id: number;
  theme: string;
  title: string;
  intro: string;
  steps: string[];
  reflection: string;
  minutes: number;
};

type SavedState = {
  completed: number[];
  completedDates: string[];
  notes: Record<number, string>;
  history: Array<{ date: string; taskId: number }>;
};

const practices: Practice[] = [
  {
    id: 1,
    theme: "自我接纳",
    title: "停止一次自我贬低",
    intro: "今天不急着变优秀，先停止站在自己的对立面。",
    steps: ["留意一次“我不行”的念头", "把它改写成“我还不熟练，但可以先做一步”", "立刻完成那一步"],
    reflection: "今天，我在哪一刻选择了不再攻击自己？",
    minutes: 5,
  },
  {
    id: 2,
    theme: "课题分离",
    title: "归还一个不属于你的课题",
    intro: "别人的评价属于别人，你的行动才属于你。",
    steps: ["写下一个正在担心的评价", "问：结果由谁承担？", "只圈出你今天能负责的部分"],
    reflection: "放下对他人反应的控制后，我能做什么？",
    minutes: 8,
  },
  {
    id: 3,
    theme: "行动勇气",
    title: "做一件可能被拒绝的小事",
    intro: "勇气不是没有不安，而是不再让不安替你决定。",
    steps: ["提出一个真实的小请求", "不解释过度，也不预演结果", "接受对方有说“不”的自由"],
    reflection: "被拒绝的可能性，真的阻止了什么？",
    minutes: 10,
  },
  {
    id: 4,
    theme: "共同体感",
    title: "做一件不求回报的贡献",
    intro: "价值感不必靠胜过别人，也能来自“我对这里有用”。",
    steps: ["选一个身边的人或空间", "做一件具体的小帮助", "不提醒对方感谢你"],
    reflection: "贡献时，我感受到怎样的连接？",
    minutes: 10,
  },
  {
    id: 5,
    theme: "自我接纳",
    title: "允许自己普通一天",
    intro: "不把表现等同于价值，才能从比较中松开。",
    steps: ["删掉今天一项纯为证明自己的安排", "保留真正重要的一件事", "完成后允许自己休息"],
    reflection: "如果不用证明自己，我真正想把力气放在哪里？",
    minutes: 5,
  },
  {
    id: 6,
    theme: "横向关系",
    title: "把夸奖换成感谢",
    intro: "与其从上往下评价，不如平等地表达“你帮助了我”。",
    steps: ["找到一个想夸奖的人", "不说“你真棒”", "具体说“谢谢你做了……，它让我……”"],
    reflection: "感谢与评价，给人的感受有什么不同？",
    minutes: 5,
  },
  {
    id: 7,
    theme: "目的选择",
    title: "识别一个“做不到”的目的",
    intro: "有时“做不到”保护我们免于失败，也阻止我们开始。",
    steps: ["写下一件拖延的事", "补完：不行动能让我避免……", "把任务缩小到两分钟并开始"],
    reflection: "我的拖延曾在保护什么？现在还需要它吗？",
    minutes: 7,
  },
  {
    id: 8,
    theme: "活在当下",
    title: "认真完成眼前这一小节",
    intro: "人生不只在终点发生，此刻的行动本身就是生活。",
    steps: ["选一件正在做的小事", "关掉通知十分钟", "只关注过程，不评价产出"],
    reflection: "不急着抵达时，我注意到了什么？",
    minutes: 10,
  },
  {
    id: 9,
    theme: "行动勇气",
    title: "表达一次温和的不同意",
    intro: "关系的安全，不该以藏起真实的自己为代价。",
    steps: ["找一个低风险的分歧", "先承认对方的视角", "用“我的看法是……”说出立场"],
    reflection: "表达不同意见后，最坏的想象发生了吗？",
    minutes: 8,
  },
  {
    id: 10,
    theme: "自我接纳",
    title: "把比较变成观察",
    intro: "他人的进度不是你的成绩单。",
    steps: ["捕捉一次羡慕或自卑", "写下对方具体触动你的品质", "转成一个可学习的微动作"],
    reflection: "比较背后，藏着我的哪个愿望？",
    minutes: 6,
  },
  {
    id: 11,
    theme: "课题分离",
    title: "少解释一次",
    intro: "你可以认真做事，却无需负责让所有人理解你。",
    steps: ["留意一次急于自证的冲动", "只陈述事实与选择", "停下来，把判断留给对方"],
    reflection: "少解释之后，我失去了什么，又保住了什么？",
    minutes: 5,
  },
  {
    id: 12,
    theme: "共同体感",
    title: "主动建立一次连接",
    intro: "归属感不是等来的，它也可以由你先伸出手。",
    steps: ["想起一个许久未联系的人", "发送一句具体、真诚的问候", "不把回复速度理解成对你的评价"],
    reflection: "主动连接时，我克服了什么顾虑？",
    minutes: 5,
  },
  {
    id: 13,
    theme: "行动勇气",
    title: "带着不完美交付",
    intro: "完成一个七十分的版本，比想象一个满分版本更有力量。",
    steps: ["选一个卡住的小任务", "写下它的最低完成标准", "在十五分钟内交付或分享"],
    reflection: "不完美被看见后，真实结果是什么？",
    minutes: 15,
  },
  {
    id: 14,
    theme: "自我决定",
    title: "为自己做一个小选择",
    intro: "自由从承认“这是我的选择”开始。",
    steps: ["找出一句“我没办法”", "改写成“目前我选择……”", "决定继续，或承担代价做出改变"],
    reflection: "承认选择权后，我感到轻松还是不安？",
    minutes: 8,
  },
];

const storageKey = "courage-practice-v1";

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

export default function Home() {
  const [saved, setSaved] = useState<SavedState>({ completed: [], completedDates: [], notes: {}, history: [] });
  const [ready, setReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [timerState, setTimerState] = useState<"idle" | "running" | "paused">("idle");
  const [seconds, setSeconds] = useState(practices[0].minutes * 60);
  const [resetOpen, setResetOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [resetFields, setResetFields] = useState({ feeling: "", mine: "", notMine: "", next: "" });
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedState;
        setSaved({ ...parsed, history: parsed.history ?? [] });
        const firstOpen = practices.findIndex((item) => !parsed.completed.includes(item.id));
        setActiveIndex(firstOpen === -1 ? 0 : firstOpen);
      }
    } catch {
      // A private browsing policy may block storage; the practice still works.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(storageKey, JSON.stringify(saved));
  }, [saved, ready]);

  const active = practices[activeIndex];

  useEffect(() => {
    setSeconds(active.minutes * 60);
    setTimerState("idle");
  }, [active.id, active.minutes]);

  useEffect(() => {
    if (timerState !== "running") return;
    const timer = window.setInterval(() => {
      setSeconds((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setTimerState("paused");
          setToast("时间到了。你已经把勇气变成了行动。");
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timerState]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const last14Days = useMemo(() => {
    const items = [];
    for (let offset = 13; offset >= 0; offset -= 1) {
      const date = new Date();
      date.setDate(date.getDate() - offset);
      items.push({
        key: localDateKey(date),
        label: `${date.getMonth() + 1}/${date.getDate()}`,
        done: saved.completedDates.includes(localDateKey(date)),
      });
    }
    return items;
  }, [saved.completedDates]);

  const finishPractice = () => {
    const today = localDateKey();
    const nextCompleted = saved.completed.includes(active.id)
      ? saved.completed
      : [...saved.completed, active.id];
    const alreadyLogged = saved.history.some((entry) => entry.date === today && entry.taskId === active.id);
    setSaved({
      ...saved,
      completed: nextCompleted,
      completedDates: saved.completedDates.includes(today)
        ? saved.completedDates
        : [...saved.completedDates, today],
      history: alreadyLogged ? saved.history : [...saved.history, { date: today, taskId: active.id }],
    });
    setToast("已记下。改变不需要轰轰烈烈，今天这一步就算数。");
  };

  const movePractice = (direction: number) => {
    setActiveIndex((index) => (index + direction + practices.length) % practices.length);
  };

  const saveReset = () => {
    const summary = [resetFields.feeling, resetFields.mine, resetFields.notMine, resetFields.next]
      .filter(Boolean)
      .join("｜");
    if (!summary) return;
    window.localStorage.setItem("courage-reset-latest", JSON.stringify({ ...resetFields, date: localDateKey() }));
    setToast("已经理清。现在只做属于你的那一小步。");
    setResetOpen(false);
  };

  const progress = Math.min(100, Math.round((saved.completed.length / practices.length) * 100));
  const themeCounts = practices.reduce<Record<string, number>>((counts, practice) => {
    const times = saved.history.filter((entry) => entry.taskId === practice.id).length;
    counts[practice.theme] = (counts[practice.theme] ?? 0) + times;
    return counts;
  }, {});
  const maxThemeCount = Math.max(1, ...Object.values(themeCounts));
  const sortedHistory = [...saved.history].reverse();

  return (
    <main>
      <nav className="nav" aria-label="主导航">
        <a className="brand" href="#top" aria-label="勇气练习首页">
          <span className="brand-mark" aria-hidden="true"><i /><i /></span>
          <span>勇气练习</span>
        </a>
        <div className="nav-actions">
          <button className="text-button" onClick={() => setStatsOpen(true)}>历史统计</button>
          <button className="soft-button compact" onClick={() => setResetOpen(true)}>此刻有点难</button>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="eyebrow"><span />你的生活，从这一步重新选择</div>
        <h1>把人生<br /><em>还给自己。</em></h1>
        <p className="hero-copy">你不必先变得自信，才有资格开始。每天做一件诚实、具体、稍微需要一点勇气的事。</p>
        <a className="primary-button" href="#today">开始今天的练习 <span aria-hidden="true">↘</span></a>
        <div className="hero-note" aria-label="今日提醒">
          <span>今日提醒</span>
          <p>不以是否被喜欢为标准，<br />以是否忠于自己的选择为标准。</p>
        </div>
      </section>

      <section className="today-section" id="today">
        <div className="section-heading">
          <div>
            <span className="section-number">01</span>
            <h2>今天，只做这一件事</h2>
          </div>
          <div className="practice-nav" aria-label="切换练习">
            <button onClick={() => movePractice(-1)} aria-label="上一个练习">←</button>
            <span>{String(activeIndex + 1).padStart(2, "0")} / {practices.length}</span>
            <button onClick={() => movePractice(1)} aria-label="下一个练习">→</button>
          </div>
        </div>

        <article className="practice-card">
          <div className="card-main">
            <div className="theme-row">
              <span className="theme-pill">{active.theme}</span>
              <span className="duration">约 {active.minutes} 分钟</span>
            </div>
            <h3>{active.title}</h3>
            <p className="intro">{active.intro}</p>
            <ol className="steps">
              {active.steps.map((step, index) => (
                <li key={step}><span>{index + 1}</span><p>{step}</p></li>
              ))}
            </ol>
          </div>
          <div className="card-action">
            <div>
              <span className="action-label">行动计时</span>
              <strong className="timer" aria-live="polite">{formatTime(seconds)}</strong>
            </div>
            <button
              className="timer-button"
              onClick={() => setTimerState(timerState === "running" ? "paused" : "running")}
            >
              <span aria-hidden="true">{timerState === "running" ? "Ⅱ" : "▶"}</span>
              {timerState === "idle" ? "开始行动" : timerState === "running" ? "暂停一下" : "继续行动"}
            </button>
            <button className="done-button" onClick={finishPractice}>
              <span aria-hidden="true">✓</span>
              {saved.completed.includes(active.id) ? "今天已完成" : "完成今天的行动"}
            </button>
          </div>
        </article>
      </section>

      <section className="reflection-section">
        <div className="reflection-copy">
          <span className="section-number">02</span>
          <h2>给今天留一句话</h2>
          <p>不是复盘表现，而是看见自己如何选择。</p>
        </div>
        <div className="note-card">
          <label htmlFor="reflection">{active.reflection}</label>
          <textarea
            id="reflection"
            value={saved.notes[active.id] ?? ""}
            onChange={(event) => setSaved({ ...saved, notes: { ...saved.notes, [active.id]: event.target.value } })}
            placeholder="写下此刻真实的答案……"
            rows={4}
          />
          <span className="autosave">内容会自动保存在这台设备上</span>
        </div>
      </section>

      <section className="progress-section">
        <div className="progress-top">
          <div>
            <span className="section-number light">03</span>
            <h2>看见你走过的路</h2>
          </div>
          <div className="progress-score"><strong>{saved.completed.length}</strong><span>个练习<br />已经完成</span></div>
        </div>
        <div className="progress-line"><i style={{ width: `${progress}%` }} /></div>
        <div className="day-grid" aria-label="最近十四天的完成记录">
          {last14Days.map((day) => (
            <div className={day.done ? "day done" : "day"} key={day.key} title={day.done ? "已完成" : "未完成"}>
              <span>{day.done ? "✓" : "·"}</span>
              <small>{day.label}</small>
            </div>
          ))}
        </div>
        <p className="progress-caption">连续并不意味着从不间断。回来，就是继续。</p>
      </section>

      <section className="principles-section">
        <div className="section-heading principles-heading">
          <div>
            <span className="section-number">04</span>
            <h2>四个改变的支点</h2>
          </div>
          <p>当你不知道该怎么做，回到这四件事。</p>
        </div>
        <div className="principles-grid">
          <article><span>一</span><h3>接纳</h3><p>接受此刻真实的自己，不把“还不够好”当成敌人。</p></article>
          <article><span>二</span><h3>分离</h3><p>辨认谁承担结果，只负责属于自己的那一部分。</p></article>
          <article><span>三</span><h3>行动</h3><p>不等恐惧消失，在不确定中迈出一个小步。</p></article>
          <article><span>四</span><h3>连接</h3><p>不靠胜过别人证明价值，去感受自己对他人的贡献。</p></article>
        </div>
      </section>

      <footer>
        <div className="footer-mark" aria-hidden="true"><i /><i /></div>
        <p>你不需要成为另一个人。<br />你只需要开始选择新的行动。</p>
        <small>勇气练习 · 一个陪你回到自己身边的小工具</small>
      </footer>

      {resetOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setResetOpen(false);
        }}>
          <section className="reset-panel" role="dialog" aria-modal="true" aria-labelledby="reset-title">
            <button className="close-button" onClick={() => setResetOpen(false)} aria-label="关闭">×</button>
            <span className="panel-kicker">三步课题分离</span>
            <h2 id="reset-title">先不解决人生，<br />只理清这一刻。</h2>
            <label>我现在感到……
              <input value={resetFields.feeling} onChange={(e) => setResetFields({ ...resetFields, feeling: e.target.value })} placeholder="焦虑、委屈、害怕被否定……" />
            </label>
            <div className="split-inputs">
              <label>属于我的课题
                <textarea rows={2} value={resetFields.mine} onChange={(e) => setResetFields({ ...resetFields, mine: e.target.value })} placeholder="我的表达、选择与行动" />
              </label>
              <label>不属于我的课题
                <textarea rows={2} value={resetFields.notMine} onChange={(e) => setResetFields({ ...resetFields, notMine: e.target.value })} placeholder="别人的评价、反应与决定" />
              </label>
            </div>
            <label>我现在能做的最小一步
              <input value={resetFields.next} onChange={(e) => setResetFields({ ...resetFields, next: e.target.value })} placeholder="小到五分钟内就能开始" />
            </label>
            <button className="panel-submit" onClick={saveReset}>保存，然后去行动 <span>→</span></button>
          </section>
        </div>
      )}

      {statsOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setStatsOpen(false);
        }}>
          <section className="stats-panel" role="dialog" aria-modal="true" aria-labelledby="stats-title">
            <button className="close-button" onClick={() => setStatsOpen(false)} aria-label="关闭">×</button>
            <span className="panel-kicker">你的改变轨迹</span>
            <h2 id="stats-title">每一步，<br />都已经算数。</h2>

            <div className="stat-cards">
              <article><strong>{saved.history.length}</strong><span>累计行动</span></article>
              <article><strong>{saved.completedDates.length}</strong><span>活跃天数</span></article>
              <article><strong>{saved.completed.length}</strong><span>解锁练习</span></article>
            </div>

            <div className="stats-block">
              <h3>最近 14 天</h3>
              <div className="stats-days">
                {last14Days.map((day) => {
                  const count = saved.history.filter((entry) => entry.date === day.key).length;
                  return (
                    <div key={day.key} className={count ? "stats-day active" : "stats-day"}>
                      <span style={{ height: count ? `${Math.min(100, 28 + count * 24)}%` : "7%" }} />
                      <small>{day.label}</small>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="stats-block">
              <h3>练习主题</h3>
              <div className="theme-stats">
                {Object.entries(themeCounts).map(([theme, count]) => (
                  <div className="theme-stat" key={theme}>
                    <span>{theme}</span>
                    <i><b style={{ width: `${(count / maxThemeCount) * 100}%` }} /></i>
                    <strong>{count}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="stats-block history-block">
              <h3>行动历史</h3>
              {sortedHistory.length === 0 ? (
                <div className="empty-history">完成第一个练习后，你的行动会出现在这里。</div>
              ) : (
                <ol className="history-list">
                  {sortedHistory.map((entry, index) => {
                    const practice = practices.find((item) => item.id === entry.taskId);
                    return (
                      <li key={`${entry.date}-${entry.taskId}-${index}`}>
                        <time>{entry.date.replaceAll("-", ".")}</time>
                        <div><strong>{practice?.title ?? "勇气练习"}</strong><span>{practice?.theme}</span></div>
                        <b aria-label="已完成">✓</b>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
          </section>
        </div>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}

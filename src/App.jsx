import { useState } from "react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, ResponsiveContainer, Legend,
} from "recharts";

/* ── Constants ─────────────────────────────────────────────────────────────── */
const SKILLS = ["따뜻함", "리더십", "싸움능력", "용맹함", "배려심"];

const WANINI_DATA = [
  { subject: "따뜻함", value: 4 },
  { subject: "리더십", value: 2 },
  { subject: "싸움능력", value: 2 },
  { subject: "용맹함", value: 5 },
  { subject: "배려심", value: 4 },
];

const LABEL_MAP = {
  0: "전혀 옳지 않다", 1: "옳지 않다", 2: "약간 옳지 않다",
  3: "보통이다", 4: "약간 옳다", 5: "옳다", 6: "매우 옳다",
};

const STEPS = [
  { label: "기억에 남는 말", emoji: "📖" },
  { label: "등장인물 탐구",  emoji: "🦁" },
  { label: "장점 찾기",      emoji: "⭐" },
  { label: "듣고 싶은 말",  emoji: "💬" },
  { label: "가치 토론",      emoji: "⚖️" },
];

const INITIAL = {
  act0: { quote: "", feeling: "" },
  act1: {
    malaika: { 따뜻함: 3, 리더십: 3, 싸움능력: 3, 용맹함: 3, 배려심: 3 },
    me:      { 따뜻함: 3, 리더십: 3, 싸움능력: 3, 용맹함: 3, 배려심: 3 },
  },
  act2: { wanini: ["", ""], malaika: ["", ""], me: ["", "", "", "", ""] },
  act3: { waniniHate: "", myHate: "", fromParents: "", fromTeacher: "", fromFriends: "" },
  act4: { sliderValue: 3, reason: "" },
};

/* ── Shared UI ──────────────────────────────────────────────────────────────── */
function StepBar({ current }) {
  return (
    <div className="flex items-center justify-center gap-1 mb-8 px-2 flex-wrap">
      {STEPS.map((step, i) => (
        <div key={i} className="flex items-center">
          <div className={`flex flex-col items-center transition-all duration-300 ${current === i ? "scale-110" : ""}`}>
            <div className={`w-11 h-11 rounded-full flex items-center justify-center text-lg font-bold shadow border-2 transition-all duration-300 ${
              current > i   ? "bg-amber-400 border-amber-500 text-white"
              : current === i ? "bg-green-700 border-green-800 text-white"
              :                 "bg-white border-gray-300 text-gray-400"
            }`}>
              {current > i ? "✓" : step.emoji}
            </div>
            <span className={`text-xs mt-1 font-semibold whitespace-nowrap ${
              current === i ? "text-green-700" : current > i ? "text-amber-600" : "text-gray-400"
            }`}>
              {step.label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={`w-6 h-1 mx-0.5 rounded-full mt-[-14px] transition-all duration-300 ${
              current > i ? "bg-amber-400" : "bg-gray-200"
            }`} />
          )}
        </div>
      ))}
    </div>
  );
}

function Field({ value, onChange, placeholder, rows = 1 }) {
  const cls = "w-full border-2 border-green-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-green-500 bg-white transition-colors resize-none";
  return rows > 1
    ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows} className={cls} />
    : <input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className={cls} />;
}

/* ── Book Cover (SVG illustration) ─────────────────────────────────────────── */
function BookCover() {
  const stars = [
    [22,18],[55,30],[88,12],[148,22],[183,38],[198,16],
    [42,58],[168,52],[118,42],[78,68],[18,78],[193,72],
    [130,15],[68,48],[170,30],[40,35],[200,55],[90,55],
  ];
  return (
    <svg viewBox="0 0 220 300" xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full rounded-2xl shadow-2xl" style={{ display:"block" }}>
      <defs>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d4d3a" />
          <stop offset="60%" stopColor="#145a3c" />
          <stop offset="100%" stopColor="#7c4a12" />
        </linearGradient>
        <radialGradient id="crownGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fcd34d" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#fcd34d" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Background */}
      <rect width="220" height="300" fill="url(#bgGrad)" />

      {/* Stars */}
      {stars.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.2 : 0.7} fill="white" opacity={0.75} />
      ))}

      {/* Crown glow */}
      <ellipse cx="110" cy="92" rx="52" ry="46" fill="url(#crownGlow)" />

      {/* Crown body */}
      <polygon points="80,114 90,72 101,95 110,63 119,95 130,72 140,114"
        fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="80" y="111" width="60" height="9" rx="3" fill="#f59e0b" />

      {/* Crown jewels */}
      <circle cx="110" cy="77" r="4.5" fill="#ef4444" />
      <circle cx="92"  cy="90" r="3"   fill="#60a5fa" />
      <circle cx="128" cy="90" r="3"   fill="#34d399" />

      {/* Savannah ground */}
      <rect x="0" y="242" width="220" height="58" fill="#5c3208" opacity="0.65" />
      <ellipse cx="110" cy="255" rx="130" ry="20" fill="#7c4a12" opacity="0.4" />

      {/* Grass tufts */}
      {[10,30,52,74,96,118,140,162,185,205].map((x, i) => (
        <g key={i}>
          <line x1={x}   y1="246" x2={x-5} y2="228" stroke="#0a3d2a" strokeWidth="2.2" strokeLinecap="round"/>
          <line x1={x}   y1="246" x2={x}   y2="222" stroke="#0d5436" strokeWidth="1.8" strokeLinecap="round"/>
          <line x1={x}   y1="246" x2={x+5} y2="226" stroke="#0a3d2a" strokeWidth="2.2" strokeLinecap="round"/>
        </g>
      ))}

      {/* Acacia tree (right side) */}
      <line x1="195" y1="242" x2="195" y2="195" stroke="#3b1a06" strokeWidth="3" />
      <ellipse cx="193" cy="188" rx="16" ry="9" fill="#0a3d2a" opacity="0.9" />
      <ellipse cx="205" cy="192" rx="11" ry="6" fill="#0d5436" opacity="0.8" />

      {/* Lion silhouettes */}
      {[28, 62, 96, 130, 162].map((x, i) => {
        const sc = 0.68 + i * 0.035;
        return (
          <g key={i} transform={`translate(${x},240) scale(${sc})`}>
            <ellipse cx="0" cy="0" rx="12" ry="6.5" fill="#111" />
            <circle cx="-9" cy="-5" r="5.5" fill="#111" />
            <line x1="-7" y1="5"  x2="-9"  y2="16" stroke="#111" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="-2" y1="6"  x2="-3"  y2="17" stroke="#111" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="4"  y1="6"  x2="5"   y2="17" stroke="#111" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="9"  y1="5"  x2="13"  y2="16" stroke="#111" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M12,0 Q22,-7 18,-14" stroke="#111" strokeWidth="2" fill="none" strokeLinecap="round"/>
          </g>
        );
      })}

      {/* Title */}
      <text x="110" y="152" textAnchor="middle"
        fontFamily="'Noto Sans KR',sans-serif" fontSize="19" fontWeight="900"
        fill="white" letterSpacing="1.5">푸른 사자</text>
      <text x="110" y="183" textAnchor="middle"
        fontFamily="'Noto Sans KR',sans-serif" fontSize="30" fontWeight="900"
        fill="#fbbf24" letterSpacing="4">와니니</text>

      {/* Divider */}
      <line x1="65" y1="192" x2="155" y2="192" stroke="#fbbf24" strokeWidth="0.8" opacity="0.5" />

      {/* Author */}
      <text x="110" y="207" textAnchor="middle"
        fontFamily="'Noto Sans KR',sans-serif" fontSize="9.5"
        fill="#a7f3d0" opacity="0.85">이현 글 | 오윤화 그림</text>
    </svg>
  );
}

/* ── Activity 0: Book Cover + Memorable Quote ───────────────────────────────── */
function Activity0({ data, setData }) {
  const set = (k, v) => setData(d => ({ ...d, [k]: v }));
  return (
    <div>
      <div className="text-center mb-5">
        <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">활동 1</span>
        <h2 className="text-2xl font-black text-green-900 mt-2">📖 기억에 남는 말</h2>
        <p className="text-gray-500 text-sm mt-1">책을 읽으며 마음에 남은 말을 찾아보세요!</p>
      </div>

      {/* Book cover centered */}
      <div className="flex justify-center mb-6">
        <div className="w-44">
          <BookCover />
          <p className="text-center text-xs text-gray-400 mt-2 font-semibold">푸른사자 와니니 1</p>
        </div>
      </div>

      {/* Inputs full-width */}
      <div className="space-y-4">
        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-5">
          <label className="block font-black text-amber-900 text-base mb-1">
            ✨ 가장 기억에 남는 말
          </label>
          <p className="text-xs text-amber-700 mb-3">
            책에서 읽은 말 중 가장 마음에 남거나 중요하다고 생각한 문장을 적어보세요.
          </p>
          <Field
            value={data.quote}
            onChange={v => set("quote", v)}
            placeholder="책에서 찾은 말을 써보세요 ✏️"
            rows={3}
          />
        </div>

        <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-5">
          <label className="block font-black text-sky-900 text-base mb-1">
            💭 그 말이 기억에 남는 이유는?
          </label>
          <p className="text-xs text-sky-700 mb-3">
            왜 그 말이 마음에 남았는지, 어떤 느낌이 들었는지 적어보세요.
          </p>
          <Field
            value={data.feeling}
            onChange={v => set("feeling", v)}
            placeholder="내 생각과 느낌을 자유롭게 써보세요 🌿"
            rows={3}
          />
        </div>
      </div>
    </div>
  );
}

/* ── Activity 1: Character Radar ────────────────────────────────────────────── */
function Activity1({ data, setData }) {
  const { malaika, me } = data;
  const setMalaika = (s, v) => setData(d => ({ ...d, malaika: { ...d.malaika, [s]: v } }));
  const setMe      = (s, v) => setData(d => ({ ...d, me:      { ...d.me,      [s]: v } }));

  const combined = SKILLS.map(s => ({
    subject: s,
    와니니:   WANINI_DATA.find(d => d.subject === s)?.value ?? 0,
    말라이카: malaika[s],
  }));

  const meChart = SKILLS.map(s => ({ subject: s, 나: me[s] }));

  return (
    <div>
      <div className="text-center mb-5">
        <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">활동 2</span>
        <h2 className="text-2xl font-black text-green-900 mt-2">🦁 등장인물 탐구하기</h2>
        <p className="text-gray-500 text-sm mt-1">와니니, 말라이카의 성격을 비교하고, 내 성격도 분석해봐요!</p>
      </div>

      {/* ① 와니니 vs 말라이카 비교 차트 */}
      <div className="bg-gradient-to-br from-amber-50 to-emerald-50 border-2 border-amber-200 rounded-2xl p-4 mb-4">
        <h3 className="text-center font-bold text-gray-700 mb-1">
          🦁 와니니 <span className="text-amber-500">vs</span> 👧 말라이카 성격 비교
        </h3>
        <p className="text-center text-xs text-gray-400 mb-2">슬라이더로 말라이카의 점수를 조절해보세요</p>
        <ResponsiveContainer width="100%" height={250}>
          <RadarChart data={combined}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fontWeight: "bold" }} />
            <PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fontSize: 9 }} />
            <Radar name="🦁 와니니"  dataKey="와니니"   stroke="#f59e0b" fill="#fbbf24" fillOpacity={0.45} />
            <Radar name="👧 말라이카" dataKey="말라이카" stroke="#10b981" fill="#34d399" fillOpacity={0.4}  />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* 와니니 읽기 전용 + 말라이카 슬라이더 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4">
          <h4 className="font-bold text-amber-700 mb-3">🦁 와니니 <span className="text-xs font-normal text-amber-500">(책 기준)</span></h4>
          {WANINI_DATA.map(({ subject, value }) => (
            <div key={subject} className="mb-2">
              <div className="flex justify-between text-sm font-semibold text-amber-800 mb-0.5">
                <span>{subject}</span>
                <span className="bg-amber-200 px-2 rounded-full">{value}점</span>
              </div>
              <div className="w-full h-2 bg-amber-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full transition-all" style={{ width:`${(value/5)*100}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4">
          <h4 className="font-bold text-emerald-700 mb-3">👧 말라이카 <span className="text-xs font-normal text-emerald-500">(내 생각)</span></h4>
          {SKILLS.map(skill => (
            <div key={skill} className="mb-2">
              <div className="flex justify-between text-sm font-semibold text-emerald-800 mb-0.5">
                <span>{skill}</span>
                <span className="bg-emerald-200 px-2 rounded-full">{malaika[skill]}점</span>
              </div>
              <input type="range" min="0" max="5" step="1" value={malaika[skill]}
                onChange={e => setMalaika(skill, Number(e.target.value))}
                className="w-full accent-emerald-500" />
            </div>
          ))}
        </div>
      </div>

      {/* ② 나의 성격 분석 */}
      <div className="border-t-2 border-dashed border-indigo-200 pt-5">
        <div className="text-center mb-4">
          <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full">나의 성격 분석</span>
          <p className="text-gray-500 text-sm mt-2">다른 색 펜으로 내 성격을 분석해봐요!</p>
        </div>

        {/* 나의 레이더 차트 */}
        <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-4 mb-4">
          <h3 className="text-center font-bold text-indigo-700 mb-1">🙋 나의 성격 그래프</h3>
          <p className="text-center text-xs text-indigo-400 mb-2">슬라이더로 내 성격을 분석해보세요</p>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={meChart}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fontWeight: "bold" }} />
              <PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fontSize: 9 }} />
              <Radar name="🙋 나" dataKey="나" stroke="#6366f1" fill="#818cf8" fillOpacity={0.5} />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* 나의 슬라이더 */}
        <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-4">
          <h4 className="font-bold text-indigo-700 mb-3">🙋 나의 성격 점수</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
            {SKILLS.map(skill => (
              <div key={skill} className="mb-3">
                <div className="flex justify-between text-sm font-semibold text-indigo-800 mb-0.5">
                  <span>{skill}</span>
                  <span className="bg-indigo-200 px-2 rounded-full">{me[skill]}점</span>
                </div>
                <input type="range" min="0" max="5" step="1" value={me[skill]}
                  onChange={e => setMe(skill, Number(e.target.value))}
                  className="w-full accent-indigo-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Activity 2: Strengths ──────────────────────────────────────────────────── */
function Activity2({ data, setData }) {
  const update = (who, idx, val) => setData(d => {
    const arr = [...d[who]]; arr[idx] = val; return { ...d, [who]: arr };
  });
  const cols = [
    { key:"wanini",  label:"와니니",  emoji:"🦁", count:2, c:"amber"   },
    { key:"malaika", label:"말라이카", emoji:"👧", count:2, c:"emerald" },
    { key:"me",      label:"나",      emoji:"🙋", count:5, c:"indigo"  },
  ];
  return (
    <div>
      <div className="text-center mb-5">
        <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">활동 3</span>
        <h2 className="text-2xl font-black text-green-900 mt-2">⭐ 장점 찾기</h2>
        <p className="text-gray-500 text-sm mt-1">각 인물과 나의 장점을 찾아 써보세요!</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cols.map(({ key, label, emoji, count, c }) => (
          <div key={key} className={`bg-${c}-50 border-2 border-${c}-200 rounded-2xl p-4`}>
            <div className="text-center mb-3">
              <div className="text-3xl mb-1">{emoji}</div>
              <h3 className={`font-black text-lg text-${c}-800`}>{label}</h3>
              <span className={`text-xs font-bold bg-${c}-200 px-2 py-0.5 rounded-full`}>{count}개</span>
            </div>
            <div className="space-y-2">
              {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-xs font-bold text-gray-400">{i+1}</span>
                  <Field value={data[key][i]||""} onChange={v => update(key,i,v)} placeholder="장점을 써보세요" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Activity 3: Words ──────────────────────────────────────────────────────── */
function Activity3({ data, setData }) {
  const set = (k, v) => setData(d => ({ ...d, [k]: v }));
  return (
    <div>
      <div className="text-center mb-5">
        <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">활동 4</span>
        <h2 className="text-2xl font-black text-green-900 mt-2">💬 듣고 싶지 않은 말</h2>
        <p className="text-gray-500 text-sm mt-1">제4장 – 와니니가 듣기 싫었던 말을 생각해봐요</p>
      </div>
      <div className="space-y-4">
        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4">
          <label className="block font-bold text-amber-800 mb-2">🦁 와니니가 듣고 싶지 않았던 말은?</label>
          <Field value={data.waniniHate} onChange={v=>set("waniniHate",v)} placeholder="책에서 찾아서 써보세요" />
        </div>
        <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4">
          <label className="block font-bold text-rose-800 mb-2">😣 나도 듣기 싫은 말이나 행동이 있나요?</label>
          <Field value={data.myHate} onChange={v=>set("myHate",v)} placeholder="솔직하게 써보세요" rows={2} />
        </div>
        <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4">
          <h3 className="font-bold text-sky-800 mb-3">💙 내가 듣고 싶은 말은?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { key:"fromParents", emoji:"💛", label:"부모님에게" },
              { key:"fromTeacher", emoji:"📚", label:"선생님에게" },
              { key:"fromFriends", emoji:"👫", label:"친구들에게" },
            ].map(({ key, emoji, label }) => (
              <div key={key} className="bg-white border-2 border-sky-200 rounded-xl p-3">
                <div className="font-bold text-sky-700 mb-2 text-sm">{emoji} {label}</div>
                <Field value={data[key]} onChange={v=>set(key,v)} placeholder="듣고 싶은 말" rows={3} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Activity 4: Value Line ─────────────────────────────────────────────────── */
function Activity4({ data, setData }) {
  const set = (k, v) => setData(d => ({ ...d, [k]: v }));
  const pct = Math.round((data.sliderValue / 6) * 100);
  return (
    <div>
      <div className="text-center mb-5">
        <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">활동 5</span>
        <h2 className="text-2xl font-black text-green-900 mt-2">⚖️ 내 생각 정리하기</h2>
        <p className="text-gray-500 text-sm mt-1">가치수직선 토론</p>
      </div>
      <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6">
        <div className="bg-white rounded-xl p-4 mb-5 border border-green-100">
          <p className="font-bold text-green-900">마디바의 행동은 옳은가요, 옳지 않은가요?</p>
          <p className="text-sm text-gray-600 mt-1">마디바가 중요하게 생각하는 가치와 행동을 내 기준으로 판단해보세요.</p>
        </div>
        <div className="mb-6">
          <div className="flex justify-between text-sm font-bold mb-2">
            <span className="text-red-500">👎 옳지 않다</span>
            <span className="text-green-600">옳다 👍</span>
          </div>
          <div className="relative pt-8">
            <div className="absolute text-2xl transition-all duration-200"
              style={{ left:`calc(${pct}% - 14px)`, top:0 }}>🦁</div>
            <input type="range" min="0" max="6" step="1" value={data.sliderValue}
              onChange={e => set("sliderValue", Number(e.target.value))}
              className="w-full h-4 rounded-full appearance-none accent-green-600 cursor-pointer"
              style={{ background:"linear-gradient(to right,#ef4444 0%,#f59e0b 50%,#22c55e 100%)" }} />
          </div>
          <div className="text-center mt-4">
            <span className="bg-green-700 text-white font-bold px-4 py-2 rounded-full text-sm shadow">
              {LABEL_MAP[data.sliderValue]}
            </span>
          </div>
        </div>
        <label className="block font-bold text-green-800 mb-2">✏️ 이유:</label>
        <Field value={data.reason} onChange={v=>set("reason",v)} placeholder="그렇게 생각한 이유를 써보세요" rows={4} />
      </div>
    </div>
  );
}

/* ── Results Summary ────────────────────────────────────────────────────────── */
function ResultCard({ emoji, title, bgClass, borderClass, titleClass, children }) {
  return (
    <div className={`${bgClass} ${borderClass} border-2 rounded-2xl p-4`}>
      <h3 className={`font-black text-sm mb-3 ${titleClass} flex items-center gap-1`}>
        <span>{emoji}</span> {title}
      </h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function ResultRow({ label, value }) {
  return (
    <div>
      <p className="text-xs font-bold text-gray-500 mb-0.5">{label}</p>
      <p className={`text-sm pl-2 border-l-2 ${value ? "border-green-300 text-gray-800" : "border-gray-200 text-gray-400 italic"}`}>
        {value || "작성하지 않았어요"}
      </p>
    </div>
  );
}

function ResultsScreen({ act0, act1, act2, act3, act4, onReset }) {
  return (
    <div>
      {/* Celebration header */}
      <div className="text-center mb-6">
        <div className="text-6xl mb-2" style={{ animation:"bounce 1s infinite" }}>🎉</div>
        <h2 className="text-2xl font-black text-green-900">활동 완료! 정말 잘했어요!</h2>
        <p className="text-gray-500 text-sm mt-1">지금까지 쓴 내용을 모두 모아봤어요 🦁</p>
      </div>

      <div className="space-y-4">

        {/* ① 기억에 남는 말 */}
        <ResultCard emoji="📖" title="활동 1 · 기억에 남는 말"
          bgClass="bg-amber-50" borderClass="border-amber-200" titleClass="text-amber-800">
          <ResultRow label="✨ 가장 기억에 남는 말" value={act0.quote} />
          <ResultRow label="💭 기억에 남는 이유"   value={act0.feeling} />
        </ResultCard>

        {/* ② 등장인물 탐구 – score table */}
        <ResultCard emoji="🦁" title="활동 2 · 등장인물 탐구 – 성격 점수 비교"
          bgClass="bg-emerald-50" borderClass="border-emerald-200" titleClass="text-emerald-800">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label:"🦁 와니니 (책 기준)",   vals: Object.fromEntries(WANINI_DATA.map(d=>[d.subject,d.value])), color:"amber"   },
              { label:"👧 말라이카 (내 생각)", vals: act1.malaika, color:"emerald" },
              { label:"🙋 나 (내 분석)",       vals: act1.me,      color:"indigo"  },
            ].map(({ label, vals, color }) => (
              <div key={label}>
                <p className={`text-xs font-bold text-${color}-700 mb-1`}>{label}</p>
                {SKILLS.map(s => (
                  <div key={s} className={`flex justify-between text-xs py-0.5 border-b border-${color}-100 text-gray-700`}>
                    <span>{s}</span>
                    <span className="font-bold">{vals[s]}점</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </ResultCard>

        {/* ③ 장점 찾기 */}
        <ResultCard emoji="⭐" title="활동 3 · 장점 찾기"
          bgClass="bg-indigo-50" borderClass="border-indigo-200" titleClass="text-indigo-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { key:"wanini",  label:"🦁 와니니",  items: act2.wanini,  color:"amber"   },
              { key:"malaika", label:"👧 말라이카", items: act2.malaika, color:"emerald" },
              { key:"me",      label:"🙋 나",      items: act2.me,      color:"indigo"  },
            ].map(({ key, label, items, color }) => (
              <div key={key}>
                <p className={`text-xs font-bold text-${color}-700 mb-1`}>{label}</p>
                {items.map((v, i) => (
                  <p key={i} className={`text-xs py-0.5 border-b border-${color}-100 ${v ? "text-gray-800" : "text-gray-300 italic"}`}>
                    {i+1}. {v || "미작성"}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </ResultCard>

        {/* ④ 듣고 싶은 말 */}
        <ResultCard emoji="💬" title="활동 4 · 듣고 싶지 않은 말"
          bgClass="bg-rose-50" borderClass="border-rose-200" titleClass="text-rose-800">
          <ResultRow label="🦁 와니니가 듣기 싫었던 말" value={act3.waniniHate} />
          <ResultRow label="😣 내가 듣기 싫은 말/행동"  value={act3.myHate} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2 pt-2 border-t border-rose-100">
            {[
              { key:"fromParents", emoji:"💛", label:"부모님에게" },
              { key:"fromTeacher", emoji:"📚", label:"선생님에게" },
              { key:"fromFriends", emoji:"👫", label:"친구들에게" },
            ].map(({ key, emoji, label }) => (
              <div key={key}>
                <p className="text-xs font-bold text-sky-700 mb-0.5">{emoji} {label}</p>
                <p className={`text-xs ${act3[key] ? "text-gray-800" : "text-gray-400 italic"}`}>
                  {act3[key] || "미작성"}
                </p>
              </div>
            ))}
          </div>
        </ResultCard>

        {/* ⑤ 가치수직선 */}
        <ResultCard emoji="⚖️" title="활동 5 · 가치수직선 토론"
          bgClass="bg-green-50" borderClass="border-green-200" titleClass="text-green-800">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs text-gray-500">나의 판단:</span>
            <span className="bg-green-700 text-white font-bold px-3 py-1 rounded-full text-xs shadow">
              {LABEL_MAP[act4.sliderValue]}
            </span>
            <span className="text-xs text-gray-400">({act4.sliderValue} / 6)</span>
          </div>
          {/* Mini value line visual */}
          <div className="relative h-5 rounded-full mb-3 overflow-visible"
            style={{ background:"linear-gradient(to right,#ef4444,#f59e0b,#22c55e)" }}>
            <div className="absolute text-base top-[-4px] transition-all"
              style={{ left:`calc(${Math.round((act4.sliderValue/6)*100)}% - 10px)` }}>🦁</div>
          </div>
          <ResultRow label="이유" value={act4.reason} />
        </ResultCard>
      </div>

      {/* Footer encouragement */}
      <div className="mt-6 rounded-2xl p-5 text-center"
        style={{ background:"linear-gradient(135deg,#fef3c7,#d1fae5)" }}>
        <p className="font-black text-lg text-amber-800">🌅 아프리카 초원처럼</p>
        <p className="text-amber-700 text-sm mt-1">
          와니니처럼 용감하고, 말라이카처럼 씩씩하게!<br/>앞으로도 멋진 독서 여행을 떠나보세요 🌿
        </p>
      </div>

      <div className="text-center mt-5">
        <button onClick={onReset}
          className="bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-3 rounded-full transition-colors shadow-lg">
          🔄 처음부터 다시 하기
        </button>
      </div>
    </div>
  );
}

/* ── Main App ───────────────────────────────────────────────────────────────── */
export default function App() {
  const [step, setStep]   = useState(0);
  const [done, setDone]   = useState(false);
  const [act0, setAct0]   = useState(INITIAL.act0);
  const [act1, setAct1]   = useState(INITIAL.act1);
  const [act2, setAct2]   = useState(INITIAL.act2);
  const [act3, setAct3]   = useState(INITIAL.act3);
  const [act4, setAct4]   = useState(INITIAL.act4);

  const reset = () => {
    setStep(0); setDone(false);
    setAct0(INITIAL.act0); setAct1(INITIAL.act1);
    setAct2(INITIAL.act2); setAct3(INITIAL.act3); setAct4(INITIAL.act4);
  };

  const TOTAL = STEPS.length;
  const next = () => step < TOTAL - 1 ? setStep(step + 1) : setDone(true);
  const prev = () => step > 0 && setStep(step - 1);

  const activities = [
    <Activity0 data={act0} setData={setAct0} />,
    <Activity1 data={act1} setData={setAct1} />,
    <Activity2 data={act2} setData={setAct2} />,
    <Activity3 data={act3} setData={setAct3} />,
    <Activity4 data={act4} setData={setAct4} />,
  ];

  return (
    <div className="min-h-screen py-6 px-4"
      style={{ background:"linear-gradient(135deg,#d9f99d 0%,#fef3c7 40%,#bfdbfe 100%)",
               fontFamily:"'Noto Sans KR',sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700;900&display=swap" rel="stylesheet" />

      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-block bg-green-800 text-white px-6 py-2 rounded-full font-black text-lg shadow-lg">
          🦁 푸른사자 와니니 독서 활동
        </div>
        <p className="text-green-900 text-xs mt-2 font-semibold">이현 작가 | 활동 워크북</p>
      </div>

      {/* Main card */}
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-6 md:p-8">
        {done ? (
          <ResultsScreen act0={act0} act1={act1} act2={act2} act3={act3} act4={act4} onReset={reset} />
        ) : (
          <>
            <StepBar current={step} />
            <div className="min-h-64">{activities[step]}</div>

            {/* Nav */}
            <div className="flex justify-between items-center mt-8 pt-4 border-t border-gray-100">
              <button onClick={prev} disabled={step === 0}
                className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all ${
                  step === 0 ? "text-gray-300 cursor-not-allowed" : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                }`}>
                ← 이전 활동
              </button>
              <span className="text-xs text-gray-400 font-semibold">{step + 1} / {TOTAL}</span>
              <button onClick={next}
                className="px-5 py-2.5 rounded-full font-bold text-sm bg-green-700 hover:bg-green-800 text-white transition-colors shadow-md">
                {step === TOTAL - 1 ? "🎉 결과 보기" : "다음 활동 →"}
              </button>
            </div>
          </>
        )}
      </div>

      {!done && (
        <div className="text-center mt-4">
          <button onClick={reset} className="text-xs text-gray-500 hover:text-gray-700 underline">
            처음부터 다시 하기
          </button>
        </div>
      )}
    </div>
  );
}

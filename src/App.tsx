/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Tv, 
  Megaphone, 
  Smartphone, 
  Dice5, 
  Camera, 
  ArrowLeft, 
  Clock, 
  Lightbulb,
  ChevronDown
} from 'lucide-react';

// Recommended Recipe: Recipe 8 (Clean Utility / Minimal)
// with a touch of Recipe 5 (Brutalist) for the interactive cards.

const FEED_DATA = {
  video: [
    "🔥 스트레스 풀리는 불닭 먹방", "🥘 마라탕 맛집 도장깨기", "🌶️ 매운 떡볶이 레시피 공개", "🍜 캡사이신 챌린지 브이로그", "🥓 매콤 고추장 삼겹살 요리",
    "🍙 땡초 김밥 만들기 꿀팁", "🍝 매콤 투움바 파스타 vlog", "🥡 마라샹궈 제대로 즐기는 법", "🍜 매운 짬뽕 맛집 탐방기", "🧊 매운 냉면 먹방 챌린지",
    "🥬 담백한 샤브샤브 먹방", "🥗 다이어트 샐러드 맛집 추천", "🍲 두부 요리 건강 레시피", "🍚 자극적이지 않은 한식 한상", "🧂 저염식 식단 공유 브이로그",
    "🥣 시원한 콩나물국 끓이기", "🐟 담백한 생선구이 정식", "🌽 비건 비빔밥 만들기 vlog", "🍵 따뜻한 스프 만들기", "🥣 아침 오트밀 레시피"
  ],
  ad: [
    "📅 갓생 살기! 2024 플래너 광고", "📱 시간 관리 끝판왕 앱 출시", "🎓 자기계발 1등 온라인 강의", "⏳ 루틴 만들기 30일 챌린지", "📘 스케줄러 전문 쇼핑몰",
    "✍️ 독서 기록장 할인 이벤트", "💡 노션 템플릿 99% 할인", "🏆 자격증 시험 합격 패스", "📝 오늘의 할 일 관리 서비스", "📚 성장을 위한 도서 추천 광고",
    "✈️ 지금 떠나는 랜덤 여행 티켓", "🏕️ 당일치기 캠핑 용품 특가", "🎟️ 선착순 게릴라 세일 정보", "🗺️ 즉흥 여행 브이로그 앱", "⚡ 번개 모임 어플 '지금만나'",
    "🔍 주변 핫플레이스 자동 추천", "🎉 오늘 열리는 지역 축제 정보", "🎨 원데이 클래스 수강권", "🍴 근처 맛집 예약 서비스", "📦 패션 스타일링 랜덤박스"
  ],
  shorts: [
    "🎬 1분 영화 요약: 반전 주의", "📺 넷플릭스 이번주 신작 소개", "🔥 지금 가장 핫한 쇼츠 모음", "🎭 드라마 명장면 하이라이트", "⭐ 아이돌 무대 직캠 챌린지",
    "🤣 예능 레전드 웃음 참기", "🎥 애니메이션 명대사 모음", "📢 뉴스 1분 요약 쇼츠", "🍔 먹방 쇼츠: 소리 주의", "💻 개발자 공감 숏폼 영상",
    "💪 홈트레이닝 10분 챌린지", "🧘 아침 스트레칭 루틴", "⛰️ 등산 코스 30초 요약", "🏃‍♀️ 조깅 브이로그 Shorts", "💃 틱톡 인기 댄스 커버",
    "⚽ 축구 골장면 하이라이트", "🎾 테니스 기초 1분 강좌", "🏕️ 캠핑 장비 30초 리뷰", "🌳 산책길 풍경 힐링 영상", "🏋️‍♂️ 헬스장 오운완 인증 쇼츠"
  ]
};

export default function App() {
  const [selections, setSelections] = useState({
    taste: '매콤',
    leisure: '영상시청',
    disposition: '계획형',
    group: '펭귄'
  });

  const [indices, setIndices] = useState({ video: 0, ad: 0, shorts: 0 });
  const [isCaptureMode, setIsCaptureMode] = useState(false);

  const changeFeed = (type: keyof typeof FEED_DATA) => {
    setIndices(prev => ({
      ...prev,
      [type]: Math.floor(Math.random() * FEED_DATA[type].length)
    }));
  };

  const randomizeAll = () => {
    setIndices({
      video: Math.floor(Math.random() * FEED_DATA.video.length),
      ad: Math.floor(Math.random() * FEED_DATA.ad.length),
      shorts: Math.floor(Math.random() * FEED_DATA.shorts.length)
    });
  };

  const handleSelection = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setSelections(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isCaptureMode ? 'bg-white' : 'bg-[#F8FAFC]'}`}>
      <div className="max-w-6xl mx-auto px-6 py-12">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              나의 가상 피드 작성 <span className="text-3xl">🖍️</span>
            </h1>
            <p className="text-slate-500 mt-2 font-medium">데이터 기반의 개인화 피드를 시뮬레이션 해보세요.</p>
          </div>
          
          {!isCaptureMode && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-3"
            >
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="font-bold text-slate-700">남은 시간: 5분</span>
            </motion.div>
          )}
        </header>

        {/* Selection Area */}
        <section className={`mb-12 transition-all duration-300 ${isCaptureMode ? 'opacity-80' : ''}`}>
          <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-center gap-6 text-lg font-bold text-slate-800">
              <span className="text-blue-600 uppercase tracking-wider text-sm font-black">나의 1차시 선택</span>
              
              <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                <span className="text-slate-400 text-sm">입맛</span>
                <select 
                  name="taste" 
                  value={selections.taste} 
                  onChange={handleSelection} 
                  className="bg-transparent border-none outline-none text-blue-700 cursor-pointer disabled:cursor-default"
                  disabled={isCaptureMode}
                >
                  <option value="매콤">매콤</option>
                  <option value="담백">담백</option>
                </select>
              </div>

              <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                <span className="text-slate-400 text-sm">여가</span>
                <select 
                  name="leisure" 
                  value={selections.leisure} 
                  onChange={handleSelection} 
                  className="bg-transparent border-none outline-none text-blue-700 cursor-pointer disabled:cursor-default"
                  disabled={isCaptureMode}
                >
                  <option value="영상시청">영상시청</option>
                  <option value="직접활동">직접활동</option>
                </select>
              </div>

              <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                <span className="text-slate-400 text-sm">성향</span>
                <select 
                  name="disposition" 
                  value={selections.disposition} 
                  onChange={handleSelection} 
                  className="bg-transparent border-none outline-none text-blue-700 cursor-pointer disabled:cursor-default"
                  disabled={isCaptureMode}
                >
                  <option value="계획형">계획형</option>
                  <option value="즉흥형">즉흥형</option>
                </select>
              </div>

              <div className="flex items-center gap-3 ml-2">
                <span className="text-slate-300">→</span>
                <div className="relative">
                  <select 
                    name="group" 
                    value={selections.group} 
                    onChange={handleSelection} 
                    className="appearance-none bg-blue-600 text-white pl-6 pr-10 py-2.5 rounded-full font-black hover:bg-blue-700 transition-colors cursor-pointer disabled:cursor-default"
                    disabled={isCaptureMode}
                  >
                    {['펭귄', '병아리', '토끼', '돼지', '코끼리', '원숭이', '고양이', '개구리'].map(g => (
                      <option key={g} value={g}>{g} 그룹</option>
                    ))}
                  </select>
                  {!isCaptureMode && <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <FeedCard 
            title="추천 영상" 
            icon={<Tv className="w-12 h-12 text-orange-500" />} 
            content={FEED_DATA.video[indices.video]} 
            hint="입맛과 관련된 먹방이나 레시피"
            onClick={() => changeFeed('video')}
            isCaptureMode={isCaptureMode}
            color="orange"
          />
          <FeedCard 
            title="추천 광고" 
            icon={<Megaphone className="w-12 h-12 text-emerald-500" />} 
            content={FEED_DATA.ad[indices.ad]} 
            hint="성향과 관련된 상품이나 서비스"
            onClick={() => changeFeed('ad')}
            isCaptureMode={isCaptureMode}
            color="emerald"
          />
          <FeedCard 
            title="추천 쇼츠" 
            icon={<Smartphone className="w-12 h-12 text-violet-500" />} 
            content={FEED_DATA.shorts[indices.shorts]} 
            hint="여가 활동과 관련된 짧은 영상"
            onClick={() => changeFeed('shorts')}
            isCaptureMode={isCaptureMode}
            color="violet"
          />
        </div>

        {/* Insight Box */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-slate-900 text-white p-6 rounded-[2rem] flex items-start gap-4 shadow-xl"
        >
          <div className="bg-blue-500/20 p-3 rounded-2xl">
            <Lightbulb className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <p className="font-bold text-lg">알고리즘의 비밀</p>
            <p className="text-slate-400 mt-1">내가 선택하지 않은 영상이나 광고는 뜰 확률이 얼마나 될까요? 플랫폼은 당신의 명시적 선택뿐만 아니라 체류 시간, 클릭 패턴 등 수많은 데이터를 통해 다음 피드를 결정합니다.</p>
          </div>
        </motion.div>

        {/* Controls */}
        <div className="mt-16 flex flex-col items-center gap-6">
          {!isCaptureMode ? (
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={randomizeAll}
                className="group px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center gap-3 shadow-sm active:scale-95"
              >
                <Dice5 className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                전체 랜덤 믹스
              </button>
              <button 
                onClick={() => setIsCaptureMode(true)}
                className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 hover:scale-105 flex items-center gap-3 active:scale-95"
              >
                <Camera className="w-5 h-5" />
                완성! 캡처 모드로 보기
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setIsCaptureMode(false)}
              className="px-8 py-3 bg-slate-100 text-slate-500 rounded-xl font-bold hover:bg-slate-200 transition-all flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              편집 모드로 돌아가기
            </button>
          )}
        </div>

      </div>
    </div>
  );
}

interface FeedCardProps {
  title: string;
  icon: React.ReactNode;
  content: string;
  hint: string;
  onClick: () => void;
  isCaptureMode: boolean;
  color: 'orange' | 'emerald' | 'violet';
}

function FeedCard({ title, icon, content, hint, onClick, isCaptureMode, color }: FeedCardProps) {
  const colorMap = {
    orange: 'text-orange-600 border-orange-100 bg-orange-50/30',
    emerald: 'text-emerald-600 border-emerald-100 bg-emerald-50/30',
    violet: 'text-violet-600 border-violet-100 bg-violet-50/30'
  };

  return (
    <motion.div 
      whileHover={!isCaptureMode ? { y: -8 } : {}}
      onClick={!isCaptureMode ? onClick : undefined}
      className={`relative bg-white border-2 rounded-[3rem] p-10 aspect-[4/5] flex flex-col items-center justify-center text-center transition-all duration-300
        ${isCaptureMode ? 'border-slate-100 shadow-none' : 'border-dashed border-slate-200 cursor-pointer hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-100'}`}
    >
      <div className={`absolute top-10 px-4 py-1 rounded-full text-sm font-black uppercase tracking-widest ${colorMap[color]}`}>
        {title}
      </div>
      
      <AnimatePresence mode="wait">
        <motion.div 
          key={content}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          className="flex flex-col items-center gap-8"
        >
          <div className="p-6 bg-slate-50 rounded-[2rem]">
            {icon}
          </div>
          <p className="text-2xl font-black text-slate-800 leading-tight px-2">
            {content}
          </p>
        </motion.div>
      </AnimatePresence>

      <p className="absolute bottom-10 text-slate-400 text-xs font-medium italic">
        (예: {hint})
      </p>

      {!isCaptureMode && (
        <div className="absolute bottom-4 text-[10px] font-bold text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
          CLICK TO SHUFFLE
        </div>
      )}
    </motion.div>
  );
}

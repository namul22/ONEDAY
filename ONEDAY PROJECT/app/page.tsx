
'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const [visibleSections, setVisibleSections] = useState<boolean[]>([false, false, false, false, false, false]);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sectionRefs.current.forEach((ref, index) => {
      if (ref) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setVisibleSections(prev => {
                  const newState = [...prev];
                  newState[index] = true;
                  return newState;
                });
              }
            });
          },
          { threshold: 0.3 }
        );
        observer.observe(ref);
        observers.push(observer);
      }
    });

    return () => observers.forEach(observer => observer.disconnect());
  }, []);

  const teamMembers = [
    {
      name: "김명준",
      role: "전교회장 후보",
      description: '"서울삼육고를 최고의 학교로 만들겠습니다."',
      image: "https://i.postimg.cc/CLdJTVQ1/image.png"
    },
    {
      name: "정예서",
      role: "전교부회장 후보",
      description: '"여러분들을 위한 학교를 만들겠습니다."',
      image: "https://i.postimg.cc/XJPvhFPQ/image.png"
    },
    {
      name: "최국준",
      role: "전교부회장 후보",
      description: '"학생들을 위해 꾸준히 노력하겠습니다."',
      image: "https://i.postimg.cc/3NDwHN57/image.png"
    }
  ];

  const onedayLetters = [
    {
      letter: "O",
      title: "Oppertunity",
      description: "학생맞춤통합지원 사이트 삼육GO! 개설"
    },
    {
      letter: "N",
      title: "New",
      description: "교육급식위원회 신설, 점심시간 음악방송 실시"
    },
    {
      letter: "E",
      title: "Environment",
      description: "각 학급 내 옷걸이 행거, 멀티탭 비치"
    },
    {
      letter: "D",
      title: "Develop",
      description: "성적분석 프로그램 도입"
    },
    {
      letter: "A",
      title: "Activate",
      description: "대의원회 활성화, SNS 활성화"
    },
    {
      letter: "Y",
      title: "You",
      description: "여러분들이 만들어가는 학교, 여러분을 위한 학생회장이 되겠습니다"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-inter">
      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center px-6 relative">
        <div className="relative z-10">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-center leading-[0.8] font-[\'Helvetica_Neue\'] uppercase">
            ONEDAY
            <br />
            <span className="font-black tracking-tighter">PROJECT</span>
          </h1>
          <div className="mt-8 text-center">
            <p className="text-xl sm:text-2xl text-gray-300 max-w-2xl mx-auto font-light tracking-wide">
              하루하루 새로운 가능성을 만들다
            </p>
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-center mb-20 tracking-tight uppercase text-white">Members</h2>
          <div className="space-y-32">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                ref={(el) => { sectionRefs.current[index] = el; }}
                className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                } transition-all duration-1000 transform ${
                  visibleSections[index]
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-20'
                }`}
              >
                <div className="flex-1 w-full max-w-md lg:max-w-none">
                  <div className="relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-80 lg:h-96 object-cover object-top rounded-none shadow-2xl border-4 border-white"
                    />
                  </div>
                </div>
                <div className="flex-1 text-center lg:text-left border-4 border-white p-12 shadow-2xl bg-black">
                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 tracking-tight uppercase text-white">{member.name}</h3>
                  <p className="text-xl sm:text-2xl mb-6 font-light tracking-widest uppercase text-gray-300">{member.role}</p>
                  <p className="text-base sm:text-lg leading-relaxed text-gray-200 max-w-lg mx-auto lg:mx-0 font-light">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ONEDAY Letters Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-center mb-20 tracking-tight uppercase text-white">What is ONEDAY PROJECT</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {onedayLetters.map((item, index) => (
              <div
                key={index}
                ref={(el) => { sectionRefs.current[index + 3] = el; }}
                className={`p-8 md:p-10 rounded-none border-4 border-white bg-black transition-all duration-1000 transform hover:scale-105 hover:shadow-2xl hover:bg-gray-900 ${
                  visibleSections[index + 3]
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-20'
                }`}
              >
                <div className="text-center">
                  <h3 className="text-7xl sm:text-8xl md:text-9xl font-black mb-6 tracking-tighter text-white">
                    {item.letter}
                  </h3>
                  <h4 className="text-2xl sm:text-3xl font-light mb-4 tracking-[0.3em] uppercase text-white">
                    {item.title}
                  </h4>
                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slogan Section */}
      <section className="py-32">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="border-4 border-white p-16 md:p-20 shadow-2xl bg-black">
            <p className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tighter text-white">
              "하루하루, 새로운 가능성을<br/>현실로 만들어가는 여정"
            </p>
            <div className="mt-12 w-32 h-2 bg-white mx-auto"></div>
            <p className="text-xl sm:text-2xl mt-12 max-w-3xl mx-auto font-light tracking-wide text-gray-300">
              단 하루의 작은 변화가<br/>더 나은 내일을 만드는 시작점이 될 수 있다고 믿습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t-4 border-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl sm:text-4xl font-black mb-4 tracking-tight uppercase text-white">ONEDAY PROJECT</h3>
          <p className="text-gray-300 text-lg sm:text-xl font-light tracking-wide">
            하루하루 새로운 가능성을 만들어가는 프로젝트
          </p>
        </div>
      </footer>
    </div>
  );
}

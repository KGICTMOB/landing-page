'use client';

import { motion } from 'framer-motion';
import { Shield, ArrowRight, Star } from 'lucide-react';

interface HeroSectionProps {
  onCTAClick: () => void;
}

const HeroSection = ({ onCTAClick }: HeroSectionProps) => {
  // 고정된 위치와 애니메이션 값을 미리 정의
  const backgroundElements = [
    { left: '10%', top: '20%', delay: 0, duration: 3 },
    { left: '20%', top: '80%', delay: 0.5, duration: 4 },
    { left: '30%', top: '40%', delay: 1, duration: 3.5 },
    { left: '40%', top: '90%', delay: 1.5, duration: 3 },
    { left: '50%', top: '10%', delay: 2, duration: 4.5 },
    { left: '60%', top: '70%', delay: 0.2, duration: 3.2 },
    { left: '70%', top: '30%', delay: 0.7, duration: 3.8 },
    { left: '80%', top: '60%', delay: 1.2, duration: 3.3 },
    { left: '90%', top: '15%', delay: 1.8, duration: 4.2 },
    { left: '15%', top: '50%', delay: 0.3, duration: 3.7 },
    { left: '25%', top: '85%', delay: 0.8, duration: 3.1 },
    { left: '35%', top: '25%', delay: 1.3, duration: 4.1 },
    { left: '45%', top: '75%', delay: 1.7, duration: 3.4 },
    { left: '55%', top: '35%', delay: 0.1, duration: 3.9 },
    { left: '65%', top: '95%', delay: 0.6, duration: 3.6 },
    { left: '75%', top: '45%', delay: 1.1, duration: 4.3 },
    { left: '85%', top: '5%', delay: 1.6, duration: 3.2 },
    { left: '95%', top: '55%', delay: 0.4, duration: 3.8 },
    { left: '5%', top: '65%', delay: 0.9, duration: 4.0 },
    { left: '18%', top: '12%', delay: 1.4, duration: 3.5 }
  ];

  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* 배경 효과 */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20" />
      <div className="absolute inset-0">
        {backgroundElements.map((element, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-60"
            style={{
              left: element.left,
              top: element.top,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: element.duration,
              repeat: Infinity,
              delay: element.delay,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        {/* 메인 메시지 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            기업 맞춤형{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              보안 컨설팅
            </span>
            과 솔루션
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            온라인에서 즉시 상담하세요. ISMS, ISO27001, PCI-DSS 인증부터 EDR, DLP 솔루션까지
            <br className="hidden sm:block" />
            <span className="text-blue-400 font-semibold">국내 30여 개 기업의 보안 컨설팅</span> 경험을 바탕으로
            <br className="hidden sm:block" />
            귀사의 보안 체계를 강화해드립니다.
          </p>
        </motion.div>

        {/* CTA 버튼들 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <button
            onClick={onCTAClick}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center space-x-2"
          >
            <span>지금 문의하기</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={onCTAClick}
            className="border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
          >
            <span>견적 요청하기</span>
            <Shield className="w-5 h-5" />
          </button>
        </motion.div>

        {/* 신뢰도 요소 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap justify-center items-center gap-8 text-gray-400"
        >
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span>신용카드 필요 없음</span>
          </div>
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span>14일 무료 체험</span>
          </div>
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span>전문가 1:1 상담</span>
          </div>
        </motion.div>

        {/* 스크롤 안내 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-gray-400 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

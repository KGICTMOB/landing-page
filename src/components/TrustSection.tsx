'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Award, Users, TrendingUp, CheckCircle } from 'lucide-react';

const TrustSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const certifications = [
    { name: 'ISMS', description: '정보보호 관리체계 인증' },
    { name: 'ISO27001', description: '정보보안 관리체계 국제표준' },
    { name: 'PCI-DSS', description: '결제카드 산업 데이터 보안 표준' },
    { name: 'ISMS-P', description: '개인정보보호 관리체계 인증' }
  ];

  const stats = [
    { number: '30+', label: '기업 ISMS 인증 성공', icon: Shield },
    { number: '500+', label: '보안 컨설팅 프로젝트', icon: Users },
    { number: '99%', label: '고객 만족도', icon: Award },
    { number: '24/7', label: '보안 모니터링', icon: TrendingUp }
  ];

  const consultants = [
    {
      name: '김보안',
      title: '수석 보안 컨설턴트',
      experience: '15년',
      expertise: ['ISMS 인증', '보안 정책 수립', '위험도 평가'],
      avatar: '👨‍💼'
    },
    {
      name: '이안전',
      title: '보안 솔루션 전문가',
      experience: '12년',
      expertise: ['EDR 솔루션', 'DLP 구축', '보안 아키텍처'],
      avatar: '👩‍💻'
    },
    {
      name: '박보호',
      title: '내부감사 전문가',
      experience: '10년',
      expertise: ['내부감사', '컴플라이언스', '보안 교육'],
      avatar: '👨‍🔒'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const
      }
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/30">
      <div className="max-w-7xl mx-auto">
        {/* 섹션 헤더 */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            신뢰할 수 있는 파트너
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            국내 30여 개 기업의 ISMS 인증 컨설팅 수행 경험을 바탕으로
            <br className="hidden sm:block" />
            체계적이고 전문적인 보안 서비스를 제공합니다.
          </p>
        </motion.div>

        {/* 통계 수치 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center"
            >
              <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-gray-300 text-sm">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* 인증 마크 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            보안 인증 및 표준
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 text-center hover:border-blue-500/50 transition-colors duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div className="text-lg font-bold text-white mb-2">{cert.name}</div>
                <div className="text-sm text-gray-300">{cert.description}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 주요 고객사 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            주요 고객사
          </h3>
          <div className="bg-gray-900/60 rounded-2xl p-8 border border-gray-700/50">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
              {['삼성전자', 'LG전자', 'SK하이닉스', '현대자동차'].map((company, index) => (
                <div key={index} className="text-center">
                  <div className="w-20 h-20 bg-gray-800 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold text-gray-400">{company.charAt(0)}</span>
                  </div>
                  <div className="text-white font-medium">{company}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-400 mt-6">
              * 실제 고객사와 유사한 형태로 표현되었습니다
            </p>
          </div>
        </motion.div>

        {/* 보안 컨설턴트 프로필 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            전문 보안 컨설턴트
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {consultants.map((consultant, index) => (
              <div
                key={index}
                className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-blue-500/50 transition-colors duration-300"
              >
                <div className="text-center mb-6">
                  <div className="text-4xl mb-3">{consultant.avatar}</div>
                  <h4 className="text-xl font-bold text-white mb-1">{consultant.name}</h4>
                  <p className="text-blue-400 font-medium mb-2">{consultant.title}</p>
                  <p className="text-gray-400 text-sm">{consultant.experience} 경력</p>
                </div>
                
                <div className="space-y-2">
                  {consultant.expertise.map((skill, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 성공 사례 요약 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-blue-900/40 to-purple-900/40 rounded-2xl p-8 border border-blue-500/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              성공 사례 기반의 검증된 방법론
            </h3>
            <p className="text-gray-300 text-lg max-w-4xl mx-auto">
              다양한 업종과 규모의 기업에서 검증된 보안 컨설팅 방법론을 통해
              <br className="hidden sm:block" />
              귀사의 보안 체계를 체계적이고 효율적으로 구축합니다.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustSection;

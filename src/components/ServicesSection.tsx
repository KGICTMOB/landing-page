'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Cpu, Users, CheckCircle, ArrowRight } from 'lucide-react';

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      id: 'consulting',
      title: '보안 인증 컨설팅',
      subtitle: 'ISMS, ISMS-P, PCI-DSS, ISO/IEC 27001',
      description: '국내 30여 개 기업의 ISMS 인증 컨설팅 수행 경험을 바탕으로 체계적이고 효율적인 인증 프로세스를 제공합니다.',
      icon: Shield,
      features: ['ISMS 인증 컨설팅', 'ISMS-P 인증 컨설팅', 'PCI-DSS 인증 컨설팅', 'ISO/IEC 27001 인증 컨설팅'],
      buttonText: '컨설팅 문의',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'solutions',
      title: '보안 솔루션 공급',
      subtitle: '방화벽, EDR, DLP, 보안관제 솔루션 등',
      description: '최신 보안 기술을 적용한 솔루션으로 기업의 보안 인프라를 구축하고 운영을 지원합니다.',
      icon: Cpu,
      features: ['방화벽 솔루션', 'EDR 솔루션', 'DLP 솔루션', '보안관제 솔루션'],
      buttonText: '솔루션 견적 요청',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'advisory',
      title: '정보보호 상담',
      subtitle: '보안 운영/정책/내부감사 상담',
      description: '보안 운영 체계 구축부터 내부감사까지 기업의 정보보호 전략을 체계적으로 수립합니다.',
      icon: Users,
      features: ['보안 운영 상담', '보안 정책 수립', '내부감사 상담', '보안 교육'],
      buttonText: '상담 예약하기',
      color: 'from-green-500 to-green-600'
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
    hidden: { opacity: 0, y: 50 },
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
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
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
            핵심 서비스
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            기업의 보안 요구사항에 맞춘 맞춤형 서비스를 제공합니다
          </p>
        </motion.div>

        {/* 서비스 카드들 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="bg-gray-900/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105 group"
            >
              {/* 아이콘 */}
              <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* 제목과 부제목 */}
              <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
              <p className="text-blue-400 font-medium mb-4">{service.subtitle}</p>

              {/* 설명 */}
              <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>

              {/* 특징 목록 */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA 버튼 */}
              <button className={`w-full bg-gradient-to-r ${service.color} hover:from-blue-600 hover:to-purple-600 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 group-hover:shadow-lg`}>
                <span>{service.buttonText}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* 추가 정보 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gray-900/60 rounded-2xl p-8 border border-gray-700/50">
            <h3 className="text-2xl font-bold text-white mb-4">
              모든 서비스는 맞춤형으로 제공됩니다
            </h3>
            <p className="text-gray-300 text-lg">
              기업의 규모와 업종, 보안 수준에 맞춰 최적화된 솔루션을 제안합니다.
              <br className="hidden sm:block" />
              무료 상담을 통해 귀사의 보안 요구사항을 파악해보세요.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;

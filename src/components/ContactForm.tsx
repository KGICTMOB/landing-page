'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Phone, MessageSquare, Send, CheckCircle } from 'lucide-react';

const ContactForm = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [formData, setFormData] = useState({
    serviceType: '',
    companyName: '',
    contactName: '',
    phone: '',
    email: '',
    requirements: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const serviceTypes = [
    { value: 'consulting', label: '보안 인증 컨설팅' },
    { value: 'solutions', label: '보안 솔루션 공급' },
    { value: 'audit', label: '내부감사' },
    { value: 'consultation', label: '정보보호 상담' }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 여기에 실제 폼 제출 로직을 추가할 수 있습니다
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // 3초 후 폼 초기화
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        serviceType: '',
        companyName: '',
        contactName: '',
        phone: '',
        email: '',
        requirements: ''
      });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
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
            문의하기
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            보안 컨설팅과 솔루션에 대한 문의사항이 있으시면 언제든 연락주세요.
            <br className="hidden sm:block" />
            전문가가 빠른 시일 내에 답변드리겠습니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* 문의 폼 */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
              <MessageSquare className="w-6 h-6 text-blue-400" />
              <span>견적 요청 폼</span>
            </h3>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-white mb-2">문의가 접수되었습니다!</h4>
                <p className="text-gray-300">빠른 시일 내에 전문가가 연락드리겠습니다.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 서비스 선택 */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    서비스 유형 *
                  </label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">서비스를 선택해주세요</option>
                    {serviceTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 기업명 */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    기업명 *
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="기업명을 입력해주세요"
                  />
                </div>

                {/* 담당자명 */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    담당자명 *
                  </label>
                  <input
                    type="text"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="담당자명을 입력해주세요"
                  />
                </div>

                {/* 연락처 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      전화번호 *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="010-0000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      이메일 *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="email@company.com"
                    />
                  </div>
                </div>

                {/* 요구사항 */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    요구사항
                  </label>
                  <textarea
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="구체적인 요구사항이나 문의사항을 입력해주세요"
                  />
                </div>

                {/* 제출 버튼 */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>문의하기</span>
                </button>
              </form>
            )}
          </motion.div>

          {/* 연락처 정보 및 실시간 상담 */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* 연락처 정보 */}
            <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
                <Phone className="w-6 h-6 text-blue-400" />
                <span>연락처 정보</span>
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="text-white font-medium">전화 상담</p>
                    <p className="text-gray-300">1588-0000</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="text-white font-medium">이메일 문의</p>
                    <p className="text-gray-300">contact@securepro.co.kr</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 실시간 상담 */}
            <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
                <MessageSquare className="w-6 h-6 text-green-400" />
                <span>실시간 상담</span>
              </h3>
              
              <p className="text-gray-300 mb-6">
                간단한 문의사항이 있으시면 실시간 채팅으로 빠르게 답변받으실 수 있습니다.
              </p>
              
              <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                실시간 상담 시작하기
              </button>
            </div>

            {/* FAQ 링크 */}
            <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
              <h3 className="text-2xl font-bold text-white mb-6">자주 묻는 질문</h3>
              
              <p className="text-gray-300 mb-6">
                보안 컨설팅과 관련된 자주 묻는 질문들을 확인해보세요.
              </p>
              
              <button className="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300">
                FAQ 보기
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;

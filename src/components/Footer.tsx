'use client';

import { Shield, Phone, Mail, MapPin, ExternalLink } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    platform: [
      { name: '서비스 소개', href: '#services' },
      { name: '솔루션 공급', href: '#solutions' },
      { name: '컨설팅 문의', href: '#consulting' },
      { name: '내부감사', href: '#audit' },
      { name: '상담하기', href: '#contact' }
    ],
    legals: [
      { name: '이용약관', href: '/terms' },
      { name: '개인정보 처리방침', href: '/privacy' },
      { name: '쿠키 정책', href: '/cookies' }
    ],
    company: [
      { name: '회사 소개', href: '/about' },
      { name: '채용 정보', href: '/careers' },
      { name: '뉴스룸', href: '/news' },
      { name: '파트너십', href: '/partnership' }
    ]
  };

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* 회사 정보 */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">SecurePro</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              차세대 보안 컨설팅과 솔루션을 경험하세요.
              <br />
              기업의 디지털 자산을 안전하게 보호합니다.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300">1588-0000</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300">contact@securepro.co.kr</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  서울특별시 강남구 테헤란로 123<br />
                  보안빌딩 8층
                </span>
              </div>
            </div>
          </div>

          {/* 플랫폼 */}
          <div>
            <h3 className="text-white font-semibold mb-6">플랫폼</h3>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-1"
                  >
                    <span>{link.name}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 회사 */}
          <div>
            <h3 className="text-white font-semibold mb-6">회사</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-1"
                  >
                    <span>{link.name}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 법적 정보 */}
          <div>
            <h3 className="text-white font-semibold mb-6">법적 정보</h3>
            <ul className="space-y-3">
              {footerLinks.legals.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-1"
                  >
                    <span>{link.name}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 하단 구분선 */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* 저작권 및 사업자 정보 */}
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} SecurePro. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                사업자등록번호: 123-45-67890 | 대표: 김보안
              </p>
            </div>

            {/* 소셜 미디어 및 추가 링크 */}
            <div className="flex items-center space-x-6">
              <a
                href="/sitemap"
                className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
              >
                사이트맵
              </a>
              <a
                href="/accessibility"
                className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
              >
                접근성
              </a>
              <a
                href="/help"
                className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
              >
                도움말
              </a>
            </div>
          </div>
        </div>

        {/* 보안 인증 마크 */}
        <div className="mt-8 pt-6 border-t border-gray-800">
          <div className="flex flex-wrap justify-center items-center gap-6">
            <div className="flex items-center space-x-2 text-gray-400">
              <Shield className="w-4 h-4" />
              <span className="text-sm">ISMS 인증</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <Shield className="w-4 h-4" />
              <span className="text-sm">ISO27001 인증</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <Shield className="w-4 h-4" />
              <span className="text-sm">PCI-DSS 준수</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

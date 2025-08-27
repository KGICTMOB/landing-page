'use client';

import { motion } from 'framer-motion';
import { Phone, MessageSquare, X } from 'lucide-react';
import { useState } from 'react';

interface FloatingCTAProps {
  onCTAClick: () => void;
}

const FloatingCTA = ({ onCTAClick }: FloatingCTAProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      {/* 고정 CTA 버튼 */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <div className="flex flex-col items-end space-y-3">
          {/* 확장 가능한 CTA 패널 */}
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="bg-gray-900/95 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 shadow-2xl min-w-[280px]"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-white">빠른 문의</h3>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={onCTAClick}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>문의하기</span>
                </button>
                
                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>전화 상담</span>
                </button>
                
                <div className="text-center pt-2">
                  <p className="text-xs text-gray-400">
                    신용카드 필요 없음
                  </p>
                  <p className="text-xs text-gray-400">
                    14일 무료 체험
                  </p>
                </div>
              </div>
            </motion.div>
          )}
          
          {/* 메인 CTA 버튼 */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300"
          >
            {isExpanded ? (
              <X className="w-6 h-6" />
            ) : (
              <MessageSquare className="w-6 h-6" />
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* 모바일 하단 고정 CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-gray-900/95 backdrop-blur-sm border-t border-gray-700/50">
        <div className="flex space-x-2 p-4">
          <button
            onClick={onCTAClick}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>문의하기</span>
          </button>
          
          <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2">
            <Phone className="w-4 h-4" />
            <span>전화 상담</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default FloatingCTA;

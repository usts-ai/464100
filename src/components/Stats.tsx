import React from 'react';
import { motion } from 'framer-motion';
import { projectStats } from '../data/mockData';

const Stats: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-[#1a2a6c] to-[#00264a]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {projectStats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                transition={{ 
                  type: "spring", 
                  stiffness: 100, 
                  damping: 10,
                  delay: index * 0.1 
                }}
                className="mb-4"
              >
                <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center mx-auto">
                  <span className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-[#40E0D0] bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                </div>
              </motion.div>
              <h3 className="text-white text-lg md:text-xl font-medium">{stat.label}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;

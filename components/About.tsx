'use client'

import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Calendar, Globe, Languages } from 'lucide-react'

const About = () => {
  const education = {
    degree: 'Computer Engineering',
    university: 'İhsan Dogramaci Bilkent University',
    location: 'Ankara, Turkey',
    date: 'January 2021',
    description: 'Graduated with a strong foundation in computer science, software engineering, and modern development practices.'
  }

  const personalInfo = [
    { icon: MapPin, label: 'Location', value: 'Istanbul, Turkey' },
    { icon: Calendar, label: 'Birth Date', value: 'July 27th, 1992' },
    { icon: Languages, label: 'Languages', value: 'English (Professional), Japanese (Beginner)' },
    { icon: Globe, label: 'Nationality', value: 'Turkish' }
  ]

  return (
    <section id="about" className="section-padding bg-white dark:bg-dark-300">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A passionate software engineer with expertise in modern web technologies and a proven track record 
            of delivering innovative solutions across various industries.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                <GraduationCap className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Education
              </h3>
            </div>

            <div className="bg-gray-50 dark:bg-dark-200 rounded-xl p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {education.degree}
                  </h4>
                  <p className="text-primary-600 dark:text-primary-400 font-medium">
                    {education.university}
                  </p>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-dark-300 px-3 py-1 rounded-full">
                  {education.date}
                </span>
              </div>
              
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <MapPin size={16} className="mr-2" />
                {education.location}
              </div>
              
              <p className="text-gray-600 dark:text-gray-400">
                {education.description}
              </p>
            </div>
          </motion.div>

          {/* Personal Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Personal Information
            </h3>

            <div className="space-y-4">
              {personalInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-dark-200 rounded-lg"
                >
                  <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                    <info.icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                      {info.label}
                    </p>
                    <p className="text-gray-900 dark:text-white font-medium">
                      {info.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Key Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="mt-8"
            >
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Key Highlights
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-600 dark:text-gray-400">
                    Full professional fluency in English with experience in international projects
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-600 dark:text-gray-400">
                    Experience in gaming industry with Unity3D and C# development
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-600 dark:text-gray-400">
                    AWS Certified Cloud Practitioner with hands-on cloud computing experience
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-600 dark:text-gray-400">
                    Strong background in agile methodologies and team collaboration
                  </span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About 
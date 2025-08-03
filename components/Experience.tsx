'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, ExternalLink } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: 'Software Engineer',
      company: 'KVK Teknoloji Ürünleri',
      period: 'March 2024 – present',
      location: 'Istanbul, Turkey',
      achievements: [
        'Spearheaded architecture and workflow design for key projects using React.js, Node.js, and .NET MVC with C#',
        'Selected technology stacks and led a development team, mentoring members and fostering a collaborative environment',
        'Managed Linux-based deployments by configuring NGINX as a reverse proxy and optimizing performance with PM2',
        'Troubleshot issues and streamlined applications to reduce bugs and enhance performance by measurable margins',
        'Oversaw projects from design to production, ensuring on-time delivery and operational efficiency'
      ]
    },
    {
      title: 'Software Engineer',
      company: 'GE Vernova',
      period: 'September 2023 – February 2024',
      location: 'Istanbul, Turkey',
      achievements: [
        'Developed robust frontend applications using modern web technologies and utilized Azure DevOps for efficient version control',
        'Contributed to the design and implementation of user-centric software solutions that enhanced user interaction',
        'Implemented deployment strategies that resulted in smoother collaboration and faster delivery cycles'
      ]
    },
    {
      title: 'Front-end Developer',
      company: 'Azerion',
      period: 'June 2022 – January 2023',
      location: 'Istanbul, Turkey',
      achievements: [
        'Built custom UI components using JavaScript, TypeScript, React, and SCSS',
        'Partnered with design teams to meet visual and user experience targets, driving higher user engagement',
        'Ensured precise translation of design specifications into fully functional interfaces'
      ]
    },
    {
      title: 'Front-end Developer',
      company: 'Accenture',
      period: 'April 2021 – May 2022',
      location: 'Istanbul, Turkey',
      achievements: [
        'Engineered a proof-of-concept for Cargill Corp using AWS IoT SiteWise and micro front-end architecture',
        'Designed and implemented dynamic UI components for EDF Energy\'s next-generation payment system',
        'Developed a data analytics tool for COVID test kit metrics for Roche Pharmaceuticals'
      ]
    }
  ]

  const internships = [
    {
      title: 'Game Developer Intern',
      company: 'GFDS-inc',
      period: 'August 2019 – September 2019',
      location: 'Ankara, Turkey',
      description: 'Designed and developed a Hyper Casual mobile game with C# in Unity3D with Photon Engine at the back-end server-side.'
    },
    {
      title: 'Software Engineer Intern',
      company: 'TaleWorlds',
      period: 'August 2018 – September 2018',
      location: 'Ankara, Turkey',
      description: 'Designed and developed an RPG game for desktop, and worked in the game engine department with JavaScript & C#. Designed and tested new features.'
    }
  ]

  return (
    <section id="experience" className="section-padding bg-gray-50 dark:bg-dark-200">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Work Experience
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            My professional journey spans across various industries, from gaming to energy, 
            demonstrating adaptability and technical expertise in diverse environments.
          </p>
        </motion.div>

        {/* Professional Experience */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline Line */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary-200 dark:bg-primary-800"></div>
              
              <div className="relative pl-8">
                {/* Timeline Dot */}
                <div className="absolute left-0 top-0 w-4 h-4 bg-primary-500 rounded-full border-4 border-white dark:border-dark-200"></div>
                
                <div className="bg-white dark:bg-dark-300 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                        {exp.title}
                      </h3>
                      <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mt-2 lg:mt-0">
                      <div className="flex items-center">
                        <Calendar size={16} className="mr-1" />
                        {exp.period}
                      </div>
                      <div className="flex items-center">
                        <MapPin size={16} className="mr-1" />
                        {exp.location}
                      </div>
                    </div>
                  </div>
                  
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-600 dark:text-gray-400">
                          {achievement}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Internships Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Internships
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {internships.map((internship, index) => (
              <motion.div
                key={`${internship.company}-${internship.period}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-dark-300 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {internship.title}
                    </h4>
                    <p className="text-primary-600 dark:text-primary-400 font-medium">
                      {internship.company}
                    </p>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 text-right">
                    <div className="flex items-center mb-1">
                      <Calendar size={14} className="mr-1" />
                      {internship.period}
                    </div>
                    <div className="flex items-center">
                      <MapPin size={14} className="mr-1" />
                      {internship.location}
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400">
                  {internship.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience 
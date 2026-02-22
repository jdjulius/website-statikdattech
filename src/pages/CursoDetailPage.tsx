import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Users, Clock, BookOpen, Play, CheckCircle, Award } from 'lucide-react';
import { mockCourses } from '../data/mockData';
import type { Course } from '../types';

const CursoDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'instructor'>('overview');

  useEffect(() => {
    if (id) {
      const foundCourse = mockCourses.find(c => c.id === id);
      setCourse(foundCourse || null);
    }
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando curso...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container-custom py-16">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Curso no encontrado</h1>
            <p className="text-gray-600 mb-8">El curso que buscas no existe o ha sido eliminado.</p>
            <Link to="/cursos" className="btn btn-primary">
              Volver a Cursos
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const levelColors = {
    'Beginner': 'bg-primary-100 text-primary-800',
    'Intermediate': 'bg-secondary-100 text-secondary-800',
    'Advanced': 'bg-gray-100 text-gray-800'
  };

  const tabs = [
    { id: 'overview', label: 'Descripción' },
    { id: 'curriculum', label: 'Contenido' },
    { id: 'instructor', label: 'Instructor' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back button */}
      <div className="container-custom py-4">
        <Link 
          to="/cursos" 
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Cursos</span>
        </Link>
      </div>

      <div className="container-custom pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Header */}
            <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${levelColors[course.level]}`}>
                  {course.level}
                </span>
                {course.isEnrolled && (
                  <span className="bg-secondary-100 text-secondary-800 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                    <CheckCircle className="w-4 h-4" />
                    <span>Inscrito</span>
                  </span>
                )}
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {course.title}
              </h1>

              <p className="text-xl text-gray-600 mb-6">
                {course.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${
                            i < Math.floor(course.rating) 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{course.rating} rating</p>
                </div>

                <div className="text-center">
                  <Users className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">{course.studentsCount.toLocaleString()} estudiantes</p>
                </div>

                <div className="text-center">
                  <Clock className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">{course.duration}</p>
                </div>

                <div className="text-center">
                  <BookOpen className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">{course.lessonsCount} lecciones</p>
                </div>
              </div>

              {/* Progress bar for enrolled users */}
              {course.isEnrolled && course.completionRate && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Progreso del curso</span>
                    <span className="text-sm text-gray-500">{course.completionRate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${course.completionRate}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag) => (
                  <span key={tag} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Course Video/Image */}
            <div className="bg-white rounded-xl shadow-sm mb-8 overflow-hidden">
              <div className="relative h-64 lg:h-80">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                  <button className="bg-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <Play className="w-8 h-8 text-primary-600 ml-1" />
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-8">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                        activeTab === tab.id
                          ? 'border-primary-500 text-primary-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-8">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Lo que aprenderás</h3>
                      <ul className="space-y-2">
                        <li className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-primary-500" />
                          <span className="text-gray-700">Fundamentos sólidos de estadística aplicada</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-primary-500" />
                          <span className="text-gray-700">Análisis de datos con herramientas profesionales</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-primary-500" />
                          <span className="text-gray-700">Interpretación de resultados estadísticos</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-primary-500" />
                          <span className="text-gray-700">Creación de visualizaciones efectivas</span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Requisitos</h3>
                      <ul className="text-gray-700 space-y-2">
                        <li>• Conocimientos básicos de matemáticas</li>
                        <li>• Acceso a computadora con internet</li>
                        <li>• Ganas de aprender y practicar</li>
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === 'curriculum' && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Contenido del curso</h3>
                    {course.curriculum.map((lesson, index) => (
                      <div key={lesson.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <span className="bg-gray-100 text-gray-700 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium">
                              {index + 1}
                            </span>
                            <div>
                              <h4 className="font-medium text-gray-900">{lesson.title}</h4>
                              <p className="text-sm text-gray-500">{lesson.type} • {lesson.duration}</p>
                            </div>
                          </div>
                          {lesson.isCompleted && (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'instructor' && (
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={course.instructor.avatar} 
                        alt={course.instructor.name}
                        className="w-20 h-20 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{course.instructor.name}</h3>
                        <p className="text-gray-600">{course.instructor.credentials}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-700">
                        Experto reconocido en estadística con más de 15 años de experiencia en investigación y enseñanza. 
                        Ha trabajado en proyectos de análisis de datos para empresas Fortune 500 y ha publicado numerosos 
                        artículos en revistas académicas prestigiosas.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pricing Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  ${course.price}
                </div>
                <p className="text-gray-600">Una sola vez</p>
              </div>

              {course.isEnrolled ? (
                <div className="space-y-4">
                  <button className="btn btn-secondary w-full">
                    Continuar Aprendiendo
                  </button>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">
                      Progreso: {course.completionRate}%
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <button className="btn btn-primary w-full">
                    Inscribirse Ahora
                  </button>
                  <button className="btn btn-outline w-full">
                    Vista Previa Gratis
                  </button>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-3">Incluye:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Acceso de por vida</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Material descargable</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Certificado de finalización</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Soporte directo</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Certificate */}
            <div className="bg-primary-600 rounded-xl p-6 text-white shadow-lg">
              <div className="text-center">
                <Award className="w-12 h-12 mx-auto mb-4 text-blue-100" />
                <h3 className="text-lg font-semibold mb-2">Certificado Profesional</h3>
                <p className="text-blue-100 text-sm">
                  Obtén un certificado verificado al completar el curso
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CursoDetailPage;
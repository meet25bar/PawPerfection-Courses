import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, CheckCircle, Circle, Clock } from 'lucide-react';

const CourseViewer = () => {
  const courseData = {
    title: "Complete Dog Training Fundamentals",
    totalLessons: 8,
    estimatedTime: "2h 30m",
    lessons: [
      {
        id: 1,
        title: "Understanding Your Dog's Behavior",
        duration: "15 min",
        content: "Welcome to dog training fundamentals! In this first lesson, we'll explore the psychology behind canine behavior. Understanding why dogs act the way they do is crucial for effective training.",
        completed: false
      },
      {
        id: 2,
        title: "Basic Commands: Sit & Stay",
        duration: "20 min",
        content: "Now that you understand dog psychology, let's start with the foundation commands. 'Sit' and 'Stay' are essential building blocks for all future training.",
        completed: true
      },
      {
        id: 3,
        title: "Positive Reinforcement Techniques",
        duration: "18 min",
        content: "Positive reinforcement is the most effective and humane training method. Learn how to use treats, praise, and timing to encourage good behavior.",
        completed: false
      },
      {
        id: 4,
        title: "House Training Essentials",
        duration: "25 min",
        content: "House training can be challenging but with consistency and patience, every dog can learn. We'll cover schedules, crate training, and troubleshooting.",
        completed: false
      },
      {
        id: 5,
        title: "Leash Training & Walking Etiquette",
        duration: "22 min",
        content: "A well-behaved dog on a leash makes walks enjoyable for everyone. Learn techniques to prevent pulling, encourage heel walking, and handle distractions during walks.",
        completed: false
      },
      {
        id: 6,
        title: "Socialization Strategies",
        duration: "20 min",
        content: "Proper socialization is critical for a well-adjusted dog. Discover how to safely introduce your dog to new people, animals, and environments.",
        completed: false
      },
      {
        id: 7,
        title: "Problem Behavior Solutions",
        duration: "30 min",
        content: "Address common behavioral issues like excessive barking, jumping, chewing, and aggression. Learn to identify triggers and implement effective solutions.",
        completed: false
      },
      {
        id: 8,
        title: "Advanced Training & Tricks",
        duration: "25 min",
        content: "Take your training to the next level! Learn advanced commands, fun tricks, and how to keep training sessions engaging throughout your dog's life.",
        completed: false
      }
    ]
  };

  const [currentLesson, setCurrentLesson] = useState(4); 
  const [lessons, setLessons] = useState(courseData.lessons);

  const completedLessons = lessons.filter(lesson => lesson.completed).length;
  const progressPercentage = Math.round((completedLessons / lessons.length) * 100);

  const markCompleted = (lessonId) => {
    setLessons(prev => 
      prev.map(lesson => 
        lesson.id === lessonId 
          ? { ...lesson, completed: !lesson.completed }
          : lesson
      )
    );
  };

  const goToPrevious = () => {
    if (currentLesson > 0) setCurrentLesson(currentLesson - 1);
  };

  const goToNext = () => {
    if (currentLesson < lessons.length - 1) setCurrentLesson(currentLesson + 1);
  };

  const goToLesson = (index) => {
    setCurrentLesson(index);
  };

  return (
    <div className="h-screen flex bg-white">
      {/* Left Sidebar */}
      <div className="w-80 border-r border-gray-300 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-300">
          <h1 className="text-xl font-bold">PawPerfection</h1>
        </div>
        
        {/* Course Info */}
        <div className="p-4 border-b border-gray-300">
          <h2 className="font-semibold text-lg mb-2">{courseData.title}</h2>
          <div className="text-sm text-gray-600 mb-3">
            <div>{courseData.totalLessons} lessons • {courseData.estimatedTime}</div>
          </div>
          <div className="text-sm">
            <div className="mb-1">Progress</div>
            <div className="text-gray-600">{progressPercentage}%</div>
            <div className="text-gray-600">{completedLessons} of {lessons.length} completed</div>
          </div>
        </div>

        {/* Course Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            <h3 className="font-semibold mb-4">Course Content</h3>
            <div className="space-y-2">
              {lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  onClick={() => goToLesson(index)}
                  className={`p-3 border cursor-pointer transition-all ${
                    index === currentLesson 
                      ? 'border-black border-2' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        markCompleted(lesson.id);
                      }}
                      className="mt-0.5"
                    >
                      {lesson.completed ? (
                        <CheckCircle className="text-green-600" size={18} />
                      ) : (
                        <Circle className="text-gray-400" size={18} />
                      )}
                    </button>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm leading-tight">{lesson.title}</h4>
                      <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                        <Clock size={10} />
                        <span>{lesson.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="flex items-center justify-between p-6 border-b border-gray-300">
          <div className="flex items-center gap-4">
            <button 
              onClick={goToPrevious}
              disabled={currentLesson === 0}
              className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-bold">{lessons[currentLesson]?.title}</h1>
              <p className="text-gray-600">Lesson {currentLesson + 1} of {lessons.length} • {lessons[currentLesson]?.duration}</p>
            </div>
          </div>
          <button
            onClick={() => markCompleted(lessons[currentLesson].id)}
            className="px-4 py-2 border border-gray-400 text-sm hover:bg-gray-50"
          >
            Mark Complete
          </button>
        </div>

        {/* Video Area */}
        <div className="flex-1 p-6">
          <div className="max-w-4xl mx-auto">
            {/* Video Player */}
            <div className="bg-gray-900 aspect-video rounded-lg mb-6 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center bg-white bg-opacity-20 rounded-full">
                  <Play size={32} fill="white" />
                </div>
                <p className="text-lg font-medium mb-2">Video: {lessons[currentLesson]?.title}</p>
                <p className="text-sm opacity-80">Duration: {lessons[currentLesson]?.duration}</p>
              </div>
            </div>

            {/* Lesson Content */}
            <div className="bg-white p-6">
              <h2 className="text-xl font-semibold mb-4">Lesson Overview</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {lessons[currentLesson]?.content}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="p-6 border-t border-gray-300 bg-white">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <button
              onClick={goToPrevious}
              disabled={currentLesson === 0}
              className={`flex items-center gap-2 px-4 py-2 border transition-all ${
                currentLesson === 0
                  ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                  : 'border-gray-400 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            {/* Progress dots */}
            <div className="flex items-center gap-1">
              {lessons.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToLesson(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentLesson
                      ? 'bg-black'
                      : lessons[index].completed
                      ? 'bg-green-500'
                      : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              disabled={currentLesson === lessons.length - 1}
              className={`flex items-center gap-2 px-4 py-2 border transition-all ${
                currentLesson === lessons.length - 1
                  ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                  : 'border-gray-400 text-gray-700 hover:bg-gray-50'
              }`}
            >
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseViewer;
import React, { useState, createContext, useContext } from 'react';

/* ==========================================================================
   1. EXPANDED PROFESSIONAL DATASET WITH REAL HTML5 VIDEOS
   ========================================================================== */

const COURSES_DATA = [
  {
    id: 'web-dev-101',
    title: 'Executive Full-Stack Engineering Blueprint',
    category: 'Development',
    level: 'Intermediate',
    instructor: {
      name: 'Dr. Alex Morgan',
      role: 'Principal Engineer @ TechCorp',
      avatar: 'AM'
    },
    rating: 4.9,
    reviewsCount: 1240,
    studentsCount: 18450,
    price: 89.99,
    badge: 'BESTSELLER',
    thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop',
    description: 'Master full-stack systems, architectural patterns, modern React, dynamic node runtimes, and enterprise deployment strategies.',
    outcomes: [
      'Architect scalable enterprise web applications from scratch',
      'Master state management engines, dynamic hooks, and async flows',
      'Design RESTful & GraphQL microservice backends',
      'Implement automated continuous integration (CI/CD) pipelines'
    ],
    quiz: {
      title: 'Full-Stack Architecture Knowledge Check',
      questions: [
        {
          id: 'q1',
          question: 'What is the primary benefit of virtual DOM reconciliation?',
          options: ['Direct GPU hardware access', 'Minimizing layout repaints', 'Automatic database indexing'],
          correctIndex: 1
        },
        {
          id: 'q2',
          question: 'Which HTTP method is typically idempotent?',
          options: ['POST', 'PUT', 'PATCH'],
          correctIndex: 1
        }
      ]
    },
    sections: [
      {
        id: 'sec-1',
        title: 'Module 1 — System Design & Frontend Foundations',
        lessons: [
          { id: 'les-1', title: '1. Architecture & Rendering Pipelines', duration: '0:15', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
          { id: 'les-2', title: '2. High-Performance Virtual DOM Patterns', duration: '0:15', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4' },
          { id: 'les-3', title: '3. Micro-Frontend Modular Setup', duration: '0:15', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4' }
        ]
      },
      {
        id: 'sec-2',
        title: 'Module 2 — Microservices & Asynchronous Node',
        lessons: [
          { id: 'les-4', title: '4. Non-blocking I/O & Event Loops', duration: '0:15', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoylikes.mp4' },
          { id: 'les-5', title: '5. Containerized Microservice Communication', duration: '0:15', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4' }
        ]
      }
    ]
  },
  {
    id: 'uiux-201',
    title: 'Enterprise Design Systems & UI/UX Mastery',
    category: 'Design',
    level: 'All Levels',
    instructor: {
      name: 'Maya Carter',
      role: 'Lead Product Designer',
      avatar: 'MC'
    },
    rating: 4.8,
    reviewsCount: 980,
    studentsCount: 11200,
    price: 69.99,
    badge: 'TOP RATED',
    thumbnail: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600&auto=format&fit=crop',
    description: 'Build enterprise-grade design systems, cohesive component libraries, accessible contrast systems, and high-fidelity Figma prototypes.',
    outcomes: [
      'Build atomic design token systems for global brands',
      'Conduct accessibility audits and WCAG compliance checks',
      'Prototype dynamic micro-interactions in Figma',
      'Hand off developer-ready design assets smoothly'
    ],
    quiz: {
      title: 'Design Systems & Accessibility Assessment',
      questions: [
        {
          id: 'q1',
          question: 'What does WCAG minimum contrast ratio requirement for normal text stand at (AA level)?',
          options: ['3:1', '4.5:1', '7:1'],
          correctIndex: 1
        }
      ]
    },
    sections: [
      {
        id: 'sec-ui-1',
        title: 'Module 1 — Design Tokens & Figma Tokens',
        lessons: [
          { id: 'les-ui-1', title: '1. Structuring Global Color Tokens', duration: '0:52', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4' },
          { id: 'les-ui-2', title: '2. Responsive Typography Grids', duration: '0:30', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4' }
        ]
      }
    ]
  },
  {
    id: 'cloud-301',
    title: 'AWS Cloud Architect & DevOps Engineering',
    category: 'DevOps',
    level: 'Advanced',
    instructor: {
      name: 'David Vance',
      role: 'Principal Cloud Architect',
      avatar: 'DV'
    },
    rating: 4.95,
    reviewsCount: 710,
    studentsCount: 8400,
    price: 99.99,
    badge: 'HOT',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop',
    description: 'Master AWS infrastructure with Terraform, Docker containers, Kubernetes cluster management, and automated GitOps pipelines.',
    outcomes: [
      'Manage Infrastructure as Code (IaC) via Terraform',
      'Deploy resilient Kubernetes clusters in AWS EKS',
      'Automate deployment pipelines using GitHub Actions',
      'Implement zero-trust security & IAM policies'
    ],
    quiz: {
      title: 'DevOps Infrastructure Validation',
      questions: [
        {
          id: 'q1',
          question: 'Which tool is primarily used for declarative Infrastructure as Code?',
          options: ['Docker', 'Terraform', 'Prometheus'],
          correctIndex: 1
        }
      ]
    },
    sections: [
      {
        id: 'sec-dev-1',
        title: 'Module 1 — Terraform Infrastructure Basics',
        lessons: [
          { id: 'les-dev-1', title: '1. Writing Declarative HCF Infrastructure', duration: '0:12', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4' }
        ]
      }
    ]
  },
  {
    id: 'ai-401',
    title: 'Applied Machine Learning & Neural Networks',
    category: 'Data & AI',
    level: 'Advanced',
    instructor: {
      name: 'Dr. Elena Rostova',
      role: 'AI Researcher',
      avatar: 'ER'
    },
    rating: 4.92,
    reviewsCount: 1530,
    studentsCount: 14200,
    price: 109.99,
    badge: 'NEW',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&auto=format&fit=crop',
    description: 'Train deep neural networks using PyTorch, understand transformer architectures, and deploy LLM applications locally.',
    outcomes: [
      'Build convolutional & transformer neural models',
      'Optimize neural weights with advanced backpropagation',
      'Fine-tune Large Language Models (LLMs) with custom data',
      'Deploy real-time inference models using FastAPI'
    ],
    quiz: {
      title: 'Neural Architecture Assessment',
      questions: [
        {
          id: 'q1',
          question: 'What mechanism powers contextual awareness in Transformer models?',
          options: ['Self-Attention', 'Convolutional Filters', 'Recurrent Unrolling'],
          correctIndex: 0
        }
      ]
    },
    sections: [
      {
        id: 'sec-ai-1',
        title: 'Module 1 — PyTorch Core Architecture',
        lessons: [
          { id: 'les-ai-1', title: '1. Tensors & Dynamic Computation Graphs', duration: '0:15', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4' }
        ]
      }
    ]
  }
];

/* ==========================================================================
   2. GLOBAL CONTEXT & STATE ENGINE
   ========================================================================== */

const LearnifyContext = createContext();

export function LearnifyProvider({ children }) {
  const [user, setUser] = useState({
    name: 'user',
    email: 'user@example.com',
    role: 'Senior Developer',
    streakDays: 12,
    xpPoints: 3450
  });

  const [enrollments, setEnrollments] = useState({
    'web-dev-101': {
      completedLessons: ['les-1'],
      lastLessonId: 'les-2',
      enrolledAt: '2026-08-01',
      quizPassed: false
    }
  });

  const [wishlist, setWishlist] = useState(['uiux-201', 'ai-401']);
  const [toastMessage, setToastMessage] = useState('');
  const [lessonNotes, setLessonNotes] = useState({});

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const toggleWishlist = (courseId) => {
    setWishlist(prevWishlist => {
      const isWishlisted = prevWishlist.includes(courseId);
      if (isWishlisted) {
        showToast('Removed from wishlist.');
        return prevWishlist.filter(id => id !== courseId);
      } else {
        showToast('Added to wishlist! ❤️');
        return [...prevWishlist, courseId];
      }
    });
  };

  const removeFromWishlist = (courseId) => {
    setWishlist(prevWishlist => prevWishlist.filter(id => id !== courseId));
    showToast('Removed from wishlist.');
  };

  const enrollInCourse = (courseId) => {
    if (!enrollments[courseId]) {
      const course = COURSES_DATA.find(c => c.id === courseId);
      const firstLessonId = course?.sections[0]?.lessons[0]?.id || '';
      
      setEnrollments(prev => ({
        ...prev,
        [courseId]: {
          completedLessons: [],
          lastLessonId: firstLessonId,
          enrolledAt: new Date().toISOString(),
          quizPassed: false
        }
      }));

      // Grant XP boost on enrollment
      setUser(prev => ({ ...prev, xpPoints: prev.xpPoints + 150 }));
      showToast('Enrolled successfully! +150 XP 🎉');
    }
  };

  const toggleLessonCompletion = (courseId, lessonId) => {
    const current = enrollments[courseId] || { completedLessons: [], lastLessonId: lessonId, quizPassed: false };
    const isCompleted = current.completedLessons.includes(lessonId);

    let updatedList = [];
    if (isCompleted) {
      updatedList = current.completedLessons.filter(id => id !== lessonId);
      showToast('Lesson status updated.');
    } else {
      updatedList = [...current.completedLessons, lessonId];
      setUser(prev => ({ ...prev, xpPoints: prev.xpPoints + 50 }));
      showToast('Lesson completed! +50 XP ✓');
    }

    setEnrollments(prev => ({
      ...prev,
      [courseId]: {
        ...current,
        completedLessons: updatedList,
        lastLessonId: lessonId
      }
    }));
  };

  const markQuizPassed = (courseId) => {
    const current = enrollments[courseId];
    if (current) {
      setEnrollments(prev => ({
        ...prev,
        [courseId]: { ...current, quizPassed: true }
      }));
      setUser(prev => ({ ...prev, xpPoints: prev.xpPoints + 200 }));
      showToast('Quiz passed! +200 XP 🏆');
    }
  };

  const addNote = (lessonId, noteText) => {
    if (!noteText.trim()) return;
    const currentNotes = lessonNotes[lessonId] || [];
    const newNote = {
      id: Date.now(),
      text: noteText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setLessonNotes(prev => ({
      ...prev,
      [lessonId]: [...currentNotes, newNote]
    }));
    showToast('Note saved! 📝');
  };

  const getCourseProgress = (courseId) => {
    const course = COURSES_DATA.find(c => c.id === courseId);
    if (!course || !enrollments[courseId]) return 0;
    const totalLessons = course.sections.reduce((acc, sec) => acc + sec.lessons.length, 0);
    if (totalLessons === 0) return 0;
    return Math.round((enrollments[courseId].completedLessons.length / totalLessons) * 100);
  };

  return (
    <LearnifyContext.Provider value={{
      user,
      courses: COURSES_DATA,
      enrollments,
      wishlist,
      toastMessage,
      lessonNotes,
      toggleWishlist,
      removeFromWishlist,
      enrollInCourse,
      toggleLessonCompletion,
      markQuizPassed,
      addNote,
      getCourseProgress
    }}>
      {children}
    </LearnifyContext.Provider>
  );
}

const useLearnify = () => useContext(LearnifyContext);

/* ==========================================================================
   3. MAIN APPLICATION SHELL
   ========================================================================== */

export default function App() {
  return (
    <LearnifyProvider>
      <MainLayout />
    </LearnifyProvider>
  );
}

function MainLayout() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [selectedLessonId, setSelectedLessonId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [certCourse, setCertCourse] = useState(null);

  const { courses, wishlist, enrollments, getCourseProgress, toastMessage, user, enrollInCourse, toggleWishlist, removeFromWishlist } = useLearnify();

  const openCourseDetails = (courseId) => {
    setSelectedCourseId(courseId);
    setActiveTab('course-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLessonPlayer = (courseId, lessonId) => {
    setSelectedCourseId(courseId);
    setSelectedLessonId(lessonId);
    setActiveTab('lesson-player');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnrollAndStart = (courseId) => {
    enrollInCourse(courseId);
    const course = courses.find(c => c.id === courseId);
    const firstLessonId = course?.sections[0]?.lessons[0]?.id;
    if (firstLessonId) {
      openLessonPlayer(courseId, firstLessonId);
    }
  };

  const triggerCertificate = (course) => {
    setCertCourse(course);
    setShowCertificateModal(true);
  };

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Development', 'Design', 'DevOps', 'Data & AI'];

  return (
    <div style={styles.appWrapper}>
      <style>{globalStyles}</style>

      {/* Floating Toast Notification */}
      {toastMessage && <div style={styles.toastPill}>{toastMessage}</div>}

      {/* Certificate Modal */}
      {showCertificateModal && certCourse && (
        <div style={styles.modalBackdrop}>
          <div style={styles.certCard}>
            <button style={styles.closeBtn} onClick={() => setShowCertificateModal(false)}>✕</button>
            <div style={{ textAlign: 'center', padding: '10px' }}>
              <span style={{ fontSize: '40px' }}>🏅</span>
              <h2 style={{ fontSize: '22px', fontWeight: '900', color: '#818cf8', marginTop: '10px' }}>CERTIFICATE OF COMPLETION</h2>
              <p style={{ color: '#94a3b8', fontSize: '13px', margin: '8px 0' }}>This is officially awarded to</p>
              <h1 style={{ fontSize: '26px', fontWeight: '900', color: '#fff', borderBottom: '1px solid #334155', paddingBottom: '12px' }}>{user.name}</h1>
              <p style={{ fontSize: '14px', color: '#cbd5e1', margin: '16px 0' }}>
                For successfully mastering 100% of the curriculum for:
                <br /><strong style={{ color: '#818cf8' }}>{certCourse.title}</strong>
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#64748b', marginTop: '24px' }}>
                <span>Issued: August 2026</span>
                <span>Verification ID: LRN-{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Global Sticky Header */}
      {activeTab !== 'lesson-player' && (
        <header style={styles.navbar}>
          <div style={styles.navContainer}>
            {/* Brand Group */}
            <div style={styles.brandGroup} onClick={() => setActiveTab('dashboard')}>
              <div style={styles.logoBadge}>L</div>
              <span style={styles.brandTitle}>LEARNIFY <span style={styles.proTag}>PRO</span></span>
            </div>

            {/* Nav Tab Links */}
            <nav style={styles.navLinks}>
              <button
                onClick={() => setActiveTab('dashboard')}
                style={activeTab === 'dashboard' ? styles.activeNavLink : styles.navLink}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('explore')}
                style={activeTab === 'explore' ? styles.activeNavLink : styles.navLink}
              >
                Explore Catalog
              </button>
              <button
                onClick={() => setActiveTab('wishlist')}
                style={activeTab === 'wishlist' ? styles.activeNavLink : styles.navLink}
              >
                Saved Wishlist
                {wishlist.length > 0 && <span style={styles.badgePill}>{wishlist.length}</span>}
              </button>
            </nav>

            {/* Global Search Bar */}
            <div style={styles.searchBox}>
              <span style={{ fontSize: '12px', color: '#64748b' }}>🔍</span>
              <input
                type="text"
                placeholder="Search catalog..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'explore') setActiveTab('explore');
                }}
                style={styles.searchInput}
              />
            </div>

            {/* User Profile Quick Pill */}
            <div style={styles.profilePill} onClick={() => setActiveTab('profile')}>
              <div style={styles.avatarCircle}>U</div>
              <div>
                <span style={styles.userNameText}>Welcome back {user.name}</span>
                <span style={styles.userXP}>{user.xpPoints} XP</span>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Main View Router */}
      <main style={styles.mainContainer}>

        {/* ---------------- 1. DASHBOARD VIEW ---------------- */}
        {activeTab === 'dashboard' && (
          <div style={styles.contentSection}>
            <div style={styles.heroBanner}>
              <div>
                <span style={styles.subTag}>LEARNING METRICS & GOALS</span>
                <h1 style={styles.heroHeading}>WELCOME BACK USER</h1>
                <p style={styles.heroSubtext}>Continue your enrolled executive learning tracks below.</p>
              </div>
              <div style={styles.statsGroup}>
                <div style={styles.statBox}>
                  <span style={styles.statVal}>{user.streakDays} 🔥</span>
                  <span style={styles.statLbl}>Active Streak</span>
                </div>
                <div style={styles.statBox}>
                  <span style={styles.statVal}>{Object.keys(enrollments).length}</span>
                  <span style={styles.statLbl}>Enrolled</span>
                </div>
                <div style={styles.statBox}>
                  <span style={styles.statVal}>{user.xpPoints} ⚡</span>
                  <span style={styles.statLbl}>Total XP</span>
                </div>
              </div>
            </div>

            <h2 style={styles.sectionTitle}>IN-PROGRESS CURRICULUMS</h2>
            {Object.keys(enrollments).length === 0 ? (
              <div style={styles.emptyBox}>
                <p>You haven't enrolled in any tracks yet.</p>
                <button onClick={() => setActiveTab('explore')} style={styles.btnPrimary}>Browse Executive Catalog</button>
              </div>
            ) : (
              <div style={styles.gridTwo}>
                {courses.filter(c => !!enrollments[c.id]).map(course => {
                  const progress = getCourseProgress(course.id);
                  const lastLessonId = enrollments[course.id]?.lastLessonId || course.sections[0].lessons[0].id;
                  const isFinished = progress === 100;

                  return (
                    <div key={course.id} style={styles.dashboardCard}>
                      <div style={styles.cardHeaderRow}>
                        <span style={styles.categoryBadge}>{course.category}</span>
                        <span style={styles.progressVal}>{progress}% Complete</span>
                      </div>
                      <h3 style={styles.cardTitle}>{course.title}</h3>
                      
                      <div style={styles.progressTrack}>
                        <div style={{ ...styles.progressFill, width: `${progress}%` }} />
                      </div>

                      <div style={styles.cardFooterRow}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={styles.miniAvatar}>{course.instructor.avatar}</div>
                          <span style={styles.subText}>{course.instructor.name}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          {isFinished && (
                            <button onClick={() => triggerCertificate(course)} style={styles.btnGold}>
                              Certificate 🏅
                            </button>
                          )}
                          <button
                            onClick={() => openLessonPlayer(course.id, lastLessonId)}
                            style={styles.btnPrimary}
                          >
                            {isFinished ? 'Review Track' : 'Resume Track →'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ---------------- 2. EXPLORE CATALOG VIEW ---------------- */}
        {activeTab === 'explore' && (
          <div style={styles.contentSection}>
            <div style={{ marginBottom: '24px' }}>
              <h1 style={styles.heroHeading}>EXECUTIVE CATALOG</h1>
              <p style={styles.heroSubtext}>Filter and discover professional programs taught by industry leaders.</p>
            </div>

            {/* Filter Bar */}
            <div style={styles.filterBar}>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#94a3b8' }}>Filter Category:</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={selectedCategory === cat ? styles.filterPillActive : styles.filterPill}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Course Grid */}
            <div style={styles.gridThree}>
              {filteredCourses.map(course => {
                const isWishlisted = wishlist.includes(course.id);
                const isEnrolled = !!enrollments[course.id];

                return (
                  <div key={course.id} style={styles.catalogCard}>
                    <div style={{ position: 'relative' }}>
                      <img src={course.thumbnail} alt={course.title} style={styles.cardImg} />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(course.id);
                        }}
                        style={styles.wishlistBtn}
                        title={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
                      >
                        {isWishlisted ? '❤️' : '🤍'}
                      </button>
                      <span style={styles.badgeOverlay}>{course.badge}</span>
                    </div>

                    <div style={styles.catalogCardBody}>
                      <div style={styles.metaRow}>
                        <span>⭐ {course.rating} ({course.reviewsCount})</span>
                        <span>📊 {course.level}</span>
                      </div>
                      <h3 style={styles.cardTitle}>{course.title}</h3>
                      <p style={styles.cardDesc}>{course.description}</p>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '8px 0' }}>
                        <div style={styles.miniAvatar}>{course.instructor.avatar}</div>
                        <span style={{ fontSize: '11px', color: '#cbd5e1' }}>{course.instructor.name}</span>
                      </div>

                      <div style={styles.cardFooterRow}>
                        <span style={styles.priceText}>${course.price}</span>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          {isEnrolled ? (
                            <button
                              onClick={() => openLessonPlayer(course.id, enrollments[course.id]?.lastLessonId || course.sections[0].lessons[0].id)}
                              style={styles.btnPrimary}
                            >
                              Play ▶
                            </button>
                          ) : (
                            <button
                              onClick={() => handleEnrollAndStart(course.id)}
                              style={styles.btnGold}
                            >
                              Enroll Now
                            </button>
                          )}
                          <button
                            onClick={() => openCourseDetails(course.id)}
                            style={styles.btnSecondary}
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ---------------- 3. COURSE DETAILS & SYLLABUS VIEW ---------------- */}
        {activeTab === 'course-details' && selectedCourseId && (() => {
          const course = courses.find(c => c.id === selectedCourseId);
          const isEnrolled = !!enrollments[course.id];
          const progress = getCourseProgress(course.id);

          return (
            <div style={styles.contentSection}>
              <button onClick={() => setActiveTab('explore')} style={styles.backBtn}>← Back to Catalog</button>

              <div style={styles.detailsSplitGrid}>
                {/* Left Column: Details & Syllabus */}
                <div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span style={styles.categoryBadge}>{course.category}</span>
                    <span style={{ fontSize: '11px', color: '#94a3b8' }}>• {course.level}</span>
                  </div>
                  <h1 style={{ ...styles.heroHeading, fontSize: '32px', margin: '10px 0' }}>{course.title}</h1>
                  <p style={{ ...styles.heroSubtext, fontSize: '15px', lineHeight: '1.6' }}>{course.description}</p>

                  {/* Instructor Bio Box */}
                  <div style={styles.instructorBox}>
                    <div style={styles.largeAvatar}>{course.instructor.avatar}</div>
                    <div>
                      <h4 style={{ fontSize: '14px', fontWeight: '800' }}>{course.instructor.name}</h4>
                      <p style={{ fontSize: '12px', color: '#818cf8' }}>{course.instructor.role}</p>
                      <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>⭐ {course.rating} Rating • {course.studentsCount.toLocaleString()} Active Learners</p>
                    </div>
                  </div>

                  {/* Learning Outcomes */}
                  <div style={styles.outcomesBox}>
                    <h3 style={styles.boxHeading}>KEY SKILLS & LEARNING OUTCOMES</h3>
                    <div style={styles.gridTwo}>
                      {course.outcomes.map((outcome, idx) => (
                        <div key={idx} style={styles.outcomeItem}>
                          <span style={{ color: '#10b981', fontWeight: 'bold' }}>✓</span> {outcome}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Syllabus Modules */}
                  <h3 style={{ ...styles.boxHeading, marginTop: '28px' }}>CURRICULUM BREAKDOWN</h3>
                  {course.sections.map(sec => (
                    <div key={sec.id} style={styles.syllabusAccordion}>
                      <h4 style={styles.accordionHeader}>{sec.title}</h4>
                      <div>
                        {sec.lessons.map(les => (
                          <div key={les.id} style={styles.lessonRow}>
                            <span>▶ {les.title}</span>
                            <span style={styles.subText}>{les.duration}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right Column: Working Enrollment Sidebar */}
                <div>
                  <div style={styles.stickySidebar}>
                    <img src={course.thumbnail} alt={course.title} style={styles.sidebarImg} />
                    <div style={styles.sidebarPrice}>${course.price}</div>
                    
                    {isEnrolled ? (
                      <button
                        onClick={() => openLessonPlayer(course.id, enrollments[course.id]?.lastLessonId || course.sections[0].lessons[0].id)}
                        style={{ ...styles.btnPrimary, width: '100%', padding: '12px', textAlign: 'center' }}
                      >
                        Launch Player ({progress}%)
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEnrollAndStart(course.id)}
                        style={{ ...styles.btnPrimary, width: '100%', padding: '12px', textAlign: 'center', backgroundColor: '#10b981' }}
                      >
                        Enroll Now & Start
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* ---------------- 4. REAL VIDEO PLAYER VIEW ---------------- */}
        {activeTab === 'lesson-player' && selectedCourseId && selectedLessonId && (
          <LessonPlayerView
            courseId={selectedCourseId}
            lessonId={selectedLessonId}
            onSelectLesson={(lesId) => setSelectedLessonId(lesId)}
            onBack={() => setActiveTab('course-details')}
          />
        )}

        {/* ---------------- 5. WISHLIST VIEW ---------------- */}
        {activeTab === 'wishlist' && (
          <div style={styles.contentSection}>
            <h1 style={styles.heroHeading}>SAVED WISHLIST</h1>
            <p style={styles.heroSubtext}>Your saved tracks for future career development.</p>

            {wishlist.length === 0 ? (
              <div style={styles.emptyBox}>
                <p>Your wishlist is currently empty.</p>
                <button onClick={() => setActiveTab('explore')} style={styles.btnPrimary}>Explore Catalog</button>
              </div>
            ) : (
              <div style={styles.gridThree}>
                {courses.filter(c => wishlist.includes(c.id)).map(course => (
                  <div key={course.id} style={styles.catalogCard}>
                    <img src={course.thumbnail} alt={course.title} style={styles.cardImg} />
                    <div style={styles.catalogCardBody}>
                      <h3 style={styles.cardTitle}>{course.title}</h3>
                      <p style={styles.cardDesc}>{course.description}</p>
                      <div style={styles.cardFooterRow}>
                        <button
                          onClick={() => removeFromWishlist(course.id)}
                          style={styles.btnRemove}
                        >
                          Remove ✕
                        </button>
                        <button onClick={() => handleEnrollAndStart(course.id)} style={styles.btnPrimary}>Enroll Now</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ---------------- 6. PROFILE VIEW ---------------- */}
        {activeTab === 'profile' && (
          <div style={styles.contentSection}>
            <div style={{ ...styles.dashboardCard, maxWidth: '580px', margin: '20px auto', padding: '32px' }}>
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <div style={{ ...styles.largeAvatar, width: '72px', height: '72px', fontSize: '28px', margin: '0 auto' }}>U</div>
                <h1 style={{ fontSize: '22px', fontWeight: '800', marginTop: '12px' }}>User</h1>
                <p style={styles.subText}>{user.role}</p>
              </div>

              <div style={{ borderTop: '1px solid #1e293b', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={styles.profileDataRow}>
                  <span>Email:</span>
                  <strong>{user.email}</strong>
                </div>
                <div style={styles.profileDataRow}>
                  <span>Learning Streak:</span>
                  <strong>{user.streakDays} Days 🔥</strong>
                </div>
                <div style={styles.profileDataRow}>
                  <span>Total XP Points:</span>
                  <strong>{user.xpPoints} ⚡</strong>
                </div>
                <div style={styles.profileDataRow}>
                  <span>Enrolled Programs:</span>
                  <strong>{Object.keys(enrollments).length} Active Tracks</strong>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ---------------- 7. RICH MODERN FOOTER ---------------- */}
      {activeTab !== 'lesson-player' && (
        <footer style={styles.footerContainer}>
          <div style={styles.footerInner}>
            <div style={styles.footerGrid}>
              {/* Brand Col */}
              <div>
                <div style={{ ...styles.brandGroup, marginBottom: '12px' }}>
                  <div style={styles.logoBadge}>L</div>
                  <span style={styles.brandTitle}>LEARNIFY <span style={styles.proTag}>PRO</span></span>
                </div>
                <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.6', maxWidth: '300px' }}>
                  Empowering ambitious engineers, designers, and managers with executive-level technical skills and verified certifications.
                </p>
              </div>

              {/* Quick Links Col */}
              <div>
                <h4 style={styles.footerColTitle}>PLATFORM</h4>
                <div style={styles.footerLinkList}>
                  <button onClick={() => setActiveTab('explore')} style={styles.footerLink}>Catalog</button>
                  <button onClick={() => setActiveTab('dashboard')} style={styles.footerLink}>Dashboard</button>
                  <button onClick={() => setActiveTab('wishlist')} style={styles.footerLink}>Saved Wishlist</button>
                  <button onClick={() => setActiveTab('profile')} style={styles.footerLink}>My Profile</button>
                </div>
              </div>

              {/* Categories Col */}
              <div>
                <h4 style={styles.footerColTitle}>POPULAR TRACKS</h4>
                <div style={styles.footerLinkList}>
                  <span style={styles.footerLink}>Full-Stack Development</span>
                  <span style={styles.footerLink}>AWS & Cloud Architecture</span>
                  <span style={styles.footerLink}>Applied Machine Learning</span>
                </div>
              </div>

              {/* Enterprise Stats */}
              <div>
                <h4 style={styles.footerColTitle}>ENTERPRISE STATS</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontSize: '12px', color: '#cbd5e1' }}>🚀 Over <strong>85,000+</strong> Active Engineers</span>
                  <span style={{ fontSize: '12px', color: '#cbd5e1' }}>⭐ <strong>4.9/5</strong> Average Track Rating</span>
                  <span style={{ fontSize: '12px', color: '#cbd5e1' }}>🏆 <strong>98%</strong> Career Advancement Rate</span>
                </div>
              </div>
            </div>

            <div style={styles.footerBottomBar}>
              <span style={{ fontSize: '12px', color: '#64748b' }}>
                © 2026 Learnify Pro, Inc. All rights reserved. Built for professional growth.
              </span>
              <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: '#64748b' }}>
                <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
                <span style={{ cursor: 'pointer' }}>Terms of Service</span>
                <span style={{ cursor: 'pointer' }}>Security</span>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

/* ==========================================================================
   4. LESSON PLAYER & QUIZ ENGINE
   ========================================================================== */

function LessonPlayerView({ courseId, lessonId, onSelectLesson, onBack }) {
  const { courses, enrollments, toggleLessonCompletion, getCourseProgress, addNote, lessonNotes, markQuizPassed } = useLearnify();
  const [activeTab, setActiveTab] = useState('overview');
  const [noteInput, setNoteInput] = useState('');
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const course = courses.find(c => c.id === courseId);
  const enrollment = enrollments[courseId] || { completedLessons: [] };

  let currentLesson = null;
  course?.sections.forEach(sec => {
    sec.lessons.forEach(l => {
      if (l.id === lessonId) currentLesson = l;
    });
  });

  if (!currentLesson) return <div style={{ padding: '40px', color: '#fff' }}>Lesson unavailable.</div>;

  const isCompleted = enrollment.completedLessons.includes(currentLesson.id);
  const progressPercent = getCourseProgress(courseId);
  const notesList = lessonNotes[currentLesson.id] || [];

  const handleSaveNote = () => {
    addNote(currentLesson.id, noteInput);
    setNoteInput('');
  };

  const handleQuizOptionSelect = (qId, optionIndex) => {
    setSelectedAnswers({ ...selectedAnswers, [qId]: optionIndex });
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    markQuizPassed(courseId);
  };

  return (
    <div style={styles.playerWrapper}>
      {/* Top Navigation Strip */}
      <div style={styles.playerNavStrip}>
        <button onClick={onBack} style={styles.backBtn}>← Exit to Course Info</button>
        <span style={{ fontSize: '13px', fontWeight: '700', color: '#cbd5e1' }}>
          {course.title} — <span style={{ color: '#818cf8' }}>{progressPercent}% Complete</span>
        </span>
        <div />
      </div>

      <div style={styles.playerTwoColLayout}>
        {/* Left Column: Video Viewport & Tabs */}
        <div style={{ flex: '3' }}>
          {/* Functional Standard HTML5 Video Player */}
          <div style={styles.videoViewport}>
            <video
              key={currentLesson.videoUrl}
              controls
              autoPlay
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              src={currentLesson.videoUrl}
            >
              Your browser does not support the video tag.
            </video>
          </div>

          <div style={styles.playerMetaHeader}>
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: '800' }}>{currentLesson.title}</h2>
              <span style={styles.subText}>Duration: {currentLesson.duration}</span>
            </div>
            <button
              onClick={() => toggleLessonCompletion(courseId, currentLesson.id)}
              style={isCompleted ? styles.btnCompleted : styles.btnPrimary}
            >
              {isCompleted ? 'Completed ✓' : 'Mark Complete ✓'}
            </button>
          </div>

          {/* Player Navigation Tabs */}
          <div style={styles.tabNavRow}>
            <button
              onClick={() => setActiveTab('overview')}
              style={activeTab === 'overview' ? styles.activeTabBtn : styles.tabBtn}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('notes')}
              style={activeTab === 'notes' ? styles.activeTabBtn : styles.tabBtn}
            >
              Private Notes ({notesList.length})
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              style={activeTab === 'quiz' ? styles.activeTabBtn : styles.tabBtn}
            >
              Knowledge Check 📝
            </button>
          </div>

          {activeTab === 'overview' && (
            <div style={{ padding: '16px 0', color: '#cbd5e1', fontSize: '14px', lineHeight: '1.6' }}>
              <p>Welcome to this executive module. Complete all lessons and pass the Knowledge Check tab to earn your course completion certificate.</p>
            </div>
          )}

          {activeTab === 'notes' && (
            <div style={{ padding: '16px 0' }}>
              <textarea
                placeholder="Write a private technical note for this video timestamp..."
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                style={styles.textArea}
              />
              <button onClick={handleSaveNote} style={{ ...styles.btnPrimary, marginTop: '8px' }}>
                Save Note
              </button>

              <div style={{ marginTop: '20px' }}>
                {notesList.length === 0 ? (
                  <p style={styles.subText}>No notes recorded for this lesson yet.</p>
                ) : (
                  notesList.map(note => (
                    <div key={note.id} style={styles.noteCard}>
                      <p style={{ margin: 0, fontSize: '13px', color: '#f8fafc' }}>{note.text}</p>
                      <span style={{ fontSize: '10px', color: '#64748b', marginTop: '4px', display: 'block' }}>{note.timestamp}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'quiz' && (
            <div style={{ padding: '16px 0' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#818cf8', marginBottom: '12px' }}>
                {course.quiz.title}
              </h3>

              {course.quiz.questions.map((q, idx) => (
                <div key={q.id} style={{ marginBottom: '20px', backgroundColor: '#0f172a', padding: '16px', borderRadius: '10px', border: '1px solid #1e293b' }}>
                  <p style={{ fontSize: '14px', fontWeight: '700', marginBottom: '12px' }}>{idx + 1}. {q.question}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {q.options.map((opt, optIdx) => (
                      <button
                        key={optIdx}
                        onClick={() => handleQuizOptionSelect(q.id, optIdx)}
                        style={{
                          textAlign: 'left',
                          padding: '10px 14px',
                          borderRadius: '8px',
                          fontSize: '13px',
                          backgroundColor: selectedAnswers[q.id] === optIdx ? '#312e81' : '#1e293b',
                          color: selectedAnswers[q.id] === optIdx ? '#818cf8' : '#cbd5e1',
                          border: selectedAnswers[q.id] === optIdx ? '1px solid #818cf8' : '1px solid transparent'
                        }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              {!quizSubmitted ? (
                <button onClick={handleQuizSubmit} style={styles.btnPrimary}>Submit Answers</button>
              ) : (
                <div style={{ padding: '12px', backgroundColor: '#065f46', color: '#34d399', borderRadius: '8px', fontSize: '13px', fontWeight: '700' }}>
                  ✓ Quiz completed! +200 XP added to your profile.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Playlist Sidebar */}
        <div style={styles.playlistSidebar}>
          <h3 style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '0.5px', marginBottom: '16px' }}>MODULE PLAYLIST</h3>
          {course.sections.map(sec => (
            <div key={sec.id} style={{ marginBottom: '18px' }}>
              <span style={{ fontSize: '11px', color: '#64748b', fontWeight: '700', textTransform: 'uppercase' }}>
                {sec.title}
              </span>
              <div style={{ marginTop: '8px' }}>
                {sec.lessons.map(les => {
                  const isCurrent = les.id === lessonId;
                  const isDone = enrollment.completedLessons.includes(les.id);

                  return (
                    <div
                      key={les.id}
                      onClick={() => onSelectLesson(les.id)}
                      style={isCurrent ? styles.playlistRowActive : styles.playlistRow}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span>{isDone ? '✓' : '▶'}</span>
                        <span style={{ fontSize: '12px' }}>{les.title}</span>
                      </div>
                      <span style={{ fontSize: '11px', opacity: 0.7 }}>{les.duration}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   5. INLINE CSS STYLESHEET
   ========================================================================== */

const globalStyles = `
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
  body { background-color: #020617; color: #f8fafc; }
  button { cursor: pointer; border: none; outline: none; transition: all 0.2s ease; }
  input, textarea { outline: none; }
`;

const styles = {
  appWrapper: { minHeight: '100vh', backgroundColor: '#020617', color: '#f8fafc', display: 'flex', flexDirection: 'column' },
  navbar: { backgroundColor: '#0f172a', borderBottom: '1px solid #1e293b', position: 'sticky', top: 0, zIndex: 100 },
  navContainer: { maxWidth: '1200px', margin: '0 auto', padding: '0 20px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' },
  brandGroup: { display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' },
  logoBadge: { width: '32px', height: '32px', backgroundColor: '#4f46e5', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', color: '#fff' },
  brandTitle: { fontWeight: '900', letterSpacing: '1px', fontSize: '18px', color: '#fff' },
  proTag: { fontSize: '10px', backgroundColor: '#312e81', color: '#818cf8', padding: '2px 6px', borderRadius: '4px', verticalAlign: 'middle' },
  navLinks: { display: 'flex', gap: '20px', alignItems: 'center' },
  navLink: { background: 'none', color: '#94a3b8', fontSize: '14px', fontWeight: '600' },
  activeNavLink: { background: 'none', color: '#818cf8', fontSize: '14px', fontWeight: '700' },
  badgePill: { backgroundColor: '#4f46e5', color: '#fff', fontSize: '10px', padding: '2px 6px', borderRadius: '10px', marginLeft: '6px' },
  searchBox: { flex: '1', maxWidth: '280px', display: 'flex', alignItems: 'center', backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '20px', padding: '0 12px' },
  searchInput: { backgroundColor: 'transparent', border: 'none', padding: '8px 8px', color: '#fff', fontSize: '12px', width: '100%' },
  profilePill: { display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' },
  avatarCircle: { width: '32px', height: '32px', backgroundColor: '#312e81', color: '#818cf8', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '12px' },
  miniAvatar: { width: '24px', height: '24px', backgroundColor: '#312e81', color: '#818cf8', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '10px' },
  largeAvatar: { width: '48px', height: '48px', backgroundColor: '#312e81', color: '#818cf8', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '16px' },
  userNameText: { fontSize: '12px', fontWeight: '700', display: 'block' },
  userXP: { fontSize: '10px', color: '#f59e0b', fontWeight: '700' },
  mainContainer: { flex: '1' },
  contentSection: { maxWidth: '1200px', margin: '0 auto', padding: '28px 20px' },
  heroBanner: { backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '28px', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', background: 'radial-gradient(circle at top right, #1e1b4b 0%, #0f172a 60%)' },
  subTag: { fontSize: '11px', color: '#818cf8', fontWeight: '800', letterSpacing: '1px' },
  heroHeading: { fontSize: '26px', fontWeight: '900', marginTop: '4px' },
  heroSubtext: { color: '#94a3b8', fontSize: '13px', marginTop: '4px' },
  statsGroup: { display: 'flex', gap: '16px' },
  statBox: { backgroundColor: '#1e293b', padding: '12px 20px', borderRadius: '12px', textAlign: 'center', minWidth: '100px' },
  statVal: { display: 'block', fontSize: '20px', fontWeight: '900', color: '#f59e0b' },
  statLbl: { fontSize: '11px', color: '#94a3b8' },
  sectionTitle: { fontSize: '18px', fontWeight: '800', margin: '24px 0 16px 0' },
  filterBar: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', backgroundColor: '#0f172a', padding: '12px 16px', borderRadius: '12px', border: '1px solid #1e293b' },
  filterPill: { backgroundColor: '#1e293b', color: '#94a3b8', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' },
  filterPillActive: { backgroundColor: '#4f46e5', color: '#fff', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '700' },
  gridTwo: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' },
  gridThree: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' },
  dashboardCard: { backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '20px', borderRadius: '14px' },
  catalogCard: { backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '14px', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' },
  cardImg: { width: '100%', height: '160px', objectFit: 'cover' },
  badgeOverlay: { position: 'absolute', top: '10px', left: '10px', backgroundColor: '#4f46e5', color: '#fff', fontSize: '10px', fontWeight: '800', padding: '4px 8px', borderRadius: '6px' },
  wishlistBtn: { position: 'absolute', top: '10px', right: '10px', background: 'rgba(2, 6, 23, 0.85)', padding: '6px 8px', borderRadius: '50%', fontSize: '14px', border: 'none', cursor: 'pointer', zIndex: 10 },
  catalogCardBody: { padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', flex: '1' },
  metaRow: { display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94a3b8' },
  cardTitle: { fontSize: '16px', fontWeight: '700', lineHeight: '1.4' },
  cardDesc: { fontSize: '12px', color: '#94a3b8', lineHeight: '1.5' },
  cardFooterRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #1e293b' },
  priceText: { fontSize: '18px', fontWeight: '800', color: '#f8fafc' },
  categoryBadge: { fontSize: '10px', color: '#818cf8', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px' },
  progressVal: { fontSize: '12px', fontWeight: '700', color: '#818cf8' },
  progressTrack: { width: '100%', height: '6px', backgroundColor: '#1e293b', borderRadius: '3px', margin: '14px 0', overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#4f46e5', transition: 'width 0.3s ease' },
  btnPrimary: { backgroundColor: '#4f46e5', color: '#fff', padding: '8px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: '700' },
  btnGold: { backgroundColor: '#d97706', color: '#fff', padding: '8px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '700' },
  btnSecondary: { backgroundColor: 'transparent', border: '1px solid #334155', color: '#fff', padding: '6px 12px', borderRadius: '8px', fontSize: '12px' },
  btnRemove: { backgroundColor: '#7f1d1d', color: '#fca5a5', border: '1px solid #991b1b', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600' },
  btnCompleted: { backgroundColor: '#065f46', color: '#34d399', padding: '8px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: '700' },
  backBtn: { background: 'none', color: '#94a3b8', fontSize: '12px', fontWeight: '700', marginBottom: '16px' },
  detailsSplitGrid: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' },
  instructorBox: { display: 'flex', gap: '16px', alignItems: 'center', backgroundColor: '#0f172a', padding: '16px', borderRadius: '12px', border: '1px solid #1e293b', margin: '20px 0' },
  outcomesBox: { backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '20px', borderRadius: '12px', margin: '20px 0' },
  boxHeading: { fontSize: '12px', fontWeight: '800', letterSpacing: '1px', marginBottom: '12px', color: '#818cf8' },
  outcomeItem: { fontSize: '13px', color: '#cbd5e1', display: 'flex', gap: '8px', alignItems: 'center' },
  syllabusAccordion: { backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '10px', padding: '14px', marginBottom: '10px' },
  accordionHeader: { fontSize: '13px', color: '#94a3b8', marginBottom: '10px' },
  lessonRow: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: '13px', borderTop: '1px solid #1e293b' },
  stickySidebar: { backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '20px', borderRadius: '14px', position: 'sticky', top: '84px' },
  sidebarImg: { width: '100%', height: '160px', objectFit: 'cover', borderRadius: '8px' },
  sidebarPrice: { margin: '16px 0', fontSize: '28px', fontWeight: '900' },
  playerWrapper: { backgroundColor: '#020617', minHeight: '100vh' },
  playerNavStrip: { height: '54px', backgroundColor: '#0f172a', borderBottom: '1px solid #1e293b', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px' },
  playerTwoColLayout: { maxWidth: '1200px', margin: '20px auto', padding: '0 20px', display: 'flex', gap: '24px' },
  videoViewport: { aspectRatio: '16/9', backgroundColor: '#000', borderRadius: '12px', overflow: 'hidden' },
  playerMetaHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #1e293b' },
  tabNavRow: { display: 'flex', gap: '16px', borderBottom: '1px solid #1e293b', margin: '12px 0' },
  tabBtn: { background: 'none', color: '#94a3b8', padding: '8px 0', fontSize: '13px', fontWeight: '600' },
  activeTabBtn: { background: 'none', color: '#818cf8', borderBottom: '2px solid #818cf8', padding: '8px 0', fontSize: '13px', fontWeight: '700' },
  textArea: { width: '100%', height: '80px', backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '10px', color: '#fff', fontSize: '13px' },
  noteCard: { backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '10px 14px', borderRadius: '8px', marginBottom: '8px' },
  playlistSidebar: { flex: '1', minWidth: '280px', backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', padding: '16px', height: 'fit-content' },
  playlistRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', borderRadius: '6px', fontSize: '12px', color: '#cbd5e1', cursor: 'pointer' },
  playlistRowActive: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', borderRadius: '6px', fontSize: '12px', color: '#818cf8', backgroundColor: '#1e293b', fontWeight: '700', cursor: 'pointer' },
  profileDataRow: { display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#cbd5e1' },
  toastPill: { position: 'fixed', bottom: '24px', right: '24px', backgroundColor: '#4f46e5', color: '#fff', padding: '12px 20px', borderRadius: '12px', fontWeight: '700', fontSize: '13px', zIndex: 1000, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' },
  subText: { color: '#94a3b8', fontSize: '12px' },
  emptyBox: { backgroundColor: '#0f172a', border: '1px solid #1e293b', padding: '40px', borderRadius: '12px', textAlign: 'center', color: '#94a3b8', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' },
  modalBackdrop: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(2, 6, 23, 0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 },
  certCard: { backgroundColor: '#0f172a', border: '2px solid #818cf8', padding: '32px', borderRadius: '16px', maxWidth: '500px', width: '90%', position: 'relative' },
  closeBtn: { position: 'absolute', top: '16px', right: '16px', background: 'none', color: '#94a3b8', fontSize: '16px' },

  /* Modern Footer Styles */
  footerContainer: { backgroundColor: '#0f172a', borderTop: '1px solid #1e293b', marginTop: '60px' },
  footerInner: { maxWidth: '1200px', margin: '0 auto', padding: '48px 20px 24px 20px' },
  footerGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginBottom: '40px' },
  footerColTitle: { fontSize: '12px', fontWeight: '800', letterSpacing: '1px', color: '#818cf8', marginBottom: '16px' },
  footerLinkList: { display: 'flex', flexDirection: 'column', gap: '10px' },
  footerLink: { background: 'none', textAlign: 'left', color: '#94a3b8', fontSize: '13px', fontWeight: '500' },
  footerBottomBar: { borderTop: '1px solid #1e293b', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }
};
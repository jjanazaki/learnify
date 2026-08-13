import React, { useState, createContext, useContext } from 'react';

/* ==========================================================================
   1. 80-COURSE DATASET GENERATOR ENGINE
   ========================================================================== */

const VIDEO_POOL = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoylikes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4'
];

const THUMBNAIL_POOL = [
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop'
];

const CATEGORIES = [
  'Development', 'Design', 'DevOps', 'Data & AI', 
  'Cybersecurity', 'Cloud Computing', 'Mobile Development', 'Product & Strategy'
];

const INSTRUCTORS = [
  { name: 'Dr. Alex Morgan', role: 'Principal Engineer @ TechCorp', avatar: 'AM' },
  { name: 'Maya Carter', role: 'Lead Product Designer', avatar: 'MC' },
  { name: 'David Vance', role: 'Principal Cloud Architect', avatar: 'DV' },
  { name: 'Dr. Elena Rostova', role: 'AI Specialist & Researcher', avatar: 'ER' },
  { name: 'Marcus Chen', role: 'Senior Cybersecurity Lead', avatar: 'MC' },
  { name: 'Sarah Jenkins', role: 'Staff Mobile Architect', avatar: 'SJ' },
  { name: 'Liam O\'Connor', role: 'DevOps Lead Engineer', avatar: 'LO' },
  { name: 'Rachel Adams', role: 'VP of Product Management', avatar: 'RA' }
];

const TOPIC_SEEDS = [
  { cat: 'Development', subjects: ['React 19 & Next.js', 'Rust Systems Programming', 'Go Microservices', 'TypeScript Deep Dive', 'GraphQL Architecture', 'WebAssembly Frameworks', 'Node.js Performance', 'Python Backend Engineering', 'Dockerized Rails 7', 'Modern C++ Core'] },
  { cat: 'Design', subjects: ['Figma Design Tokens', 'UX Research & Usability', '3D Motion in Spline', 'Design Systems Scale', 'Accessibility (WCAG 2.2)', 'Micro-Interactions Mastery', 'Mobile UI Design Rules', 'Enterprise Brand Identity', 'Design Ops & Workflow', 'Web Animation & Canvas'] },
  { cat: 'DevOps', subjects: ['Kubernetes in Production', 'Terraform IaC Blueprint', 'CI/CD with GitHub Actions', 'Prometheus & Grafana Ops', 'Site Reliability (SRE)', 'Ansible Automation', 'Docker Swarm & Compose', 'Linux Kernel Internals', 'GitOps with ArgoCD', 'Serverless Architecture'] },
  { cat: 'Data & AI', subjects: ['PyTorch Neural Networks', 'Large Language Models (LLMs)', 'LangChain & RAG Systems', 'Data Engineering Pipelines', 'Apache Spark Big Data', 'Computer Vision with OpenCV', 'Pandas & Data Science', 'Reinforcement Learning', 'MLOps & Model Deployment', 'Vector Databases (Pinecone)'] },
  { cat: 'Cybersecurity', subjects: ['Ethical Hacking & Network Pen', 'Zero-Trust Security Framework', 'Application Security (AppSec)', 'Cloud Pen Testing AWS', 'Defensive Cyber Operations', 'Cryptography & Encryption', 'Malware Analysis Core', 'Threat Hunting & SIEM', 'OWASP Top 10 Security', 'Bug Bounty Hunting'] },
  { cat: 'Cloud Computing', subjects: ['AWS Solutions Architect Pro', 'Azure Cloud Administration', 'Google Cloud (GCP) DevOps', 'Multi-Cloud Strategy', 'Cloud Cost Optimization', 'Serverless Event Architecture', 'AWS IAM & Security Rules', 'Edge Computing Networks', 'Cloud Storage & Databases', 'Kubernetes EKS Integration'] },
  { cat: 'Mobile Development', subjects: ['Flutter Cross-Platform', 'React Native Advanced UI', 'SwiftUI iOS Development', 'Kotlin Android Mastery', 'Mobile Security & Auth', 'Jetpack Compose Apps', 'App Store Deployment Strategy', 'Mobile CI/CD Pipelines', 'Offline-First Data Sync', 'GraphQL for Mobile'] },
  { cat: 'Product & Strategy', subjects: ['Product Management Lifecycle', 'Agile & Scrum Leadership', 'SaaS Growth & Metrics', 'Data-Driven Product Decisions', 'Tech Startup Foundations', 'Product Analytics with Amplitude', 'Engineering Team Leadership', 'Customer Discovery Frameworks', 'API Strategy for Business', 'Monetization Models'] }
];

// GENERATE EXACTLY 80 DISTINCT COURSES
const generate80Courses = () => {
  const dataset = [];
  let courseIdCount = 1;

  TOPIC_SEEDS.forEach((topicGroup) => {
    topicGroup.subjects.forEach((subject, subIdx) => {
      const id = `course-${courseIdCount}`;
      const category = topicGroup.cat;
      const levelOptions = ['Beginner', 'Intermediate', 'Advanced', 'All Levels'];
      const badgeOptions = ['BESTSELLER', 'HOT', 'TOP RATED', 'NEW', 'FEATURED'];
      
      const level = levelOptions[subIdx % levelOptions.length];
      const badge = badgeOptions[subIdx % badgeOptions.length];
      const instructor = INSTRUCTORS[subIdx % INSTRUCTORS.length];
      const thumbnail = THUMBNAIL_POOL[(courseIdCount - 1) % THUMBNAIL_POOL.length];
      const price = Number((49.99 + (subIdx * 10)).toFixed(2));
      const rating = Number((4.6 + ((subIdx % 4) * 0.1)).toFixed(2));

      dataset.push({
        id,
        title: `${subject} Executive Masterclass`,
        category,
        level,
        instructor,
        rating,
        reviewsCount: 450 + (subIdx * 120),
        studentsCount: 3200 + (subIdx * 850),
        price,
        badge,
        thumbnail,
        description: `Comprehensive industry-standard training on ${subject}. Master real-world workflows, production architecture, and best practices.`,
        outcomes: [
          `Master modern architecture for ${subject}`,
          'Implement enterprise production standards',
          'Optimize execution speed and workflow pipelines',
          'Deploy real-world scalable solutions'
        ],
        quiz: {
          title: `${subject} Knowledge Assessment`,
          questions: [
            {
              id: 'q1',
              question: `What is a core principle when optimizing ${subject}?`,
              options: ['Minimizing execution latency', 'Ignoring security specs', 'Hardcoding secrets'],
              correctIndex: 0
            },
            {
              id: 'q2',
              question: `Which methodology is recommended for scaling ${subject}?`,
              options: ['Monolithic single-threading', 'Modular standard patterns', 'Manual deployments'],
              correctIndex: 1
            }
          ]
        },
        sections: [
          {
            id: `sec-${courseIdCount}-1`,
            title: 'Module 1 — Core Principles & Setup',
            lessons: [
              {
                id: `les-${courseIdCount}-1`,
                title: '1. Fundamentals & Environment Configuration',
                duration: '0:15',
                videoUrl: VIDEO_POOL[(courseIdCount - 1) % VIDEO_POOL.length]
              },
              {
                id: `les-${courseIdCount}-2`,
                title: '2. Deep Dive Architectural Patterns',
                duration: '0:15',
                videoUrl: VIDEO_POOL[courseIdCount % VIDEO_POOL.length]
              }
            ]
          },
          {
            id: `sec-${courseIdCount}-2`,
            title: 'Module 2 — Advanced Implementation',
            lessons: [
              {
                id: `les-${courseIdCount}-3`,
                title: '3. Real-world Deployment & Optimization',
                duration: '0:15',
                videoUrl: VIDEO_POOL[(courseIdCount + 1) % VIDEO_POOL.length]
              }
            ]
          }
        ]
      });

      courseIdCount++;
    });
  });

  return dataset;
};

const COURSES_DATA = generate80Courses();

/* ==========================================================================
   2. GLOBAL STATE ENGINE
   ========================================================================== */

const LearnifyContext = createContext();

export function LearnifyProvider({ children }) {
  const [user, setUser] = useState({
    name: 'user',
    email: 'user@example.com',
    role: 'Senior Developer',
    streakDays: 14,
    xpPoints: 4200
  });

  const [enrollments, setEnrollments] = useState({
    'course-1': {
      completedLessons: ['les-1-1'],
      lastLessonId: 'les-1-2',
      enrolledAt: '2026-08-01',
      quizPassed: false
    }
  });

  const [wishlist, setWishlist] = useState(['course-2', 'course-11', 'course-31']);
  const [toastMessage, setToastMessage] = useState('');
  const [lessonNotes, setLessonNotes] = useState({});

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const toggleWishlist = (courseId) => {
    setWishlist(prev => {
      const exists = prev.includes(courseId);
      if (exists) {
        showToast('Removed from wishlist.');
        return prev.filter(id => id !== courseId);
      } else {
        showToast('Added to wishlist! ❤️');
        return [...prev, courseId];
      }
    });
  };

  const removeFromWishlist = (courseId) => {
    setWishlist(prev => prev.filter(id => id !== courseId));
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
      showToast('Lesson marked uncompleted.');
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
   3. MAIN APPLICATION SHELL & ROUTER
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

  const categories = ['All', ...CATEGORIES];

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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

      {/* Header Bar */}
      {activeTab !== 'lesson-player' && (
        <header style={styles.navbar}>
          <div style={styles.navContainer}>
            <div style={styles.brandGroup} onClick={() => setActiveTab('dashboard')}>
              <div style={styles.logoBadge}>L</div>
              <span style={styles.brandTitle}>LEARNIFY <span style={styles.proTag}>80 PRO</span></span>
            </div>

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
                Catalog ({courses.length})
              </button>
              <button
                onClick={() => setActiveTab('wishlist')}
                style={activeTab === 'wishlist' ? styles.activeNavLink : styles.navLink}
              >
                Saved Wishlist
                {wishlist.length > 0 && <span style={styles.badgePill}>{wishlist.length}</span>}
              </button>
            </nav>

            <div style={styles.searchBox}>
              <span style={{ fontSize: '12px', color: '#64748b' }}>🔍</span>
              <input
                type="text"
                placeholder="Search 80 catalog items..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'explore') setActiveTab('explore');
                }}
                style={styles.searchInput}
              />
            </div>

            <div style={styles.profilePill} onClick={() => setActiveTab('profile')}>
              <div style={styles.avatarCircle}>U</div>
              <div>
                <span style={styles.userNameText}>Welcome {user.name}</span>
                <span style={styles.userXP}>{user.xpPoints} XP</span>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Content Area */}
      <main style={styles.mainContainer}>

        {/* 1. DASHBOARD VIEW */}
        {activeTab === 'dashboard' && (
          <div style={styles.contentSection}>
            <div style={styles.heroBanner}>
              <div>
                <span style={styles.subTag}>LEARNING DASHBOARD & PROGRESS</span>
                <h1 style={styles.heroHeading}>WELCOME BACK USER</h1>
                <p style={styles.heroSubtext}>Select any of your enrolled tracks or browse all 80 executive programs.</p>
              </div>
              <div style={styles.statsGroup}>
                <div style={styles.statBox}>
                  <span style={styles.statVal}>{user.streakDays} 🔥</span>
                  <span style={styles.statLbl}>Streak</span>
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

            <h2 style={styles.sectionTitle}>MY ENROLLED PROGRAMS</h2>
            {Object.keys(enrollments).length === 0 ? (
              <div style={styles.emptyBox}>
                <p>You haven't enrolled in any tracks yet.</p>
                <button onClick={() => setActiveTab('explore')} style={styles.btnPrimary}>Browse 80 Courses</button>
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

        {/* 2. EXPLORE 80 CATALOG VIEW */}
        {activeTab === 'explore' && (
          <div style={styles.contentSection}>
            <div style={{ marginBottom: '24px' }}>
              <h1 style={styles.heroHeading}>EXPLORE 80 MASTERCLASSES</h1>
              <p style={styles.heroSubtext}>Showing {filteredCourses.length} of {courses.length} total active industry programs.</p>
            </div>

            {/* Filter Pills */}
            <div style={styles.filterBar}>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#94a3b8' }}>Categories:</span>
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

        {/* 3. DETAILS & SYLLABUS VIEW */}
        {activeTab === 'course-details' && selectedCourseId && (() => {
          const course = courses.find(c => c.id === selectedCourseId);
          const isEnrolled = !!enrollments[course.id];
          const progress = getCourseProgress(course.id);

          return (
            <div style={styles.contentSection}>
              <button onClick={() => setActiveTab('explore')} style={styles.backBtn}>← Back to Catalog</button>

              <div style={styles.detailsSplitGrid}>
                <div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span style={styles.categoryBadge}>{course.category}</span>
                    <span style={{ fontSize: '11px', color: '#94a3b8' }}>• {course.level}</span>
                  </div>
                  <h1 style={{ ...styles.heroHeading, fontSize: '30px', margin: '10px 0' }}>{course.title}</h1>
                  <p style={{ ...styles.heroSubtext, fontSize: '15px', lineHeight: '1.6' }}>{course.description}</p>

                  <div style={styles.instructorBox}>
                    <div style={styles.largeAvatar}>{course.instructor.avatar}</div>
                    <div>
                      <h4 style={{ fontSize: '14px', fontWeight: '800' }}>{course.instructor.name}</h4>
                      <p style={{ fontSize: '12px', color: '#818cf8' }}>{course.instructor.role}</p>
                      <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>⭐ {course.rating} Rating • {course.studentsCount.toLocaleString()} Active Learners</p>
                    </div>
                  </div>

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

                  <h3 style={{ ...styles.boxHeading, marginTop: '28px' }}>CURRICULUM SYLLABUS</h3>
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

                <div>
                  <div style={styles.stickySidebar}>
                    <img src={course.thumbnail} alt={course.title} style={styles.sidebarImg} />
                    <div style={styles.sidebarPrice}>${course.price}</div>
                    
                    {isEnrolled ? (
                      <button
                        onClick={() => openLessonPlayer(course.id, enrollments[course.id]?.lastLessonId || course.sections[0].lessons[0].id)}
                        style={{ ...styles.btnPrimary, width: '100%', padding: '12px', textAlign: 'center' }}
                      >
                        Launch Lesson Player ({progress}%)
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

        {/* 4. REAL VIDEO PLAYER VIEW */}
        {activeTab === 'lesson-player' && selectedCourseId && selectedLessonId && (
          <LessonPlayerView
            courseId={selectedCourseId}
            lessonId={selectedLessonId}
            onSelectLesson={(lesId) => setSelectedLessonId(lesId)}
            onBack={() => setActiveTab('course-details')}
          />
        )}

        {/* 5. WISHLIST VIEW */}
        {activeTab === 'wishlist' && (
          <div style={styles.contentSection}>
            <h1 style={styles.heroHeading}>SAVED WISHLIST</h1>
            <p style={styles.heroSubtext}>Your saved tracks for future development.</p>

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
                        <button onClick={() => removeFromWishlist(course.id)} style={styles.btnRemove}>Remove ✕</button>
                        <button onClick={() => handleEnrollAndStart(course.id)} style={styles.btnPrimary}>Enroll Now</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 6. PROFILE VIEW */}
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
                  <span>Catalog Access:</span>
                  <strong>Full Access (80 Courses)</strong>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      {activeTab !== 'lesson-player' && (
        <footer style={styles.footerContainer}>
          <div style={styles.footerInner}>
            <div style={styles.footerGrid}>
              <div>
                <div style={{ ...styles.brandGroup, marginBottom: '12px' }}>
                  <div style={styles.logoBadge}>L</div>
                  <span style={styles.brandTitle}>LEARNIFY <span style={styles.proTag}>PRO</span></span>
                </div>
                <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.6', maxWidth: '300px' }}>
                  Empowering ambitious engineers, designers, and managers with 80+ executive-level technical masterclasses.
                </p>
              </div>

              <div>
                <h4 style={styles.footerColTitle}>PLATFORM</h4>
                <div style={styles.footerLinkList}>
                  <button onClick={() => setActiveTab('explore')} style={styles.footerLink}>Catalog (80)</button>
                  <button onClick={() => setActiveTab('dashboard')} style={styles.footerLink}>Dashboard</button>
                  <button onClick={() => setActiveTab('wishlist')} style={styles.footerLink}>Saved Wishlist</button>
                  <button onClick={() => setActiveTab('profile')} style={styles.footerLink}>My Profile</button>
                </div>
              </div>

              <div>
                <h4 style={styles.footerColTitle}>ENTERPRISE STATS</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <span style={{ fontSize: '12px', color: '#cbd5e1' }}>🚀 Over <strong>85,000+</strong> Active Learners</span>
                  <span style={{ fontSize: '12px', color: '#cbd5e1' }}>⭐ <strong>4.9/5</strong> Average Track Rating</span>
                  <span style={{ fontSize: '12px', color: '#cbd5e1' }}>🏆 <strong>80</strong> Executive Masterclasses</span>
                </div>
              </div>
            </div>

            <div style={styles.footerBottomBar}>
              <span style={{ fontSize: '12px', color: '#64748b' }}>
                © 2026 Learnify Pro, Inc. All rights reserved.
              </span>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

/* ==========================================================================
   4. LESSON PLAYER VIEW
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
      <div style={styles.playerNavStrip}>
        <button onClick={onBack} style={styles.backBtn}>← Exit to Course Info</button>
        <span style={{ fontSize: '13px', fontWeight: '700', color: '#cbd5e1' }}>
          {course.title} — <span style={{ color: '#818cf8' }}>{progressPercent}% Complete</span>
        </span>
        <div />
      </div>

      <div style={styles.playerTwoColLayout}>
        <div style={{ flex: '3' }}>
          {/* HTML5 Video Player */}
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
              Notes ({notesList.length})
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
                placeholder="Write a private technical note..."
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
   5. STYLESHEET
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
  cardTitle: { fontSize: '15px', fontWeight: '700', lineHeight: '1.4' },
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
  footerContainer: { backgroundColor: '#0f172a', borderTop: '1px solid #1e293b', marginTop: '60px' },
  footerInner: { maxWidth: '1200px', margin: '0 auto', padding: '48px 20px 24px 20px' },
  footerGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginBottom: '40px' },
  footerColTitle: { fontSize: '12px', fontWeight: '800', letterSpacing: '1px', color: '#818cf8', marginBottom: '16px' },
  footerLinkList: { display: 'flex', flexDirection: 'column', gap: '10px' },
  footerLink: { background: 'none', textAlign: 'left', color: '#94a3b8', fontSize: '13px', fontWeight: '500' },
  footerBottomBar: { borderTop: '1px solid #1e293b', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }
};
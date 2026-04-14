import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  BriefcaseBusiness,
  BrainCircuit,
  ChevronLeft,
  Compass,
  Cpu,
  Crown,
  Database,
  GraduationCap,
  Layers,
  PackageCheck,
  ShieldCheck,
  Rocket,
  Star,
  Trophy,
} from 'lucide-react'
import Confetti from 'react-confetti'

function App() {
  const [stage, setStage] = useState('welcome')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [selectedTile, setSelectedTile] = useState(null)
  const [showConfetti, setShowConfetti] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })
  const questions = useMemo(
    () => ({
      q1: {
        icon: <BriefcaseBusiness size={28} />,
        question: (
          <>
            כמה שנות ניסיון יש לך בניהול מוצר טכנולוגי{' '}
            <span dir="ltr">(Product Management)</span>{' '}
            מקצה לקצה?
          </>
        ),
        options: [
        { value: 'q1-1', label: 'ללא ניסיון / פחות משנה', icon: <GraduationCap size={18} /> },
        { value: 'q1-2', label: '1-4 שנים', icon: <Cpu size={18} /> },
        { value: 'q1-3', label: '5 שנות ניסיון ומעלה', icon: <Crown size={18} /> },
        ],
      },
      q2: {
        icon: <BrainCircuit size={28} />,
        question: (
          <>
            האם יש לך ניסיון מעשי בניהול מוצר בעולמות ה-
            <span dir="ltr">Gen AI</span>?
          </>
        ),
        options: [
        { value: 'q2-1', label: 'אין לי ניסיון מעשי כרגע', icon: <Compass size={18} /> },
        { value: 'q2-2', label: 'היכרות בסיסית / פחות משנה', icon: <BrainCircuit size={18} /> },
        { value: 'q2-3', label: 'מעל שנה של ניסיון מעשי, כולל הובלת פיילוטים', icon: <Star size={18} /> },
        ],
      },
      q3: {
        icon: <Layers size={28} />,
        question: 'מה הניסיון שלך בניהול ספקים טכנולוגיים ואינטגרציות מורכבות?',
        options: [
        { value: 'q3-1', label: 'ללא ניסיון מול ספקי חוץ', icon: <Database size={18} /> },
        { value: 'q3-2', label: 'ניסיון חלקי / עבודה פנימית בעיקר', icon: <ShieldCheck size={18} /> },
        { value: 'q3-3', label: 'ניסיון מוכח בניהול ספקים ואינטגרציות מורכבות', icon: <PackageCheck size={18} /> },
        ],
      },
    }),
    [],
  )

  const questionKeys = ['q1', 'q2', 'q3']
  const currentQuestionKey = questionKeys[questionIndex]
  const currentQuestion = questions[currentQuestionKey]

  useEffect(() => {
    const onResize = () =>
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const goToQuestions = () => {
    setStage('questions')
    setQuestionIndex(0)
    setSelectedTile(null)
  }

  const onTileSelect = (option) => {
    setSelectedTile(option.value)
    const nextAnswers = { ...answers, [currentQuestionKey]: option.value }
    setAnswers(nextAnswers)

    setTimeout(() => {
      if (questionIndex < questionKeys.length - 1) {
        setIsTransitioning(true)
        setTimeout(() => {
          setQuestionIndex((prev) => prev + 1)
          setSelectedTile(null)
          setIsTransitioning(false)
        }, 300)
      } else {
        const isPass =
          nextAnswers.q1 === 'q1-3' &&
          nextAnswers.q2 === 'q2-3' &&
          nextAnswers.q3 === 'q3-3'

        setStage(isPass ? 'pass' : 'fail')
        if (isPass) {
          setShowConfetti(true)
          setTimeout(() => setShowConfetti(false), 5000)
        }
      }
    }, 300)
  }

  return (
    <main dir="rtl" className="dashboard-bg relative h-full min-h-screen overflow-y-auto bg-slate-100/50 text-slate-900">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={220}
          recycle={false}
          colors={['#0a1d37', '#1d4ed8', '#2563eb', '#f26522', '#fb923c']}
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(37,99,235,0.05),transparent_30%),radial-gradient(circle_at_90%_15%,rgba(59,130,246,0.04),transparent_30%),radial-gradient(circle_at_50%_100%,rgba(148,163,184,0.08),transparent_40%)]" />

      <header className="relative z-10 w-full border-b border-slate-800 bg-slate-900 px-4 md:px-6 py-4 shadow-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-start">
          <div className="flex items-center gap-3">
            <img
              src="/fnx-logo.png"
              alt="Phoenix Logo"
              className="h-8 md:h-10 w-auto object-contain"
            />
          </div>
        </div>
      </header>

      <section className="relative flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-8 md:px-8">
        {/* Ambient Glow - Shape 1 (Top-Right, Phoenix Navy) */}
        <div className="pointer-events-none absolute right-0 top-0 h-[32rem] w-[32rem] -translate-y-1/4 translate-x-1/4 rounded-full bg-slate-900 blur-[100px] opacity-10" />
        
        {/* Ambient Glow - Shape 2 (Bottom-Left, Tech Cyan) */}
        <div className="pointer-events-none absolute bottom-0 left-0 h-[28rem] w-[28rem] translate-x-1/3 translate-y-1/3 rounded-full bg-cyan-500 blur-[120px] opacity-10" />

        {/* Grid Background */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.28)_0%,rgba(242,101,34,0.18)_45%,rgba(15,23,42,0)_75%)] blur-3xl" />

        {stage === 'welcome' && (
          <article className="card-enter crystal-card w-full max-w-3xl rounded-xl border border-slate-200 bg-white/95 p-8 text-center shadow-2xl shadow-slate-300/60 backdrop-blur-lg md:p-12">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-xl bg-gradient-to-r from-slate-900 to-blue-700 text-white shadow-lg">
              <Rocket size={34} />
            </div>
            <h1 className="question-bidi mb-4 text-center text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">
              היי 👋 אני המגייס החכם של הפניקס.
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-base font-medium leading-relaxed text-slate-700 md:text-lg">
              חטיבת הטכנולוגיות שלנו מחפשת Gen AI Product Owner להובלת מהלכים טכנולוגיים חוצי ארגון. בוא נבדוק ב-3 קליקים אם יש לנו מאץ'.
            </p>
            <button
              type="button"
              onClick={goToQuestions}
              className="text-lg md:text-xl font-bold text-slate-900 transition-all duration-300 hover:text-blue-700 active:scale-[0.98]"
            >
              בואו נתחיל
            </button>
          </article>
        )}

        {stage === 'questions' && (
          <article className="card-enter crystal-card flex flex-col h-auto min-h-[480px] md:min-h-[580px] w-[90%] md:w-full max-w-2xl rounded-xl border border-slate-200 bg-white/95 shadow-2xl shadow-slate-300/70 backdrop-blur-lg p-5 md:p-10">
            {/* Fixed Top Section - Progress Bar & Icon */}
            <div className="flex-shrink-0 space-y-4">
              <div className="mb-2 flex flex-row-reverse items-center justify-between text-right text-xs md:text-sm font-medium text-slate-700">
                <span>התקדמות תהליך</span>
                <span>{`שאלה ${questionIndex + 1} מתוך 3`}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-2 rounded-full bg-blue-600 transition-all duration-500 ease-out"
                  style={{
                    width: `${(questionIndex / 3) * 100}%`,
                    marginLeft: 'auto',
                    transformOrigin: 'right',
                  }}
                />
              </div>
              <div className="flex items-center justify-center text-blue-700">
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-md flex-shrink-0">
                  {currentQuestion.icon}
                </div>
              </div>
            </div>

            {/* Flexible Center Section - Content Centered Vertically */}
            <div className="flex-1 flex flex-col justify-center items-center min-h-0">
              <div
                key={currentQuestionKey}
                className={`w-full transition-all duration-300 ${
                  isTransitioning
                    ? 'translate-x-5 opacity-0'
                    : 'translate-x-0 opacity-100'
                }`}
              >
                <h2 className="question-bidi mb-8 text-center text-xl md:text-2xl font-extrabold leading-tight text-slate-900">
                  {currentQuestion.question}
                </h2>
                <div className="grid gap-3 w-full">
                  {currentQuestion.options.map((option) => {
                    const isSelected = selectedTile === option.value
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => onTileSelect(option)}
                        className={`group min-h-[64px] rounded-xl border p-4 text-right text-sm md:text-base font-medium text-slate-900 shadow-md transition-all duration-300 active:scale-[0.98] active:bg-blue-50 active:border-blue-500 ${
                          isSelected
                            ? 'scale-[1.01] border-blue-600 bg-blue-50/40 shadow-[0_0_0_1px_rgba(37,99,235,0.5),0_8px_22px_rgba(37,99,235,0.2)]'
                            : 'border-slate-200 bg-white hover:border-blue-500 hover:bg-blue-50 hover:shadow-[0_0_0_1px_rgba(37,99,235,0.26),0_8px_16px_rgba(37,99,235,0.12)]'
                        }`}
                      >
                        <div className="flex flex-row-reverse items-center gap-3 text-right [&_svg]:h-5 [&_svg]:w-5">
                          <span
                            className={`rounded-lg border p-2 transition-colors flex-shrink-0 ${
                              isSelected
                                ? 'border-blue-200 bg-blue-100 text-blue-700'
                                : 'border-slate-200 bg-slate-50 text-slate-500 group-hover:border-blue-200 group-hover:bg-blue-100 group-hover:text-blue-700'
                            }`}
                          >
                            <span className="h-5 w-5">{option.icon}</span>
                          </span>
                          <span className="w-full">{option.label}</span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </article>
        )}

        {stage === 'pass' && (
          <article className="card-enter success-glow crystal-card w-full max-w-4xl rounded-xl border border-slate-200 bg-white/95 p-8 shadow-2xl shadow-slate-300/60 backdrop-blur-lg md:p-12">
            {/* Success Icon */}
            <div className="mb-8 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-blue-600 shadow-inner">
                <Trophy size={40} />
              </div>
            </div>

            {/* Main Headline */}
            <h2 className="mb-6 text-center text-3xl font-extrabold text-slate-900 md:text-5xl">
              זיהינו כאן התאמה מעולה!
            </h2>

            {/* Paragraph 1 */}
            <p className="mx-auto mb-5 max-w-3xl text-center text-base font-medium leading-relaxed text-slate-700 md:text-lg">
              הניסיון שלך בחיבור בין AI לעולמות הפרודקט נשמע בדיוק כמו מה שאנחנו מחפשים להובלת המהלכים הבאים בפניקס.
            </p>

            {/* Paragraph 2 */}
            <p className="mx-auto mb-10 max-w-3xl text-center text-base font-semibold leading-relaxed text-slate-900 md:text-lg">
              רוצה להצטרף למהפכה?
            </p>

            {/* CTA Button */}
            <div className="flex justify-center">
              <a
                href="https://www.fnx.co.il/career/open-positions/50079322"
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-row-reverse items-center gap-3 rounded-full bg-gradient-to-r from-slate-900 to-blue-700 px-6 py-3 text-base font-bold text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-[0.98]"
              >
                <ArrowLeft size={18} />
                להגשת מועמדות למשרה
              </a>
            </div>
          </article>
        )}

        {stage === 'fail' && (
          <article className="card-enter crystal-card w-full max-w-3xl rounded-xl border border-slate-200 bg-white/95 p-8 text-center shadow-2xl shadow-slate-300/60 backdrop-blur-lg md:p-12">
            <div className="mx-auto mb-5 w-fit rounded-xl border border-slate-200 bg-white p-4 text-blue-700 shadow-md">
              <Compass size={34} />
            </div>
            <h2 className="mb-4 text-2xl font-extrabold text-slate-900 md:text-4xl">
              בשלב זה הפרופיל פחות תואם לדרישות הספציפיות...
            </h2>
            <a
              href="https://www.fnx.co.il/career/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-row-reverse items-center gap-2 text-base font-bold text-slate-900 transition-all duration-300 hover:text-blue-700"
            >
              <ChevronLeft size={16} />
              לעמוד המשרות שלנו
            </a>
          </article>
        )}
      </section>
    </main>
  )
}

export default App

// import { useEffect, useMemo, useRef, useState } from 'react'
// import { AnimatePresence, motion } from 'framer-motion'
// import { Volume2, VolumeX, Heart, Sparkles, Music2 } from 'lucide-react'
// import Snowfall from './components/Snowfall'
// import CalendarDoor from './components/CalendarDoor'
// import SurpriseModal from './components/SurpriseModal'
// import { surprises } from './data/calendarData'
// import { settings } from './data/settings'

// const STORAGE_KEY='little-christmas-calendar-opened'
// function getOpened(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]')}catch{return []}}

// export default function App(){
//  const [opened,setOpened]=useState(getOpened)
//  const [active,setActive]=useState(null)
//  const [musicOn,setMusicOn]=useState(false)
//  const audioRef=useRef(null)
//  const progress=Math.round(opened.length/25*100)
//  useEffect(()=>{localStorage.setItem(STORAGE_KEY,JSON.stringify(opened))},[opened])
//  useEffect(()=>{if(audioRef.current){if(musicOn)audioRef.current.play().catch(()=>setMusicOn(false));else audioRef.current.pause()}},[musicOn])
//  const canOpen=day=>settings.testMode||new Date()>=new Date(settings.year,11,day)
//  function openDay(item){if(!canOpen(item.day))return;setActive(item);setOpened(p=>p.includes(item.day)?p:[...p,item.day])}
//  const daysLeft=useMemo(()=>Math.max(0,25-new Date().getDate()),[])
//  return <main className="site-shell">
//   <Snowfall/><div className="ambient ambient-one"/><div className="ambient ambient-two"/>
//   <audio ref={audioRef} loop src="/media/christmas.mp3"/>
//   <header className="topbar">
//    <a className="brand" href="#"><span className="brand-mark">✳</span> little things, big love</a>
//    <div className="top-actions"><span className="season-label">DECEMBER 5–25 · 21 LITTLE SURPRISES</span>
//     <button className={`music-toggle ${musicOn?'active':''}`} onClick={()=>setMusicOn(v=>!v)} aria-label="Toggle music">{musicOn?<Volume2 size={16}/>:<VolumeX size={16}/>}<span>{musicOn?'Music on':'Music off'}</span></button>
//    </div>
//   </header>
//   <section className="hero">
//    <motion.div className="hero-copy" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.9}}>
//     <p className="eyebrow"><span className="eyebrow-line"/> A CHRISTMAS COUNTDOWN, MADE FOR YOU <span className="eyebrow-line"/></p>
//     <h1>A little Christmas<br/><em>magic</em>, just for you.</h1>
//     <p className="hero-description">Twenty-one little doors. Twenty-one little surprises.<br/>And a whole lot of love tucked in between.</p>
//     <div className="signature">with love, {settings.senderName} <span>♡</span></div>
//    </motion.div>
//    <motion.div className="hero-stamp" initial={{opacity:0,rotate:-18,scale:.7}} animate={{opacity:1,rotate:8,scale:1}} transition={{delay:.5,type:'spring'}}>
//     <span>21</span><small>DAYS OF<br/>CHRISTMAS</small><i>✳</i>
//    </motion.div>
//   </section>
//   <section className="calendar-section">
//    <div className="section-heading"><div><p className="eyebrow">YOUR LITTLE ADVENT WORLD</p><h2>Open a little <em>happiness.</em></h2></div>
//     <div className="progress-wrap"><div className="progress-copy"><span>YOUR CHRISTMAS MAGIC</span><strong>{opened.length}<small>/21</small></strong></div><div className="progress-track"><motion.div className="progress-fill" animate={{width:`${progress}%`}} transition={{duration:.7,ease:'easeOut'}}/></div></div>
//    </div>
//    <div className="house">
//     <div className="roof"><div className="roof-snow roof-snow-back"/><div className="roof-top"><span>✦　✧　✦</span><b>A HOUSE FULL OF TREATS</b><small>open a window, find a little joy</small></div><div className="roof-snow roof-snow-front"/></div>
//     <div className="house-facade"><div className="garland"><span>✳</span>　·　✧　·　<span>✳</span>　·　✧　·　<span>✳</span></div>
//      <div className="doors-grid">{surprises.map(item=><CalendarDoor key={item.day} item={item} opened={opened.includes(item.day)} locked={!canOpen(item.day)} onClick={()=>openDay(item)}/>)}</div>
//      <div className="house-base"><span>❄</span><span>♡</span><span>✧</span><span>❄</span></div>
//     </div>
//    </div>
//    <p className="calendar-hint"><Sparkles size={14}/> Choose a window to discover what’s waiting inside <Sparkles size={14}/></p>
//    {settings.testMode&&<p className="test-note">PREVIEW MODE IS ON · All 21 doors are available while you build.</p>}
//   </section>
//   <footer className="footer"><span>✳</span><p></p><small>MADE WITH LOVE · DECEMBER {settings.year}</small></footer>
//   <AnimatePresence>{active&&<SurpriseModal item={active} onClose={()=>setActive(null)}/>}</AnimatePresence>
//  </main>
// }


import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Volume2, VolumeX, Sparkles, ArrowLeft } from 'lucide-react'
import Snowfall from './components/Snowfall'
import CalendarDoor from './components/CalendarDoor'
import SurpriseModal from './components/SurpriseModal'
import { surprises } from './data/calendarData'
import { settings } from './data/settings'
import { cloudinaryImages } from './data/cloudinaryImages'

const STORAGE_KEY = 'little-christmas-calendar-opened-medha'

function getOpened() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
        return []
    }
}

export default function App() {
    const [opened, setOpened] = useState(getOpened)
    const [active, setActive] = useState(null)
    const [musicOn, setMusicOn] = useState(false)
    const [showCalendar, setShowCalendar] = useState(false)

    const audioRef = useRef(null)
    const progress = Math.round(opened.length / surprises.length * 100)

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(opened))
    }, [opened])

    useEffect(() => {
        if (audioRef.current) {
            if (musicOn) {
                audioRef.current.play().catch(() => setMusicOn(false))
            } else {
                audioRef.current.pause()
            }
        }
    }, [musicOn])

    const canOpen = day =>
        settings.testMode || new Date() >= new Date(settings.year, 11, day)

    function openDay(item) {
        if (!canOpen(item.day)) return
        setActive(item)
        setOpened(p => p.includes(item.day) ? p : [...p, item.day])
    }

    return (
        <main className="site-shell">
            <Snowfall />

            <div className="ambient ambient-one" />
            <div className="ambient ambient-two" />

            <audio ref={audioRef} loop src="/media/christmas.mp3" />

            <header className="topbar">
                <a className="brand" href="#">
                    <span className="brand-mark">✳</span>
                    little things, big love
                </a>

                <div className="top-actions">
                    <span className="season-label">
                        DECEMBER 4–25 · 22 LITTLE SURPRISES
                    </span>

                    {/* <button
                        className={`music-toggle ${musicOn ? 'active' : ''}`}
                        onClick={() => setMusicOn(v => !v)}
                        aria-label="Toggle music"
                    >
                        {musicOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
                        <span>{musicOn ? 'Music on' : 'Music off'}</span>
                    </button> */}
                </div>
            </header>

            <AnimatePresence mode="wait">
                {!showCalendar ? (
                    /* FIRST PAGE: CHRISTMAS WELCOME */
                    <motion.section
                        key="welcome"
                        className="welcome-page"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -25, scale: 0.97 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="welcome-copy">
                            <motion.p
                                className="eyebrow"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                <span className="eyebrow-line" />
                                A CHRISTMAS COUNTDOWN MADE FOR YOU , AN ADVENT CALENDER JUST FOR YOU!
                                <span className="eyebrow-line" />
                            </motion.p>

                            <motion.h1
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.35 }}
                            >
                                A little Christmas
                                <br />
                                <em>magic</em>, just for you.
                            </motion.h1>

                            <motion.p
                                className="hero-description"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.55 }}
                            >
                                Twenty-two little doors. Twenty-two little surprises.
                                <br />
                                And a whole lot of love tucked in between.
                            </motion.p>

                            <motion.div
                                className="signature"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.7 }}
                            >
                                with love, {settings.senderName} <span>♡</span>
                            </motion.div>
                        </div>

                        {/* CLICKABLE CHRISTMAS TREE */}
                        <motion.div
                            className="welcome-tree-area"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4, duration: 0.8, type: 'spring' }}
                        >
                            <div className="tree-glow" />


                            <motion.button
                                className="christmas-tree-button"
                                onClick={() => setShowCalendar(true)}
                                whileHover={{ scale: 1.06 }}
                                whileTap={{ scale: 0.94 }}
                                aria-label="Open your Christmas advent calendar"
                            >
                                <img
                                    src={cloudinaryImages.christmasTree}
                                    alt="A magical Christmas tree"
                                    className="welcome-tree-image"
                                />
                            </motion.button>

                            <motion.p
                                className="tree-instruction"
                                animate={{ y: [0, -5, 0], opacity: [0.7, 1, 0.7] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                ✧ tap the tree to begin ✧
                            </motion.p>
                        </motion.div>

                        <motion.div
                            className="welcome-stamp"
                            initial={{ opacity: 0, rotate: -18, scale: 0.7 }}
                            animate={{ opacity: 1, rotate: 8, scale: 1 }}
                            transition={{ delay: 0.8, type: 'spring' }}
                        >
                            <span>{surprises.length}</span>
                            <small>DAYS OF<br />CHRISTMAS</small>
                            <i>✳</i>
                        </motion.div>
                    </motion.section>
                ) : (
                    /* SECOND PAGE: ADVENT TOWNHOUSE */
                    <motion.section
                        key="calendar"
                        className="calendar-section"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        transition={{ duration: 0.6 }}
                    >
                        <button
                            className="back-welcome"
                            onClick={() => setShowCalendar(false)}
                        >
                            <ArrowLeft size={15} />
                            Back to welcome
                        </button>

                        <div className="section-heading">
                            <div>
                                <p className="eyebrow">YOUR LITTLE ADVENT WORLD</p>
                                <h2>Open a little <em>happiness.</em></h2>
                            </div>

                            <div className="progress-wrap">
                                <div className="progress-copy">
                                    <span>YOUR CHRISTMAS MAGIC</span>
                                    <strong>{opened.length}<small>/{surprises.length}</small></strong>
                                </div>

                                <div className="progress-track">
                                    <motion.div
                                        className="progress-fill"
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 0.7, ease: 'easeOut' }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="house">
                            <div className="roof">
                                <div className="roof-snow roof-snow-back" />
                                <div className="roof-top">
                                    <span>✦　✧　✦</span>
                                    <b>A HOUSE FULL OF TREATS</b>
                                    <small>open a window, find a little joy</small>
                                </div>
                                <div className="roof-snow roof-snow-front" />
                            </div>

                            <div className="house-facade">
                                <div className="garland">
                                    <span>✳</span>　·　✧　·　<span>✳</span>　·　✧　·　<span>✳</span>
                                </div>

                                <div className="doors-grid">
                                    {surprises.map(item => (
                                        <CalendarDoor
                                            key={item.day}
                                            item={item}
                                            opened={opened.includes(item.day)}
                                            locked={!canOpen(item.day)}
                                            onClick={() => openDay(item)}
                                        />
                                    ))}
                                </div>

                                <div className="house-base">
                                    <span>❄</span>
                                    <span>♡</span>
                                    <span>✧</span>
                                    <span>❄</span>
                                </div>
                            </div>
                        </div>

                        <p className="calendar-hint">
                            <Sparkles size={14} />
                            Choose a window to discover what’s waiting inside
                            <Sparkles size={14} />
                        </p>

                        {settings.testMode && (
                            <p className="test-note">
                                PREVIEW MODE IS ON · All 22 doors are available while you build.
                            </p>
                        )}
                    </motion.section>
                )}
            </AnimatePresence>

            <footer className="footer">
                <span>✳</span>
                <p />
                <small>MADE WITH LOVE · DECEMBER {settings.year}</small>
            </footer>

            <AnimatePresence>
                {active && (
                    <SurpriseModal
                        item={active}
                        onClose={() => setActive(null)}
                    />
                )}
            </AnimatePresence>
        </main>
    )
}
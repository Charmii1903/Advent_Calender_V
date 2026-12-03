// import { motion } from 'framer-motion'
// import { LockKeyhole, Sparkles } from 'lucide-react'

// export default function CalendarDoor({item,opened,locked,onClick}) {
//   return <motion.button className={`door ${opened?'is-opened':''} ${locked?'is-locked':''}`}
//     onClick={onClick} whileHover={!locked?{y:-7,scale:1.035}:{}}
//     whileTap={!locked?{scale:.96}:{}}
//     initial={{opacity:0,y:24}} animate={{opacity:1,y:0}}
//     transition={{delay:item.day*.025,duration:.55,ease:[.2,.75,.2,1]}}
//     aria-label={`Day ${item.day}: ${item.title}${locked?', locked':''}`}>
//     <span className="door-number">{String(item.day).padStart(2,'0')}</span>
//     <span className={`window-frame window-style-${item.day%5}`}>
//       <span className="window-glass">
//         <span className="window-cross vertical"/><span className="window-cross horizontal"/>
//         {opened&&<span className="warm-glow"/>}
//         {locked&&<LockKeyhole size={15} className="lock-icon"/>}
//         {!locked&&!opened&&<Sparkles size={15} className="door-sparkle"/>}
//       </span>
//     </span>
//     <span className="door-label">{opened?'opened':locked?'soon':'open me'}</span>
//     {item.day%5===0&&<span className="tiny-bow">✦</span>}
//   </motion.button>
// }

import { motion } from 'framer-motion'
import { LockKeyhole, Sparkles } from 'lucide-react'
import { cloudinaryImages } from '../data/cloudinaryImages'

export default function CalendarDoor({ item, opened, locked, onClick }) {
  return (
    <motion.button
      className={`door ${opened ? 'is-opened' : ''} ${locked ? 'is-locked' : ''}`}
      onClick={onClick}
      whileHover={!locked ? { y: -7, scale: 1.035 } : {}}
      whileTap={!locked ? { scale: 0.96 } : {}}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: item.day * 0.025,
        duration: 0.55,
        ease: [0.2, 0.75, 0.2, 1],
      }}
      aria-label={`Day ${item.day}: ${item.title}${locked ? ', locked' : ''}`}
    >
      <span className="door-number">
        {String(item.day).padStart(2, '0')}
      </span>

      <span className="garden-door-frame">
        {/* Warm light behind the doors */}
        <span className="garden-door-glow" />

        {/* Wooden double doors */}
        <span className="garden-door-panels">
          <span className="garden-door-leaf garden-door-left">
            <span className="wood-detail wood-detail-one" />
            <span className="wood-detail wood-detail-two" />
            <span className="wood-detail wood-detail-three" />
            <span className="door-hinge hinge-top" />
            <span className="door-hinge hinge-bottom" />
            <span className="door-handle handle-left" />
          </span>

          <span className="garden-door-leaf garden-door-right">
            <span className="wood-detail wood-detail-one" />
            <span className="wood-detail wood-detail-two" />
            <span className="wood-detail wood-detail-three" />
            <span className="door-hinge hinge-top" />
            <span className="door-hinge hinge-bottom" />
            <span className="door-handle handle-right" />
          </span>
        </span>

        {/* Floral decoration */}
        <span className="door-florals">
          <img  src={cloudinaryImages.door} alt="" />
        </span>

        {/* Lock and sparkle */}
        {locked && (
          <LockKeyhole size={15} className="lock-icon" />
        )}

        {!locked && !opened && (
          <Sparkles size={17} className="door-sparkle" />
        )}
      </span>

      <span className="door-label">
        {opened ? 'opened' : locked ? 'soon' : 'open me'}
      </span>

      {item.day % 5 === 0 && (
        <span className="tiny-bow">✦</span>
      )}
    </motion.button>
  )
}
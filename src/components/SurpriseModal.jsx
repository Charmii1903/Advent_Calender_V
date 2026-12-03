// import { useEffect } from 'react'
// import { motion } from 'framer-motion'
// import { X, Heart } from 'lucide-react'
// import SurpriseContent from './SurpriseContent'

// export default function SurpriseModal({item,onClose}) {
//   useEffect(()=>{
//     const handle=e=>{if(e.key==='Escape')onClose()}
//     window.addEventListener('keydown',handle)
//     return ()=>window.removeEventListener('keydown',handle)
//   },[onClose])
//   return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
//     <motion.section className="surprise-modal" role="dialog" aria-modal="true" aria-label={item.title}
//       initial={{opacity:0,y:35,scale:.92,rotateX:8}} animate={{opacity:1,y:0,scale:1,rotateX:0}}
//       exit={{opacity:0,y:20,scale:.96}} transition={{type:'spring',damping:23,stiffness:220}}
//       onClick={e=>e.stopPropagation()}>
//       <button className="modal-close" onClick={onClose} aria-label="Close"><X size={19}/></button>
//       <div className="modal-ornament">✳　✧　✳</div>
//       <p className="eyebrow">A LITTLE GIFT FOR YOU · DAY {String(item.day).padStart(2,'0')}</p>
//       <h2>{item.title}</h2><p className="modal-subtitle">{item.subtitle}</p>
//       <SurpriseContent item={item}/>
//       <p className="modal-footer">made with a little extra love <Heart size={12} fill="currentColor"/></p>
//     </motion.section>
//   </motion.div>
// }



import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, Heart } from 'lucide-react'
import SurpriseContent from './SurpriseContent'
import { cloudinaryImages } from '../data/cloudinaryImages'

const stickers = [
  { className: 'sticker-star' },
  { className: 'sticker-candy' },
  { className: 'sticker-snow' },
  { className: 'sticker-ornament' },
]

export default function SurpriseModal({ item, onClose }) {
  useEffect(() => {
    const handle = e => {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [onClose])

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.section
        className="surprise-modal"
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        initial={{ opacity: 0, y: 35, scale: .92, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        exit={{ opacity: 0, y: 20, scale: .96 }}
        transition={{ type: 'spring', damping: 23, stiffness: 220 }}
        onClick={e => e.stopPropagation()}
      >

        {/* CHRISTMAS STICKER DECORATIONS */}
        <div className="modal-stickers">
          {stickers.map((sticker, i) => (
            <motion.img
              key={sticker.className}
              src={cloudinaryImages.decorations[i]}
              alt=""
              aria-hidden="true"
              className={`modal-sticker ${sticker.className}`}
              initial={{ opacity: 0, scale: 0, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                delay: .15 + i * .08,
                type: 'spring',
                stiffness: 180,
                damping: 12
              }}
            />
          ))}
        </div>

        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={19} />
        </button>

        <p className="eyebrow">
          A LITTLE GIFT FOR YOU · DAY {String(item.day).padStart(2, '0')}
        </p>

        <h2>{item.title}</h2>

        <p className="modal-subtitle">{item.subtitle}</p>

        <SurpriseContent item={item} />

        <p className="modal-footer">
          made with a little extra love <Heart size={12} fill="currentColor" />
        </p>

      </motion.section>
    </motion.div>
  )
}

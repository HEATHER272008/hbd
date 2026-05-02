import { motion } from "framer-motion";
import { Particles } from "../Particles";
import { CherryAccents } from "../CherryAccents";
import m1 from "@/assets/memory-1.jpg";
import m2 from "@/assets/memory-2.jpg";
import m3 from "@/assets/memory-3.jpg";
import m6 from "@/assets/memory-6.jpg";

const polaroids = [
  { src: m1, rot: -8, caption: "you, glowing" },
  { src: m2, rot: 5, caption: "us, laughing" },
  { src: m3, rot: -4, caption: "sparkler nights" },
  { src: m6, rot: 7, caption: "wishes" },
];

export function LetterScene() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-20">
      <Particles variant="gold" count={15} />
      <CherryAccents
        placements={[
          { top: "8%", right: "5%", size: 42, rotate: 18, delay: 0.5, variant: "rose", opacity: 0.45 },
          { bottom: "12%", left: "4%", size: 46, rotate: -14, delay: 0.9, variant: "rose", opacity: 0.5 },
        ]}
      />

      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="grid w-full max-w-6xl gap-12 md:grid-cols-2 md:gap-16"
      >
        {/* Left: polaroids */}
        <div className="relative grid grid-cols-2 gap-6 place-self-center">
          {polaroids.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: p.rot }}
              transition={{ delay: 0.4 + i * 0.15, type: "spring", stiffness: 80 }}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
              className="rounded-sm bg-[oklch(0.95_0.02_80)] p-2 pb-8 shadow-2xl"
              style={{ boxShadow: "0 20px 40px -10px oklch(0 0 0 / 60%)" }}
            >
              <img
                src={p.src}
                alt={p.caption}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <p className="mt-2 text-center font-script text-sm text-[oklch(0.3_0.05_30)]">
                {p.caption}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Right: letter */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="glass-dark relative rounded-2xl p-8 md:p-12 glow-gold"
        >
          <p className="font-script text-3xl text-gold">Dear Angela,</p>

          <div className="mt-6 space-y-4 font-display text-lg leading-relaxed text-gold-soft/95">
            <p>
              Hi twin,
            </p>
            <p>
              You’re not my little sister anymore. You’ve really grown up already but don’t forget I’m still taller blee.

It honestly feels a bit unreal that you’re already 18. I’m really happy for you and proud of you. I’m lucky to have you as my friend and I’ll always be thankful for all the memories we’ve shared. From random moments to the ones we will never forget, everything means a lot to me.

Also, thank you for always buying me food. You know that’s one of the reasons you’re my favorite. I really appreciate it.

But seriously, stop being such a slow replier hahaha.
            </p>
            <p>
              And yes, I like your BFF. Your BFF is beautiful, not gonna lie. Can you reto me to her? Hehe

Just remember, this is your twin brother who will always be here for you every day, every afternoon, and every night. No matter what happens, you’ve got me.

I hope this new chapter of your life goes well. Stay kind, stay true to yourself, and enjoy every moment. You deserve all the happiness coming your way.
            </p>
            <p>
              Happy 18th birthday, Angela
            </p>
          </div>

          <p className="mt-8 font-script text-2xl text-gold">
            Your Twin,
            <br />
            <span className="text-3xl">— Mark</span>
          </p>

          <div className="mt-6 text-xs tracking-[0.3em] text-gold/50">
            MAY 03 · 2026
          </div>
        </motion.div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="mt-12 text-sm tracking-widest text-gold/60"
      >
        keep going — there's more ✨
      </motion.p>
    </div>
  );
}

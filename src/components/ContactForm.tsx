import { motion } from 'framer-motion'
import { type FormEvent, useState } from 'react'
import { profile } from '../data/portfolio'
import { fadeUpItem, staggerContainer } from '../lib/motion'

type FormState = 'idle' | 'sending' | 'success' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<FormState>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')
    const form = e.currentTarget
    const data = new FormData(form)
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY
    try {
      if (accessKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: accessKey, name: data.get('name'), email: data.get('email'), subject: data.get('subject'), message: data.get('message'), from_name: profile.name }),
        })
        const json = (await res.json()) as { success?: boolean; message?: string }
        if (!json.success) throw new Error(json.message || 'Submission failed')
      } else {
        const subject = encodeURIComponent(String(data.get('subject') || 'Portfolio inquiry'))
        const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`)
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      }
      setStatus('success')
      form.reset()
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please email directly.')
    }
  }

  return (
    <div className="card" style={{ padding: '2rem', background: '#fff', position: 'relative', overflow: 'hidden' }}>
      {/* Top stripe */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #4f46e5, #0d9488)', borderRadius: '14px 14px 0 0' }} />

      <motion.form
        onSubmit={handleSubmit}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer(0, 0.07)}
        style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}
      >
        <motion.div variants={fadeUpItem}>
          <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--c-text-primary)', fontFamily: 'Playfair Display, serif' }}>
            Send a Message
          </h3>
          <p style={{ marginTop: '0.3rem', fontSize: '0.875rem', color: 'var(--c-text-secondary)' }}>
            I'll get back to you within 24 hours.
          </p>
        </motion.div>

        <motion.div variants={fadeUpItem} style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
          <label>
            <span className="form-label">Full Name</span>
            <input type="text" name="name" required placeholder="Your name" className="form-input" />
          </label>
          <label>
            <span className="form-label">Email Address</span>
            <input type="email" name="email" required placeholder="you@company.com" className="form-input" />
          </label>
        </motion.div>

        <motion.label variants={fadeUpItem}>
          <span className="form-label">Subject</span>
          <input type="text" name="subject" required placeholder="SEO audit, job opportunity…" className="form-input" style={{ marginTop: 0 }} />
        </motion.label>

        <motion.label variants={fadeUpItem}>
          <span className="form-label">Message</span>
          <textarea name="message" required rows={5} placeholder="Tell me about your project or role…" className="form-input" style={{ resize: 'vertical', minHeight: 120 }} />
        </motion.label>

        {status === 'success' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            style={{ padding: '0.875rem 1.125rem', borderRadius: 9, background: 'var(--c-green-bg)', border: '1px solid var(--c-green-border)', color: 'var(--c-green)', fontSize: '0.9rem', fontWeight: 600 }}>
            ✅ Message sent! I'll reply within 24 hours.
          </motion.div>
        )}

        {status === 'error' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            style={{ padding: '0.875rem 1.125rem', borderRadius: 9, background: 'var(--c-red-bg)', border: '1px solid var(--c-red-border)', color: 'var(--c-red)', fontSize: '0.9rem' }}>
            {errorMsg}
          </motion.div>
        )}

        <motion.div variants={fadeUpItem}>
          <motion.button
            type="submit"
            disabled={status === 'sending'}
            className="btn-primary"
            style={{ width: '100%', opacity: status === 'sending' ? 0.7 : 1 }}
            whileHover={status !== 'sending' ? { scale: 1.02 } : {}}
            whileTap={{ scale: 0.98 }}
          >
            {status === 'sending' ? (
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <span style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} />
                Sending…
              </span>
            ) : 'Send Message →'}
          </motion.button>
        </motion.div>
      </motion.form>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

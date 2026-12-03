import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { Button } from '../ui/Button'
import { PROGRAM_OPTIONS, SITE } from '../../data/site'

type FormState = {
  childName: string
  parentName: string
  phone: string
  email: string
  program: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const initial: FormState = {
  childName: '',
  parentName: '',
  phone: '',
  email: '',
  program: '',
  message: '',
}

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {}
  if (!values.childName.trim()) errors.childName = "Please enter your child's name."
  if (!values.parentName.trim()) errors.parentName = "Please enter the parent's name."
  if (!values.phone.trim()) errors.phone = 'Please enter a phone number.'
  else if (!/^\+?[\d\s-]{10,15}$/.test(values.phone.trim()))
    errors.phone = 'Enter a valid phone number.'
  if (!values.email.trim()) errors.email = 'Please enter your email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Enter a valid email address.'
  if (!values.program) errors.program = 'Please select a preferred program.'
  return errors
}

export function AdmissionForm() {
  const [values, setValues] = useState<FormState>(initial)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSubmitted(true)
  }

  function field(
    id: keyof FormState,
    label: string,
    options?: { type?: string; required?: boolean },
  ) {
    const err = errors[id]
    return (
      <motion.label
        className="block"
        animate={err ? { x: [0, -4, 4, 0] } : {}}
        transition={{ duration: 0.35 }}
      >
        <span className="mb-1.5 block text-sm font-semibold text-plum">{label}</span>
        {id === 'program' ? (
          <select
            id={id}
            value={values.program}
            onChange={(e) => setValues((v) => ({ ...v, program: e.target.value }))}
            className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-pink focus:ring-2 focus:ring-brand-pink/20 ${
              err ? 'border-red-400' : 'border-plum/10'
            }`}
          >
            <option value="">Select a program</option>
            {PROGRAM_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        ) : id === 'message' ? (
          <textarea
            id={id}
            rows={4}
            value={values.message}
            onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
            className="w-full resize-none rounded-2xl border border-plum/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-pink focus:ring-2 focus:ring-brand-pink/20"
            placeholder="Tell us about your child or preferred visit time (optional)"
          />
        ) : (
          <input
            id={id}
            type={options?.type ?? 'text'}
            value={values[id]}
            onChange={(e) => setValues((v) => ({ ...v, [id]: e.target.value }))}
            className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-pink focus:ring-2 focus:ring-brand-pink/20 ${
              err ? 'border-red-400' : 'border-plum/10'
            }`}
          />
        )}
        {err && <span className="mt-1 block text-xs font-medium text-red-500">{err}</span>}
      </motion.label>
    )
  }

  return (
    <motion.div
      id="admission"
      className="scroll-mt-28 rounded-[2rem] bg-white p-6 shadow-2xl shadow-plum/10 ring-1 ring-plum/5 md:p-10"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2 className="font-display text-2xl font-bold text-plum md:text-3xl">
        Admission enquiry
      </h2>
      <p className="mt-2 text-sm text-muted">
        Share your details and we&apos;ll respond by phone, WhatsApp, or email. You can also reach
        us directly at {SITE.email}.
      </p>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 flex flex-col items-center gap-3 rounded-3xl bg-sky/25 py-12 text-center"
          >
            <CheckCircle2 className="h-12 w-12 text-sky-deep" />
            <p className="font-display text-xl font-bold text-plum">Thank you!</p>
            <p className="max-w-sm text-sm text-muted">
              For an immediate response, call {SITE.phone} or message us on WhatsApp.
            </p>
            <Button
              variant="secondary"
              onClick={() => {
                setSubmitted(false)
                setValues(initial)
              }}
            >
              Submit another enquiry
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="mt-8 grid gap-5 md:grid-cols-2"
            noValidate
          >
            {field('childName', "Child's name")}
            {field('parentName', "Parent's name")}
            {field('phone', 'Phone number', { type: 'tel' })}
            {field('email', 'Email address', { type: 'email' })}
            <div className="md:col-span-2">{field('program', 'Preferred program')}</div>
            <div className="md:col-span-2">{field('message', 'Message')}</div>
            <div className="md:col-span-2">
              <Button type="submit" className="w-full md:w-auto">
                Submit enquiry
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
"use client"

import { useCallback, useState } from "react"
import type { z } from "zod"

/** Hook form ringan berbasis zod: nilai, error per field, touched, submit.
 *
 *  const f = useForm({ schema, initial: { email: "" }, onSubmit: async (v) => {…} })
 *  <Input {...f.field("email")} label="Email" />
 *  <form onSubmit={f.handleSubmit}> */
export function useForm<S extends z.ZodTypeAny>({
  schema,
  initial,
  onSubmit,
}: {
  schema: S
  initial: z.input<S>
  onSubmit: (values: z.output<S>) => void | Promise<void>
}) {
  type In = z.input<S>
  const [values, setValues] = useState<In>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof In & string, string>>>({})
  const [touched, setTouched] = useState<Partial<Record<keyof In & string, boolean>>>({})
  const [submitting, setSubmitting] = useState(false)

  const validate = useCallback(
    (v: In) => {
      const r = schema.safeParse(v)
      if (r.success) {
        setErrors({})
        return r.data as z.output<S>
      }
      const next: Partial<Record<keyof In & string, string>> = {}
      for (const issue of r.error.issues) {
        const k = String(issue.path[0]) as keyof In & string
        if (!next[k]) next[k] = issue.message
      }
      setErrors(next)
      return null
    },
    [schema],
  )

  const setValue = useCallback(
    <K extends keyof In & string>(key: K, val: In[K]) => {
      setValues((s) => {
        const n = { ...(s as Record<string, unknown>), [key]: val } as In
        if (touched[key]) validate(n)
        return n
      })
    },
    [touched, validate],
  )

  const blur = useCallback(
    (key: keyof In & string) => {
      setTouched((t) => ({ ...t, [key]: true }))
      validate(values)
    },
    [values, validate],
  )

  /** Props siap tempel ke Input/Select/Textarea. */
  const field = <K extends keyof In & string>(key: K) => ({
    name: key,
    value: (values[key] ?? "") as In[K],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setValue(key, (e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value) as In[K]),
    onBlur: () => blur(key),
    error: touched[key] ? errors[key] : undefined,
  })

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    setTouched(Object.fromEntries(Object.keys(values as object).map((k) => [k, true])) as typeof touched)
    const data = validate(values)
    if (!data) return
    setSubmitting(true)
    try {
      await onSubmit(data)
    } finally {
      setSubmitting(false)
    }
  }

  const reset = () => {
    setValues(initial)
    setErrors({})
    setTouched({})
  }
  const isValid = schema.safeParse(values).success

  return { values, errors, touched, submitting, isValid, setValue, field, blur, handleSubmit, reset }
}

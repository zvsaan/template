"use client"

import { useState, type ReactNode } from "react"
import { GripVertical, Plus } from "lucide-react"

import { cn } from "@/lib/cn"
import { Avatar, AvatarGroup } from "../avatar"
import { Badge, type BadgeTone } from "../badge"

export interface KanbanCard {
  id: string
  title: string
  description?: string
  tag?: { label: string; tone?: BadgeTone }
  assignees?: string[]
  due?: string
  priority?: "low" | "medium" | "high"
}
export interface KanbanColumn {
  id: string
  title: string
  tone?: BadgeTone
  cards: KanbanCard[]
}

export interface KanbanBoardProps {
  columns: KanbanColumn[]
  onChange?: (cols: KanbanColumn[]) => void
  onAdd?: (columnId: string) => void
  onCardClick?: (card: KanbanCard) => void
  renderCard?: (card: KanbanCard) => ReactNode
  className?: string
}

const prio: Record<NonNullable<KanbanCard["priority"]>, string> = {
  low: "bg-success-500",
  medium: "bg-warning-500",
  high: "bg-danger-500",
}

/** Papan Kanban dengan drag & drop (HTML5, tanpa dependensi). */
export function KanbanBoard({ columns, onChange, onAdd, onCardClick, renderCard, className }: KanbanBoardProps) {
  const [drag, setDrag] = useState<{ card: string; from: string } | null>(null)
  const [over, setOver] = useState<string | null>(null)

  const move = (toCol: string, beforeId?: string) => {
    if (!drag) return
    const cols = columns.map((c) => ({ ...c, cards: [...c.cards] }))
    const from = cols.find((c) => c.id === drag.from)!
    const to = cols.find((c) => c.id === toCol)!
    const idx = from.cards.findIndex((k) => k.id === drag.card)
    const [card] = from.cards.splice(idx, 1)
    const at = beforeId ? to.cards.findIndex((k) => k.id === beforeId) : -1
    if (at >= 0) to.cards.splice(at, 0, card)
    else to.cards.push(card)
    onChange?.(cols)
    setDrag(null)
    setOver(null)
  }

  return (
    <div className={cn("flex gap-4 overflow-x-auto pb-2", className)}>
      {columns.map((col) => (
        <section
          key={col.id}
          onDragOver={(e) => {
            e.preventDefault()
            setOver(col.id)
          }}
          onDragLeave={() => setOver(null)}
          onDrop={() => move(col.id)}
          className={cn(
            "flex w-72 shrink-0 flex-col rounded-[var(--radius-card)] bg-surface-2/60 p-3 transition-colors",
            over === col.id && "bg-primary-50 ring-2 ring-primary-300 dark:bg-primary-500/10",
          )}
        >
          <header className="mb-3 flex items-center justify-between px-1">
            <h3 className="flex items-center gap-2 text-sm font-bold">
              <Badge tone={col.tone ?? "neutral"} dot size="sm">
                {col.title}
              </Badge>
              <span className="text-xs text-fg-3">{col.cards.length}</span>
            </h3>
            {onAdd && (
              <button
                onClick={() => onAdd(col.id)}
                aria-label="Tambah"
                className="rounded-full p-1 text-fg-3 hover:bg-surface hover:text-fg"
              >
                <Plus className="size-4" />
              </button>
            )}
          </header>
          <ul className="flex min-h-16 flex-1 flex-col gap-2">
            {col.cards.map((card) => (
              <li
                key={card.id}
                draggable
                onDragStart={() => setDrag({ card: card.id, from: col.id })}
                onDragEnd={() => {
                  setDrag(null)
                  setOver(null)
                }}
                onDragOver={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setOver(col.id)
                }}
                onDrop={(e) => {
                  e.stopPropagation()
                  move(col.id, card.id)
                }}
                onClick={() => onCardClick?.(card)}
                className={cn(
                  "group cursor-grab rounded-2xl bg-surface p-3.5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card active:cursor-grabbing",
                  drag?.card === card.id && "opacity-40",
                )}
              >
                {renderCard ? (
                  renderCard(card)
                ) : (
                  <>
                    <div className="flex items-start gap-2">
                      {card.priority && (
                        <span
                          className={cn("mt-1.5 size-2 shrink-0 rounded-full", prio[card.priority])}
                          title={card.priority}
                        />
                      )}
                      <p className="flex-1 text-sm font-semibold leading-snug">{card.title}</p>
                      <GripVertical className="size-4 shrink-0 text-fg-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    {card.description && <p className="mt-1 line-clamp-2 text-xs text-fg-3">{card.description}</p>}
                    {(card.tag || card.assignees || card.due) && (
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2">
                          {card.tag && (
                            <Badge size="sm" tone={card.tag.tone ?? "primary"}>
                              {card.tag.label}
                            </Badge>
                          )}
                          {card.due && <span className="text-[11px] text-fg-3">{card.due}</span>}
                        </span>
                        {card.assignees &&
                          (card.assignees.length > 1 ? (
                            <AvatarGroup people={card.assignees.map((n) => ({ name: n }))} max={3} size="xs" />
                          ) : (
                            <Avatar name={card.assignees[0]} size="xs" />
                          ))}
                      </div>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

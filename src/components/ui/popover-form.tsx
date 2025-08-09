"use client"

import * as React from "react"
// import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CheckIcon } from "@radix-ui/react-icons"

export type FormState = "idle" | "loading" | "success"

export function PopoverForm({
  open,
  setOpen,
  title,
  width,
  height,
  showCloseButton = true,
  showSuccess = false,
  openChild,
  successChild,
}: {
  open: boolean
  setOpen: (open: boolean) => void
  title?: string
  width?: string
  height?: string
  showCloseButton?: boolean
  showSuccess?: boolean
  openChild: React.ReactNode
  successChild: React.ReactNode
}) {
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline">Click Here</Button>
      </PopoverTrigger>
      <PopoverContent
        style={{ width, height }}
        className="rounded-xl bg-white dark:bg-neutral-900 p-0 shadow-xl border border-neutral-200 dark:border-neutral-800"
        side="top"
        align="center"
      >
        {showSuccess ? successChild : (
          <div className="flex flex-col w-full h-full">
            {title && <h3 className="px-4 pt-4 text-lg font-semibold">{title}</h3>}
            {showCloseButton && (
              <button
                className="absolute top-2 right-2 text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                onClick={() => setOpen(false)}
              >
                ×
              </button>
            )}
            {openChild}
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}

export function PopoverFormButton({ loading }: { loading: boolean }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={cn(
        "ml-auto inline-flex h-8 items-center justify-center rounded-md bg-neutral-900 px-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700 disabled:opacity-50"
      )}
    >
      {loading ? "Sending..." : "Submit"}
    </button>
  )
}

export function PopoverFormSuccess({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4 text-center">
      <CheckIcon className="mb-2 h-6 w-6 text-green-500" />
      <h4 className="text-lg font-semibold">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}

"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui" // O de '@radix-ui/react-progress' según tu instalación

import { cn } from "@/lib/utils"

// 1. Extendemos el tipo nativo para aceptar la propiedad custom de TypeScript
interface ProgressProps extends React.ComponentProps<typeof ProgressPrimitive.Root> {
  showLabel?: boolean // <-- Declaramos la prop opcional
}

function Progress({
  className,
  value,
  showLabel, // <--- 2. Capturamos la propiedad aquí para sacarla de ...props
  ...props
}: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-muted",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="h-full w-full flex-1 bg-primary transition-all duration-300"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
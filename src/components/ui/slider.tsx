import * as React from "react"
import { cn } from "@/lib/utils"

export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue'> {
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
}

const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ className, value, defaultValue, min = 0, max = 100, step = 1, onValueChange, ...props }, ref) => {
    const defaultVal = defaultValue ? defaultValue[0] : min;
    const currentVal = value ? value[0] : defaultVal;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onValueChange?.([parseFloat(e.target.value)]);
    };

    return (
      <div className={cn("relative flex w-full touch-none items-center pt-2", className)}>
        <input
          type="range"
          ref={ref}
          min={min}
          max={max}
          step={step}
          value={currentVal}
          onChange={handleChange}
          style={{
            background: `linear-gradient(to right, #ff6a2a ${((Number(currentVal) - Number(min)) / (Number(max) - Number(min))) * 100}%, rgba(90, 65, 56, 0.3) ${((Number(currentVal) - Number(min)) / (Number(max) - Number(min))) * 100}%)`,
          }}
          className="w-full h-2 rounded-full appearance-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6a2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151311] 
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-[#e8e1dd] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-[0_0_15px_rgba(255,106,42,0.8)] [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-[#ff6a2a] [&::-webkit-slider-thumb]:transition-transform hover:[&::-webkit-slider-thumb]:scale-110 active:[&::-webkit-slider-thumb]:scale-95
          [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:bg-[#e8e1dd] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:shadow-[0_0_15px_rgba(255,106,42,0.8)] [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-[#ff6a2a] [&::-moz-range-thumb]:transition-transform hover:[&::-moz-range-thumb]:scale-110 active:[&::-moz-range-thumb]:scale-95 transition-all"
          {...props}
        />
      </div>
    )
  }
)
Slider.displayName = "Slider"

export { Slider }

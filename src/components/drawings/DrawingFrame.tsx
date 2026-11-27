import { colors } from "@/constants/colors"
import { ReactNode } from "react"
import Svg, { G } from "react-native-svg"

type Props = {
  size: number
  children: ReactNode
}

// The shared canvas of every drawing: a 96 x 96 grid and one round brown outline.
// Shapes inside only set their fill.
export const DrawingFrame = ({ size, children }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 96 96">
    <G stroke={colors.ink} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none">
      {children}
    </G>
  </Svg>
)

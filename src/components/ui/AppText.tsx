import { Text, TextProps } from "react-native"

type Weight = "medium" | "bold" | "black"

type Props = TextProps & {
  weight?: Weight
  // A number: it uses the number font (wide digits, slashed zero), where every digit takes the same width
  tabular?: boolean
  className?: string
}

const WEIGHT_CLASS: Record<Weight, string> = {
  medium: "font-app",
  bold: "font-app-bold",
  black: "font-app-black",
}

const NUMBER_CLASS: Record<Weight, string> = {
  medium: "font-num",
  bold: "font-num",
  black: "font-num-black",
}

// NativeWind applies classes in stylesheet order, not className order, so a default is only added
// when the caller did not set that property
const HAS_SIZE = /(^|\s)text-(\[\d|xs\b|sm\b|base\b|lg\b|\d?xl\b)/
const HAS_COLOR = /(^|\s)text-(white|black|ink|leaf|sun|grape|tomato|danger|line|surface|ground|sunk)/

const TABULAR = { fontVariant: ["tabular-nums" as const] }

// Text follows the phone's text size setting up to a limit, so it never outgrows its box.
// Small text can grow to about 28, big text grows by a fifth. Pass `maxFontSizeMultiplier` for another limit.
const SIZE = /(?:^|\s)text-\[(\d+)px\]/
// The size of a text with no size class, the same as the "text-[15px]" default below
const DEFAULT_SIZE = 15
const LARGEST_SIZE = 28
const LEAST_GROWTH = 1.2

// Every text in the app goes through this, so it always uses the app fonts (Gabarito, and Martian Mono for numbers)
export const AppText = ({ weight = "medium", tabular = false, className = "", style, ...props }: Props) => {
  const size = Number(SIZE.exec(className)?.[1] ?? DEFAULT_SIZE)
  const classes = [
    tabular ? NUMBER_CLASS[weight] : WEIGHT_CLASS[weight],
    HAS_SIZE.test(className) ? "" : "text-[15px]",
    HAS_COLOR.test(className) ? "" : "text-ink",
    className,
  ]

  return (
    <Text
      maxFontSizeMultiplier={Math.max(LEAST_GROWTH, LARGEST_SIZE / size)}
      className={classes.filter(Boolean).join(" ")}
      style={tabular ? [TABULAR, style] : style}
      {...props}
    />
  )
}

import { AppText } from "@/components/ui/AppText"
import { Button } from "@/components/ui/Button"
import { Chip } from "@/components/ui/Chip"
import { colors } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { useState } from "react"
import { Pressable, TextInput, View } from "react-native"

type Props = {
  // Points multiplier of the running promotion, 1 when there is none
  multiplier: number
  isPending: boolean
  // The amount the owner picked, before any multiplier
  onSubmit: (amount: number) => void
}

const QUICK_AMOUNTS = [5, 10, 25, 50]
const START_AMOUNT = 10
const MAX_AMOUNT = 9999

const MULTIPLIER_NAMES: Record<number, { chip: string; word: string }> = {
  2: { chip: "Double", word: "doubled" },
  3: { chip: "Triple", word: "tripled" },
}

const pointsWord = (amount: number) => (amount === 1 ? "point" : "points")

const ROUND_BUTTON =
  "h-[52px] w-[52px] items-center justify-center rounded-full border-[1.5px] border-line-2 bg-surface active:opacity-60"

// The add points control of the owner's customer screen: a big number to type or step,
// four quick amounts, and the main button. It stays on the screen, so adding points is one tap.
export const PointsEntry = ({ multiplier, isPending, onSubmit }: Props) => {
  const [text, setText] = useState(String(START_AMOUNT))

  const typed = Number.parseInt(text, 10)
  const amount = Number.isNaN(typed) || typed < 1 ? null : typed
  const boost = multiplier > 1 ? MULTIPLIER_NAMES[multiplier] : undefined
  const total = amount === null ? null : amount * multiplier

  const setAmount = (next: number) => setText(String(Math.min(MAX_AMOUNT, Math.max(1, next))))

  return (
    <View className="mx-4 pt-4">
      <AppText weight="bold" className="text-center text-[16px]">
        Points to add
      </AppText>

      <View className="mt-2 flex-row items-center justify-center gap-4">
        <Pressable
          onPress={() => setAmount((amount ?? 1) - 1)}
          disabled={amount === null || amount <= 1}
          accessibilityRole="button"
          accessibilityLabel="One point less"
          className={ROUND_BUTTON}
        >
          <Ionicons name="remove" size={24} color={amount === null || amount <= 1 ? colors.ink3 : colors.ink} />
        </Pressable>
        <View className="min-w-[132px] items-center border-b-[3px] border-ink pb-[2px]">
          <TextInput
            value={text}
            onChangeText={(next) => setText(next.replace(/[^0-9]/g, "").slice(0, 4))}
            onBlur={() => amount === null && setAmount(START_AMOUNT)}
            keyboardType="number-pad"
            returnKeyType="done"
            selectTextOnFocus
            maxLength={4}
            maxFontSizeMultiplier={1.2}
            accessibilityLabel="Points to add"
            className="min-w-[132px] p-0 text-center font-num-black text-[40px] leading-[48px] text-ink"
          />
        </View>
        <Pressable
          onPress={() => setAmount((amount ?? 0) + 1)}
          disabled={amount !== null && amount >= MAX_AMOUNT}
          accessibilityRole="button"
          accessibilityLabel="One point more"
          className={ROUND_BUTTON}
        >
          <Ionicons name="add" size={24} color={colors.ink} />
        </Pressable>
      </View>

      <View className="mt-4 flex-row gap-2">
        {QUICK_AMOUNTS.map((quick) => {
          const selected = quick === amount

          return (
            <Pressable
              key={quick}
              onPress={() => setAmount(quick)}
              accessibilityRole="button"
              accessibilityLabel={`${quick} points`}
              accessibilityState={{ selected }}
              className={`h-12 flex-1 items-center justify-center rounded-full active:opacity-70 ${
                selected ? "bg-ink" : "border-[1.5px] border-line-2 bg-surface"
              }`}
            >
              <AppText weight="bold" tabular className={`text-[15px] ${selected ? "text-white" : "text-ink"}`}>
                {quick}
              </AppText>
            </Pressable>
          )
        })}
      </View>

      {boost && amount !== null && (
        <View className="mt-3 flex-row items-center justify-center gap-2">
          <Chip label={boost.chip} tone="sun" icon="flash-outline" />
          <AppText className="shrink text-ink-2">
            {amount} {boost.word} today
          </AppText>
        </View>
      )}

      <View className="mt-4">
        <Button
          title={total === null ? "Add points" : `Add ${total} ${pointsWord(total)}`}
          onPress={() => amount !== null && onSubmit(amount)}
          disabled={amount === null}
          isLoading={isPending}
        />
      </View>
    </View>
  )
}

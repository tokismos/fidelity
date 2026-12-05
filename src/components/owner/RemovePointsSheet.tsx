import { AmountPicker } from "@/components/ui/AmountPicker"
import { AppText } from "@/components/ui/AppText"
import { Button } from "@/components/ui/Button"
import { Field } from "@/components/ui/Field"
import { Sheet } from "@/components/ui/Sheet"
import { useEffect, useState } from "react"
import { View } from "react-native"

type Props = {
  visible: boolean
  onClose: () => void
  // The customer's points, the most that can be removed
  points: number
  isPending: boolean
  onSubmit: (amount: number) => void
}

const QUICK_AMOUNTS = [5, 10, 25, 50]

const pointsWord = (amount: number) => (amount === 1 ? "point" : "points")

// Takes points off a customer's card, to correct a mistake
export const RemovePointsSheet = ({ visible, onClose, points, isPending, onSubmit }: Props) => {
  const [picked, setPicked] = useState<number | null>(null)
  const [isOther, setIsOther] = useState(false)
  const [otherText, setOtherText] = useState("")

  // Every time the sheet opens it starts empty
  useEffect(() => {
    if (!visible) return
    setPicked(null)
    setIsOther(false)
    setOtherText("")
  }, [visible])

  const typed = Number(otherText)
  const amount = isOther ? (Number.isInteger(typed) && typed > 0 ? typed : null) : picked
  const tooMany = amount !== null && amount > points

  return (
    <Sheet visible={visible} onClose={onClose} title="Remove points">
      <View className="mt-[2px]">
        <AmountPicker
          amounts={QUICK_AMOUNTS}
          // Any value outside the quick amounts lights up "Other"
          value={isOther ? -1 : picked}
          onChange={(value) => {
            setIsOther(false)
            setPicked(value)
          }}
          onOther={() => setIsOther(true)}
        />
      </View>

      {isOther && (
        <View className="mt-4">
          <Field
            label="Points"
            value={otherText}
            onChangeText={(text) => setOtherText(text.replace(/[^0-9]/g, ""))}
            keyboardType="number-pad"
            returnKeyType="done"
            placeholder="0"
            autoFocus
          />
        </View>
      )}

      {amount !== null && (
        <View className="mx-1 mt-6">
          <View className="flex-row items-baseline gap-2">
            <AppText weight="black" tabular className="text-[34px] leading-[40px]">
              {amount}
            </AppText>
            <AppText weight="bold" className="text-[18px]">
              {pointsWord(amount)}
            </AppText>
          </View>
          {tooMany && (
            <AppText className="mt-2 text-ink-2">
              The card has {points} {pointsWord(points)}.
            </AppText>
          )}
        </View>
      )}

      <View className="mt-6">
        <Button
          title={amount === null ? "Remove points" : `Remove ${amount} ${pointsWord(amount)}`}
          onPress={() => amount !== null && onSubmit(amount)}
          disabled={amount === null || tooMany}
          isLoading={isPending}
        />
      </View>
    </Sheet>
  )
}

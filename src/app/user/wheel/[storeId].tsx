import { CodeSheet } from "@/components/customer/CodeSheet"
import { Rays } from "@/components/customer/Rays"
import { WheelChancesSheet } from "@/components/customer/WheelChancesSheet"
import { WheelMascot, WheelMascotPhase } from "@/components/customer/WheelMascot"
import { WheelPrizeReveal } from "@/components/customer/WheelPrizeReveal"
import { EmptyState } from "@/components/EmptyState"
import { ErrorView } from "@/components/ErrorView"
import { LoadingView } from "@/components/LoadingView"
import { PrizeWheel, wheelPointerHeight, WheelLanding } from "@/components/PrizeWheel"
import { TestModeSwitch } from "@/components/TestModeSwitch"
import { AppText } from "@/components/ui/AppText"
import { Button } from "@/components/ui/Button"
import { LinkText } from "@/components/ui/LinkText"
import { NavBar } from "@/components/ui/NavBar"
import { Screen } from "@/components/ui/Screen"
import { WHEEL_SPIN_DAYS } from "@/constants/wheel"
import { useAuth } from "@/hooks/useAuth"
import { useGetUserStores } from "@/hooks/useGetUserStores"
import { useGetWheelSlices } from "@/hooks/useGetWheelSlices"
import { useGetWheelSpins } from "@/hooks/useGetWheelSpins"
import { useNow } from "@/hooks/useNow"
import { useSpinWheel } from "@/hooks/useSpinWheel"
import { SpinResult, WheelSlice, WheelWin } from "@/types"
import { rewardDrawing } from "@/utils/drawings"
import { formatDuration } from "@/utils/time"
import { isWheelReady, nextSpinAt, spinWaitLabel } from "@/utils/wheel"
import { useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { Alert, useWindowDimensions, View } from "react-native"
import { useReducedMotion } from "react-native-reanimated"

type MascotFacts = {
  // On screen: from the tap until the result is closed
  isOut: boolean
  hasArrived: boolean
  hasPushed: boolean
  // The database answered and the wheel has not stopped yet
  isWinPending: boolean
}

// The prize reveal must be gone before the code sheet opens, or iOS does not show it
const SHEET_SWAP_MS = 350

// Where the mascot is in its act, from what happened so far. Each fact is set by one event only
// (the tap, the answer, its arrival, its push, the wheel stopping), so they can come in any order.
const toMascotPhase = ({ isOut, hasArrived, hasPushed, isWinPending }: MascotFacts): WheelMascotPhase => {
  if (!isOut) return "away"
  if (!hasArrived) return "coming"
  if (!hasPushed) return isWinPending ? "pushing" : "waiting"
  return isWinPending ? "watching" : "cheering"
}

const toWin = (result: SpinResult, slices: WheelSlice[]): WheelWin => {
  if (result.points !== null) return { kind: "points", points: result.points }

  const reward = slices.find((slice) => slice.id === result.sliceId)?.reward
  return { kind: "reward", title: reward?.title ?? "prize", picture: reward ? rewardDrawing(reward) : "gift" }
}

export default function UserWheel() {
  const { storeId } = useLocalSearchParams<{ storeId: string }>()
  const { userId } = useAuth()
  const { width } = useWindowDimensions()
  const now = useNow()
  // With less motion there is no mascot: the wheel turns as soon as the database answers
  const reducedMotion = useReducedMotion()

  const { data: userStores } = useGetUserStores()
  const slices = useGetWheelSlices({ storeId })
  const spins = useGetWheelSpins({ userId, storeId })
  const { spinWheel, isPending } = useSpinWheel()
  const [landing, setLanding] = useState<WheelLanding | null>(null)
  const [pendingWin, setPendingWin] = useState<WheelWin | null>(null)
  // The mascot runs in on the tap and pushes the wheel. The wheel waits for that push before it turns.
  const [isMascotOut, setIsMascotOut] = useState(false)
  const [hasMascotArrived, setHasMascotArrived] = useState(false)
  const [hasMascotPushed, setHasMascotPushed] = useState(false)
  const [win, setWin] = useState<WheelWin | null>(null)
  const [isResultOpen, setIsResultOpen] = useState(false)
  const [isChancesOpen, setIsChancesOpen] = useState(false)
  const [isCodeOpen, setIsCodeOpen] = useState(false)
  // Development only: spin again and again without the 3 day wait
  const [isTestMode, setIsTestMode] = useState(false)

  const storeName = userStores?.find((userStore) => userStore.store.id === storeId)?.store.name

  if (slices.isLoading || spins.isLoading) return <LoadingView />
  if (slices.error || spins.error) {
    return (
      <ErrorView
        message={(slices.error ?? spins.error)?.message}
        onRetry={() => Promise.all([slices.refetch(), spins.refetch()])}
      />
    )
  }

  const wheel = slices.data ?? []
  if (!isWheelReady(wheel)) {
    return (
      <Screen edges={["bottom"]}>
        <NavBar title="Prize wheel" subtitle={storeName} />
        <View className="flex-1 justify-center">
          <EmptyState mascot="no-wheel" title="No prize wheel here yet" />
        </View>
      </Screen>
    )
  }

  const mascotPhase = toMascotPhase({
    isOut: isMascotOut,
    hasArrived: hasMascotArrived,
    hasPushed: hasMascotPushed,
    isWinPending: !!pendingWin,
  })
  // From the tap until the result is shown. Without the mascot, from the answer (the button shows a loader before).
  const isSpinning = !!pendingWin || (isMascotOut && mascotPhase !== "cheering")
  // The wheel, and the square around it that holds the marks
  const wheelSize = Math.min(width - 110, 290)
  const stage = wheelSize + 64
  const nextSpin = nextSpinAt(spins.data ?? [])
  const waitLabel = isTestMode ? null : spinWaitLabel(nextSpin, now)

  const showResult = (result: WheelWin) => {
    setWin(result)
    setIsResultOpen(true)
  }

  // The result is shown once the wheel stops, not when the database answers
  const landed = () => {
    if (pendingWin) showResult(pendingWin)
    setPendingWin(null)
  }

  const spinErrorMessage = (message: string) => {
    if (!message.startsWith("You can spin again")) return "The wheel is not available right now."
    return nextSpin && nextSpin > now
      ? `You can spin again in ${formatDuration(nextSpin.getTime() - now.getTime())}.`
      : "You can spin again soon."
  }

  const spin = () => {
    // The mascot starts running at the same time as the request, so the wait for the answer is its run
    if (!reducedMotion) {
      setHasMascotArrived(false)
      setHasMascotPushed(false)
      setIsMascotOut(true)
    }
    spinWheel(
      { storeId, ignoreWait: isTestMode },
      {
        onSuccess: (result) => {
          if (!result) {
            setIsMascotOut(false)
            return
          }
          const index = wheel.findIndex((slice) => slice.id === result.sliceId)
          // The wheel changed since it was loaded: show the result without turning to a wrong slice
          if (index < 0) {
            slices.refetch()
            showResult(toWin(result, wheel))
            setIsMascotOut(false)
            return
          }
          setPendingWin(toWin(result, wheel))
          setLanding({ index })
        },
        onError: (error) => {
          setIsMascotOut(false)
          Alert.alert(spinErrorMessage(error.message))
        },
      },
    )
  }

  // The mascot leaves with the result
  const closeResult = () => {
    setIsResultOpen(false)
    setIsMascotOut(false)
  }

  const showCode = () => {
    closeResult()
    setTimeout(() => setIsCodeOpen(true), SHEET_SWAP_MS)
  }

  return (
    <Screen edges={["bottom"]}>
      <NavBar title="Prize wheel" subtitle={storeName} />
      <View className="flex-1 justify-center pb-5">
        <View className="items-center justify-center self-center" style={{ width: stage, height: stage }}>
          <View className="absolute inset-0" pointerEvents="none">
            <Rays size={stage} radius={wheelSize / 2} gap={12} count={18} />
          </View>
          {/* Pulled up by the pointer, so the wheel itself sits in the middle of the marks */}
          <View style={{ marginTop: -wheelPointerHeight(wheelSize) }}>
            <PrizeWheel
              slices={wheel}
              size={wheelSize}
              // With the mascot the wheel knows where to stop only once it is pushed
              landing={reducedMotion || hasMascotPushed ? landing : null}
              onLanded={landed}
            />
          </View>
          {!reducedMotion && (
            <WheelMascot
              wheelSize={wheelSize}
              stageSize={stage}
              phase={mascotPhase}
              onArrived={() => setHasMascotArrived(true)}
              onPush={() => setHasMascotPushed(true)}
            />
          )}
        </View>
        <View className="mx-4 mt-3 items-center">
          <Button
            title={isSpinning ? "Good luck" : (waitLabel ?? "Spin the wheel")}
            icon="disc-outline"
            // The mascot's run already shows that something is happening
            isLoading={isPending && !isMascotOut}
            disabled={isSpinning || !!waitLabel}
            onPress={spin}
            className="self-stretch"
          />
          <AppText className="mt-[10px] text-center text-[14px] text-ink-2">
            One free spin every {WHEEL_SPIN_DAYS} days.
          </AppText>
          <View className="mt-1">
            <LinkText title="See the chances" tone="quiet" onPress={() => setIsChancesOpen(true)} />
          </View>
        </View>
      </View>
      {__DEV__ && <TestModeSwitch value={isTestMode} onChange={setIsTestMode} />}

      <WheelChancesSheet visible={isChancesOpen} onClose={() => setIsChancesOpen(false)} slices={wheel} />
      <WheelPrizeReveal
        visible={isResultOpen}
        win={win}
        storeName={storeName}
        onClose={closeResult}
        onShowCode={showCode}
      />
      <CodeSheet visible={isCodeOpen} onClose={() => setIsCodeOpen(false)} storeName={storeName} />
    </Screen>
  )
}

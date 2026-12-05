import { MascotClip } from "@/types"
import Animated, { SharedValue, useAnimatedStyle } from "react-native-reanimated"

type Props = {
  clip: MascotClip
  // Which frame shows. It counts up as the clip plays, the part after the dot is ignored.
  frame: SharedValue<number>
  // 0 hidden, 1 shown. Without it the clip is always shown.
  opacity?: SharedValue<number>
  // Side of one frame on the screen
  size: number
}

// One animated clip of the mascot: a window on its sheet of frames, moved one frame at a time.
// The caller moves `frame`, so the code decides when the clip plays, stops or loops.
export const MascotClipView = ({ clip, frame, opacity, size }: Props) => {
  const windowStyle = useAnimatedStyle(() => ({ opacity: opacity ? opacity.value : 1 }))
  const sheetStyle = useAnimatedStyle(() => {
    const index = Math.max(0, Math.floor(frame.value)) % clip.frames
    return {
      transform: [
        { translateX: -(index % clip.columns) * size },
        { translateY: -Math.floor(index / clip.columns) * size },
      ],
    }
  })

  return (
    <Animated.View
      className="absolute left-0 top-0 overflow-hidden"
      style={[{ width: size, height: size }, windowStyle]}
    >
      <Animated.Image
        source={clip.source}
        style={[{ width: size * clip.columns, height: size * clip.rows }, sheetStyle]}
      />
    </Animated.View>
  )
}

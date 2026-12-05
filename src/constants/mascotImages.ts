import { MascotName } from "@/types"
import { ImageSourcePropType } from "react-native"

// The image file of every mascot picture. Metro needs each `require` written out, so this list is kept by hand:
// one line per file in assets/mascot.
export const MASCOT_IMAGE: Record<MascotName, ImageSourcePropType> = {
  hello: require("../../assets/mascot/hello.png"),
  "free-item": require("../../assets/mascot/free-item.png"),
  "percent-off": require("../../assets/mascot/percent-off.png"),
  "money-off": require("../../assets/mascot/money-off.png"),
  "stamp-card": require("../../assets/mascot/stamp-card.png"),
  "free-with-purchase": require("../../assets/mascot/free-with-purchase.png"),
  "no-cards": require("../../assets/mascot/no-cards.png"),
  "keep-collecting": require("../../assets/mascot/keep-collecting.png"),
  waiting: require("../../assets/mascot/waiting.png"),
  "no-customers": require("../../assets/mascot/no-customers.png"),
  search: require("../../assets/mascot/search.png"),
  "no-wheel": require("../../assets/mascot/no-wheel.png"),
  "create-store": require("../../assets/mascot/create-store.png"),
  sleeping: require("../../assets/mascot/sleeping.png"),
  promotion: require("../../assets/mascot/promotion.png"),
  "no-rewards": require("../../assets/mascot/no-rewards.png"),
  error: require("../../assets/mascot/error.png"),
  win: require("../../assets/mascot/win.png"),
  "new-customer": require("../../assets/mascot/new-customer.png"),
  camera: require("../../assets/mascot/camera.png"),
  "code-hold": require("../../assets/mascot/code-hold.png"),
}

// Pictures that also exist as a short looping animation (a GIF made from a Higgsfield video, 400 px).
// `Mascot` shows it in place of the still picture when motion is allowed.
// Its edges are blended with the ground color, so it belongs on the grey ground, not on a white card.
export const MASCOT_ANIMATION: Partial<Record<MascotName, number>> = {
  promotion: require("../../assets/mascot/promotion.gif"),
}

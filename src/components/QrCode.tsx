import { colors } from "@/constants/colors"
import QRCode from "react-native-qrcode-svg"

type Props = {
  value: string
  size?: number
}

// Black on a pure white square, so it scans well on any screen
export const QrCode = ({ value, size = 210 }: Props) => (
  <QRCode value={value} size={size} color={colors.ink} backgroundColor={colors.white} />
)

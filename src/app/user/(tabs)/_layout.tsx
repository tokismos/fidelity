import { RaisedTabButton } from "@/components/RaisedTabButton"
import { TabBarIcon } from "@/components/TabBarIcon"
import { useTabScreenOptions } from "@/hooks/useTabScreenOptions"
import { Tabs } from "expo-router"

export default function UserTabsLayout() {
  const tabScreenOptions = useTabScreenOptions()

  return (
    <Tabs screenOptions={tabScreenOptions}>
      <Tabs.Screen
        name="home"
        options={{ title: "Cards", tabBarIcon: ({ focused }) => <TabBarIcon name="card-outline" focused={focused} /> }}
      />
      <Tabs.Screen
        name="code"
        options={{
          title: "My code",
          tabBarButton: ({ onPress }) => (
            <RaisedTabButton
              icon="qr-code-outline"
              accessibilityLabel="My code"
              onPress={(event) => onPress?.(event)}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="rewards"
        options={{
          title: "Rewards",
          tabBarIcon: ({ focused }) => <TabBarIcon name="gift-outline" focused={focused} />,
        }}
      />
    </Tabs>
  )
}

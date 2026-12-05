import { ScanTabButton } from "@/components/ScanTabButton"
import { TabBarIcon } from "@/components/TabBarIcon"
import { useTabScreenOptions } from "@/hooks/useTabScreenOptions"
import { Tabs } from "expo-router"

export default function AdminTabsLayout() {
  const tabScreenOptions = useTabScreenOptions()

  return (
    <Tabs screenOptions={tabScreenOptions}>
      <Tabs.Screen
        name="home"
        options={{ title: "Home", tabBarIcon: ({ focused }) => <TabBarIcon name="home-outline" focused={focused} /> }}
      />
      <Tabs.Screen
        name="customers"
        options={{ title: "Customers", tabBarIcon: ({ focused }) => <TabBarIcon name="people-outline" focused={focused} /> }}
      />
      <Tabs.Screen name="scan" options={{ title: "Scan", tabBarButton: () => <ScanTabButton /> }} />
      <Tabs.Screen
        name="program"
        options={{ title: "Program", tabBarIcon: ({ focused }) => <TabBarIcon name="star-outline" focused={focused} /> }}
      />
      <Tabs.Screen
        name="store"
        options={{ title: "Store", tabBarIcon: ({ focused }) => <TabBarIcon name="storefront-outline" focused={focused} /> }}
      />
    </Tabs>
  )
}

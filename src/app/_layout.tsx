import "../global.css";
import { ClerkProvider } from '@clerk/clerk-expo'
import { Slot, Stack, Tabs } from "expo-router";


export default function Layout() {
  return (
   <ClerkProvider>
      <Slot />
   </ClerkProvider>
  );
}

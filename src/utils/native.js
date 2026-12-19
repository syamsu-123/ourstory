import { Capacitor } from "@capacitor/core";
import { App as CapApp } from "@capacitor/app";
import { SplashScreen } from "@capacitor/splash-screen";
import { StatusBar, Style } from "@capacitor/status-bar";

export const isNativePlatform = () => Capacitor.isNativePlatform();

const backHandlers = [];

export function registerBackHandler(handler) {
  backHandlers.push(handler);
  return () => {
    const index = backHandlers.indexOf(handler);
    if (index !== -1) backHandlers.splice(index, 1);
  };
}

export async function setupNativeApp() {
  if (!isNativePlatform()) return;

  try {
    await StatusBar.setStyle({ style: Style.Dark });
    await StatusBar.setBackgroundColor({ color: "#0B1020" });
  } catch (error) {
    console.warn("StatusBar setup skipped:", error);
  }

  try {
    await CapApp.addListener("backButton", ({ canGoBack }) => {
      for (let i = backHandlers.length - 1; i >= 0; i -= 1) {
        if (backHandlers[i]() === true) return;
      }
      if (!canGoBack) {
        CapApp.exitApp();
      } else {
        window.history.back();
      }
    });
  } catch (error) {
    console.warn("Back button handler skipped:", error);
  }

  try {
    await SplashScreen.hide();
  } catch (error) {
    console.warn("SplashScreen hide skipped:", error);
  }
}

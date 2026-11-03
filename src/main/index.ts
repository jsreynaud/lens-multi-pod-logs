import { Main } from "@freelensapp/extensions";
import { MultiPodLogsSternPreferencesStore } from "../common/store";

/**
 * Main.LensExtension api allows you to access, configure, and customize Freelens data,
 * and generally run custom code in Freelens' main process.
 */
export default class MultiPodLogsMain extends Main.LensExtension {
  /**
   * onActivate is called when your extension has been successfully enabled.
   */
  async onActivate() {
    // !! Note that the console statements in MainExtension is NOT visible in the
    // !! DevTools console in Freelens
    // To see console statements, start the Freelens app from a Terminal
    console.log("lens-multi-pod-logs main | activating...");
    await MultiPodLogsSternPreferencesStore.getInstanceOrCreate().loadExtension(this);
    console.log("lens-multi-pod-logs main | activated");
  }
}

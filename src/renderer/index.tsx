import { Renderer } from "@freelensapp/extensions";
import { MultiPodLogsSternPreferencesStore } from "../common/store";
import { withMenuItemErrorBoundary } from "./components/error-boundary";
import { DaemonSetMultiPodLogsMenu } from "./menus/daemonset-menu";
import { DeploymentMultiPodLogsMenu } from "./menus/deployment-menu";
import { JobMultiPodLogsMenu } from "./menus/job-menu";
import { ReplicaSetMultiPodLogsMenu } from "./menus/replicaset-menu";
import { StatefulSetMultiPodLogsMenu } from "./menus/statefulset-menu";
import { MultiPodLogsSternPreference, MultiPodLogsSternPreferenceHint } from "./preferences/stern-preference";

const {
  K8sApi: { Deployment, StatefulSet, ReplicaSet, DaemonSet, Job, menuItemFor },
} = Renderer;

/**
 * Renderer.LensExtension runs in Freelens' 'renderer' process (NOT 'main' process).
 *
 * To see console statements in 'renderer' process, go to the console tab in DevTools in Freelens
 * View > Toggle Developer Tools > Console.
 */
export default class MultiPodLogsRenderer extends Renderer.LensExtension {
  // Every menu item renders inside an error boundary, so that an error it throws stays in its place: the host has
  // none around a menu item.
  kubeObjectMenuItems: Renderer.LensExtension["kubeObjectMenuItems"] = [
    menuItemFor(Deployment, { MenuItem: DeploymentMultiPodLogsMenu }),
    menuItemFor(StatefulSet, { MenuItem: StatefulSetMultiPodLogsMenu }),
    menuItemFor(ReplicaSet, { MenuItem: ReplicaSetMultiPodLogsMenu }),
    menuItemFor(DaemonSet, { MenuItem: DaemonSetMultiPodLogsMenu }),
    menuItemFor(Job, { MenuItem: JobMultiPodLogsMenu }),
  ].map((registration) => withMenuItemErrorBoundary(this, registration));

  // Array of objects for extension preferences
  appPreferences = [
    {
      title: "",
      components: {
        Input: () => <MultiPodLogsSternPreference />,
        Hint: () => <MultiPodLogsSternPreferenceHint />,
      },
    },
  ];

  // Enabling extension calls onActivate()
  async onActivate() {
    console.log("lens-multi-pod-logs renderer | activating...");
    await MultiPodLogsSternPreferencesStore.getInstanceOrCreate().loadExtension(this);
    console.log("lens-multi-pod-logs renderer | activated");
  }

  // Disabling extension calls onDeactivate()
  onDeactivate() {
    console.log("lens-multi-pod-logs renderer | de-activated");
  }
}

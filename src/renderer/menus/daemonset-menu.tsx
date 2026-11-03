import { Common, Renderer } from "@freelensapp/extensions";
import { observer } from "mobx-react";
import { MultiPodLogsCommon } from "../multi-pod-logs-menu";

type DaemonSet = Renderer.K8sApi.DaemonSet;

// An observer, so that the containers follow the daemonset pods as the store loads them.
export const DaemonSetMultiPodLogsMenu = observer((props: Common.Types.KubeObjectMenuItemProps<DaemonSet>) => {
  const { object } = props;

  // Get all containers from all daemonset pods
  const containerNames = MultiPodLogsCommon.getContainersByPodList(Renderer.K8sApi.daemonSetStore.getChildPods(object));

  // Render menu item UI (and associate onClick action)
  return MultiPodLogsCommon.uiMenu(props, containerNames, object.getNs(), "daemonset", object.getName(), "DaemonSet");
});

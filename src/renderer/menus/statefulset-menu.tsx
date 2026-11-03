import { Common, Renderer } from "@freelensapp/extensions";
import { observer } from "mobx-react";
import { MultiPodLogsCommon } from "../multi-pod-logs-menu";

type StatefulSet = Renderer.K8sApi.StatefulSet;

// An observer, so that the containers follow the statefulset pods as the store loads them.
export const StatefulSetMultiPodLogsMenu = observer((props: Common.Types.KubeObjectMenuItemProps<StatefulSet>) => {
  const { object } = props;

  // Show menu item only if statefulset has at least 1 replica
  if (object.getReplicas() <= 0) {
    return null;
  }

  // Get all containers from all statefulset pods
  const containerNames = MultiPodLogsCommon.getContainersByPodList(
    Renderer.K8sApi.statefulSetStore.getChildPods(object),
  );

  // Render menu item UI (and associate onClick action)
  return MultiPodLogsCommon.uiMenu(
    props,
    containerNames,
    object.getNs(),
    "statefulset",
    object.getName(),
    "StatefulSet",
  );
});

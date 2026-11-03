import { Common, Renderer } from "@freelensapp/extensions";
import { observer } from "mobx-react";
import { MultiPodLogsCommon } from "../multi-pod-logs-menu";

type ReplicaSet = Renderer.K8sApi.ReplicaSet;

// An observer, so that the containers follow the replicaset pods as the store loads them.
export const ReplicaSetMultiPodLogsMenu = observer((props: Common.Types.KubeObjectMenuItemProps<ReplicaSet>) => {
  const { object } = props;

  // Show menu item only if replicaset has at least 1 replica
  if (object.getCurrent() <= 0) {
    return null;
  }

  // Get all containers from all replicaset pods
  const containerNames = MultiPodLogsCommon.getContainersByPodList(
    Renderer.K8sApi.replicaSetStore.getChildPods(object),
  );

  // Render menu item UI (and associate onClick action)
  return MultiPodLogsCommon.uiMenu(props, containerNames, object.getNs(), "replicaset", object.getName(), "ReplicaSet");
});

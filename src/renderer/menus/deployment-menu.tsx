import { Common, Renderer } from "@freelensapp/extensions";
import { observer } from "mobx-react";
import { MultiPodLogsCommon } from "../multi-pod-logs-menu";

type Deployment = Renderer.K8sApi.Deployment;

// An observer, so that the containers follow the deployment pods as the store loads them.
export const DeploymentMultiPodLogsMenu = observer((props: Common.Types.KubeObjectMenuItemProps<Deployment>) => {
  const { object } = props;

  // Show menu item only if deployment has at least 1 replica
  if (object.getReplicas() <= 0) {
    return null;
  }

  // Get all containers from all deployment pods
  const containerNames = MultiPodLogsCommon.getContainersByPodList(
    Renderer.K8sApi.deploymentStore.getChildPods(object),
  );

  // Render menu item UI (and associate onClick action)
  return MultiPodLogsCommon.uiMenu(props, containerNames, object.getNs(), "deployment", object.getName(), "Deployment");
});

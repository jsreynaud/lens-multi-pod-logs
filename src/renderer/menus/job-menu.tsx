import { Common, Renderer } from "@freelensapp/extensions";
import { observer } from "mobx-react";
import { MultiPodLogsCommon } from "../multi-pod-logs-menu";

type Job = Renderer.K8sApi.Job;

// An observer, so that the containers follow the job pods as the store loads them.
export const JobMultiPodLogsMenu = observer((props: Common.Types.KubeObjectMenuItemProps<Job>) => {
  const { object } = props;

  // Get all containers from all job pods
  const containerNames = MultiPodLogsCommon.getContainersByPodList(Renderer.K8sApi.jobStore.getChildPods(object));

  // Render menu item UI (and associate onClick action)
  return MultiPodLogsCommon.uiMenu(props, containerNames, object.getNs(), "job", object.getName(), "Job");
});

import { observable, reaction, runInAction } from "mobx";
import { describe, expect, it } from "vitest";
import { MultiPodLogsSternPreferencesStore } from "./stern-preferences-store";

import type { MultiPodLogsSternPreferenceModel } from "./stern-preferences-store";

// Vitest runs the development build of mobx, which throws when a class puts
// `@observable` on a plain field instead of an `accessor`. A store that does is
// already rejected when this file imports it. The production build, which the
// host may run, accepts the class and leaves the field unobservable, so the
// preference would never be saved.

const defaults: MultiPodLogsSternPreferenceModel = {
  krew: false,
  timestamp: "no",
  since: "1s",
  maxLogRequests: 50,
  builtInTemplate: "default",
  customTemplate: "",
};

describe("MultiPodLogsSternPreferencesStore", () => {
  it("runs on the development build of mobx, which rejects @observable on a plain field", () => {
    expect(() => {
      class LegacyStore {
        @observable krew = false;
      }
      return LegacyStore;
    }).toThrow("Please use `@observable accessor krew`");
  });

  it("starts with the defaults", () => {
    expect(new MultiPodLogsSternPreferencesStore().toJSON()).toEqual(defaults);
  });

  it("changes toJSON() when a preference changes, as the host's reaction needs to save it", () => {
    const store = new MultiPodLogsSternPreferencesStore();
    const saved: MultiPodLogsSternPreferenceModel[] = [];
    const dispose = reaction(
      () => store.toJSON(),
      (model) => saved.push(model),
    );

    try {
      runInAction(() => {
        store.krew = true;
      });
      runInAction(() => {
        store.fromStore({ ...defaults, since: "5m" });
      });
    } finally {
      dispose();
    }

    expect(saved).toEqual([
      { ...defaults, krew: true },
      { ...defaults, since: "5m" },
    ]);
  });
});

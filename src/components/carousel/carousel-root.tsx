import {
  component$,
  createContextId,
  type Signal,
  Slot,
  useComputed$,
  useContextProvider,
  useId,
  useSignal,
} from "@qwik.dev/core";

import { getIndexFromValue } from "./carousel-utils";

export const carouselContextId = createContextId("qui-carousel-context");

export const CarouselRoot = component$((props) => {
  // core state
  const localId = useId();
  const itemRefsArray = useSignal<Array<Signal>>([]);
  const itemValuesArray = useSignal<string[]>([]);
  const totalItems = useSignal(0);

  const currItemIndex = 0;

  const currentValue = useSignal("0");
  const autoplayValue = useSignal(false);

  const isAutoplay = useComputed$(() => autoplayValue.value);

  const currentIndex = useComputed$(() => {
    return getIndexFromValue(currentValue.value, itemValuesArray.value);
  });

  const context = {
    currItemIndex,
    totalItems,
    localId,
    itemRefsArray,
    itemValuesArray,
    currentValue,
    currentIndex,
    isAutoplay,
  };

  useContextProvider(carouselContextId, context);

  return (
    <div role="group" id={localId}>
      <Slot />
    </div>
  );
});

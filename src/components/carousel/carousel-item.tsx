import {
  component$,
  type PropsOf,
  Slot,
  useConstant,
  useContext,
  useSignal,
  useTask$,
} from "@qwik.dev/core";
import { carouselContextId } from "./carousel-root";

export type CarouselItemProps = PropsOf<"div"> & {
  /** The value for this carousel item. Defaults to string index if not provided. */
  value?: string;
};

export const CarouselItem = component$(() => {
  const context = useContext(carouselContextId);
  const itemRef = useSignal<HTMLDivElement | undefined>();

  const index = useConstant(() => {
    const currItemIndex = context.currItemIndex;
    context.currItemIndex++;
    return currItemIndex;
  });

  const itemValue = useConstant(() => {
    return String(index);
  });

  useTask$(function getIndexOrder() {
    if (index === undefined) {
      throw new Error("QDS: Carousel Item cannot find its proper index.");
    }

    context.itemRefsArray.value[index] = itemRef;

    const newValuesArray = [...context.itemValuesArray.value];
    if (newValuesArray.length <= index) {
      while (newValuesArray.length <= index) {
        newValuesArray.push(String(newValuesArray.length));
      }
    }
    newValuesArray[index] = itemValue;
    context.itemValuesArray.value = newValuesArray;
  });

  useTask$(({ track }) => {
    track(() => context.itemRefsArray.value);
    const totalItems = context.itemRefsArray.value.length;
    context.totalItems.value = totalItems;
  });

  return (
    <div aria-label={`${index + 1} of ${context.totalItems.value}`}>
      <Slot />
    </div>
  );
});

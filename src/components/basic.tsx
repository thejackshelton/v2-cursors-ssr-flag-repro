import { Carousel } from "~/components/carousel";
import { component$ } from "@qwik.dev/core";

export default component$(() => {
  return (
    <>
      <Carousel.Root>
        <Carousel.Item>Red</Carousel.Item>
        <Carousel.Item>Red</Carousel.Item>
      </Carousel.Root>
    </>
  );
});

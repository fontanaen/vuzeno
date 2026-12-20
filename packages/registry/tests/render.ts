import { render as mount } from "vitest-browser-vue";

export function nextFrames() {
  return new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}

/**
 * Renders a component and waits for its Zag machine, which starts after the component is mounted. What a test types before
 * that is overwritten with the initial value.
 */
export const render: typeof mount = async (...args) => {
  const result = await mount(...args);
  await nextFrames();
  return result;
};

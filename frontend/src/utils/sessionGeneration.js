let generation = 0;

export const getSessionGeneration = () => generation;
export const advanceSessionGeneration = () => ++generation;

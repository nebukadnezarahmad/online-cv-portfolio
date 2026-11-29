export const motionTokens = {
  duration: { fast: 0.18, normal: 0.35, slow: 0.6 },
  easing: { smooth: [0.22, 1, 0.36, 1] as const },
  distance: { sm: 8, md: 16, lg: 24 },
  scale: { press: 0.96 },
};

export const springs = {
  gentle: { type: "spring" as const, stiffness: 140, damping: 22 },
};

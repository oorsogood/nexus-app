// constants/Colors.ts

const light = {
  text: "#050505",
  background: "#F8F8F8", // neutral light background for canvas
  tint: "#1877F2",
  tabIconDefault: "#65676B",
  tabIconSelected: "#1877F2",
  card: "#ffffff",
};

// During the design stage we force light mode. Keep a 'dark' reference
// pointing to the same values to avoid runtime crashes where code
// accesses Colors.dark.
const dark = { ...light };

export default { light, dark };

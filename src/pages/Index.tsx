const Index = () => {
  // This page is replaced by HomePage
  if (typeof window !== "undefined") {
    window.location.href = "/";
  }
  return null;
};

export default Index;

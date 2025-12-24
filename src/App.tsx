import { useMediaQuery } from "./hooks/useMediaQuery";
import { DesktopDirectory } from "./views/DesktopDirectory";
import { MobileDirectory } from "./views/MobileDirectory";

function App() {
  const isDesktop = useMediaQuery("(min-width: 769px)");

  return <>{isDesktop ? <DesktopDirectory /> : <MobileDirectory />}</>;
}

export default App;

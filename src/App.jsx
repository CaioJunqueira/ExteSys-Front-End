import "@fontsource/manrope";
import "@fontsource/manrope/400.css"; //regular
import "@fontsource/manrope/500.css"; //medium
import "@fontsource/manrope/600.css"; //semi bold
import "@fontsource/manrope/700.css"; //bold

import MainRoute from "./routes";
import GlobalStyles from "./styles/GlobalStyles";

function App() {
  return (
    <>
      <GlobalStyles />
      <MainRoute />
    </>
  );
}

export default App;

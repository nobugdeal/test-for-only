import Container from "./components/LayoutWrapper/Container";
import DataContextProvider from "./context/DataContextProvider";

function App() {
  return (
    <DataContextProvider>
      <Container />
    </DataContextProvider>
  );
}

export default App;

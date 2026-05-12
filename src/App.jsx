import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import store from "./store/store";
import XboxHome from "./pages/XboxHome";

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<XboxHome />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

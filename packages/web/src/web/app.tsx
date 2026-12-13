import { Suspense, lazy } from "react";
import { Redirect, Route, Switch } from "wouter";
import Home from "./pages/home";
import WorkPage from "./pages/work";
import NotesPage from "./pages/notes";
import ElsewherePage from "./pages/elsewhere";
import NotFound from "./pages/not-found";
// The studio is owner only, and it drags in four editors, a JSON textarea stack
// and the upload flow. Nobody visiting the site should pay for it in the first
// bundle, so it is the one route that is split out.
const Studio = lazy(() => import("./pages/studio"));
import { Provider } from "./components/provider";
import { ContentProvider } from "./context/content";
import { ScrollTop } from "./components/scroll-top";
import { AgentFeedback } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <ContentProvider>
        <ScrollTop />
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about">
            <Redirect to="/" replace />
          </Route>
          <Route path="/work" component={WorkPage} />
          <Route path="/notes" component={NotesPage} />
          <Route path="/interests">
            <Redirect to="/notes" replace />
          </Route>
          <Route path="/writing">
            <Redirect to="/notes" replace />
          </Route>
          <Route path="/elsewhere" component={ElsewherePage} />
          <Route path="/studio">
            <Suspense fallback={null}>
              <Studio />
            </Suspense>
          </Route>
          <Route component={NotFound} />
        </Switch>
      </ContentProvider>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
    </Provider>
  );
}

export default App;

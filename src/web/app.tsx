import { Route, Switch } from "wouter";
import Index from "./pages/index";
import ArticlesPage from "./pages/articles";
import ArticlePage from "./pages/article";
import { Provider } from "./components/provider";
import { AgentFeedback } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/artigos" component={ArticlesPage} />
        <Route path="/artigos/:slug" component={ArticlePage} />
        <Route component={Index} />
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
    </Provider>
  );
}

export default App;

import { Route, Switch } from "wouter";
import Index from "./pages/index";
import ArticlesPage from "./pages/articles";
import ArticlePage from "./pages/article";
import NotFound from "./pages/not-found";
import { makeServicePage } from "./pages/service";
import { services } from "./content/services";

const servicePages = services.map((s) => ({ path: `/${s.slug}`, component: makeServicePage(s) }));
import { Provider } from "./components/provider";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/artigos" component={ArticlesPage} />
        <Route path="/artigos/:slug" component={ArticlePage} />
        {servicePages.map((p) => <Route key={p.path} path={p.path} component={p.component} />)}
        <Route component={NotFound} />
      </Switch>
    </Provider>
  );
}

export default App;

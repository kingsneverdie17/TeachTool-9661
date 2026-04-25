import { Route, Switch } from "wouter";
import Index from "./pages/index";
import StudentsPage from "./pages/Students";
import Dashboard from "./pages/Dashboard";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/students" component={StudentsPage} />
        <Route path="/dashboard" component={Dashboard} />
      </Switch>
      {import.meta.env.DEV && <AgentFeedback />}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;

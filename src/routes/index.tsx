import { createFileRoute } from "@tanstack/react-router";
import Home from "../page/Home";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return <Home />;
}

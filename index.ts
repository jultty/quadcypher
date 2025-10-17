import { serve } from "bun";
import index from "./index.html";

serve({
    development: { hmr: true, console: true },
    routes: { "/": index },
});

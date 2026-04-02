import "./styles.scss";
import { greet } from "./greet.ts";
import logoUrl from "./assets/logo.svg";

document.getElementById("greeting").textContent = greet("Webpack");
document.getElementById("logo").src = logoUrl;
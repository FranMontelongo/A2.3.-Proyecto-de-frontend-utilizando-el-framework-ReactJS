
import "@emotion/react";
import type { Tema } from "./theme";

declare module "@emotion/react" {
    export interface Theme extends Tema {}
}

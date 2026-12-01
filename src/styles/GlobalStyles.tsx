
import { Global, css } from "@emotion/react";

export function GlobalStyles() {
    return (
        <Global
            styles={(theme: any) => css`
                * {
                    box-sizing: border-box;
                }

                html,
                body,
                #root {
                    margin: 0;
                    min-height: 100%;
                    width: 100%;
                }

                body {
                    font-family: Arial, sans-serif;
                    background-color: ${theme.colores.fondo};
                    background-image:
                        linear-gradient(
                            rgba(7, 20, 38, 0.45),
                            rgba(7, 20, 38, 0.45)
                        ),
                        url("https://images.unsplash.com/photo-1628498188904-036f5e25e93e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D");
                    background-size: cover;
                    background-position: center;
                    background-repeat: no-repeat;
                    background-attachment: fixed;
                    color: ${theme.colores.texto};
                }

                #root {
                    min-height: 100vh;
                }

                h1,
                h2,
                p {
                    margin-top: 0;
                }
            `}
        />
    );
}

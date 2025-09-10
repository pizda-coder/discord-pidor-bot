import https from "node:https";
import express from "express";

import { logger } from "@/logging";

const hostOnRenderCom = () => {
    const app = express();
    const port = process.env.PORT || 3000;

    app.get("/", (_, response) => {
        response.send("Hello, user! I've been awakened!");
    });

    app.listen(port, () => {
        logger.info(`Server is running on http://localhost:${port}`);
    });

    const baseUrl = process.env.RENDER_COM_BASE_URL;

    if (baseUrl) {
        const getRandomInt = (min: number, max: number) => {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        };

        setInterval(() => {
            try {
                const errored = https.get(baseUrl).errored;

                if (errored) logger.debug(errored);
            } catch (error) {
                logger.debug(error);
            }
        }, 5000 + getRandomInt(500, 1000));
    }
};

export { hostOnRenderCom };

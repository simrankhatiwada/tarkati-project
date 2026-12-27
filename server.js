const app = require("./src/app");
const { connectDB } = require("./src/config/db");
const { PORT } = require("./src/config/env");

const renderPORT = PORT

const startServer = async () => {
    try {
        await connectDB();

        app.listen(renderPORT, () => {
            console.log(`Server running on port ${renderPORT}`);
        });
    } catch (error) {
        console.log(error.message);
    }
}

startServer();
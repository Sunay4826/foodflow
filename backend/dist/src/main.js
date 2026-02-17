"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const explicitOrigins = process.env.FRONTEND_URL
        ? process.env.FRONTEND_URL.split(',').map((origin) => origin.trim())
        : ['http://localhost:3000', 'http://localhost:3001'];
    app.enableCors({
        credentials: true,
        origin: (origin, callback) => {
            if (!origin)
                return callback(null, true);
            const isLocalhost = /^http:\/\/localhost:\d+$/.test(origin);
            const isExplicitlyAllowed = explicitOrigins.includes(origin);
            if (isLocalhost || isExplicitlyAllowed)
                return callback(null, true);
            return callback(new Error(`CORS blocked for origin: ${origin}`));
        }
    });
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
    const port = Number(process.env.PORT || 4000);
    await app.listen(port);
    console.log(`Backend running on http://localhost:${port}/graphql`);
}
bootstrap();
//# sourceMappingURL=main.js.map
declare module 'swagger-ui-express' {
  import { RequestHandler } from 'express';

  export interface SwaggerUiOptions {
    explorer?: boolean;
    customCss?: string;
    customJs?: string;
    customfavIcon?: string;
    swaggerUrl?: string;
    swaggerUrls?: { name: string; url: string }[];
    oauthOptions?: Record<string, unknown>;
    swaggerOptions?: Record<string, unknown>;
    customSiteTitle?: string;
    customCssUrl?: string;
    customJsOnload?: string;
  }

  export function setup(swaggerDoc: unknown, options?: SwaggerUiOptions): RequestHandler;
  export function serve(req: unknown, res: unknown, next: unknown): unknown;
  export function serveFiles(swaggerDoc: unknown, options?: SwaggerUiOptions): RequestHandler;
  export default { serve, setup, serveFiles };
}

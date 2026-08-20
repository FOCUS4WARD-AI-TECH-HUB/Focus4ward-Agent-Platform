export declare class HealthController {
    checkDb(): Promise<{
        status: string;
        db: unknown;
    }>;
}

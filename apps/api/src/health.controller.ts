import { Controller, Get } from "@nestjs/common";
import type { HealthStatus } from "@subscriptions/shared";

@Controller("health")
export class HealthController {
  @Get()
  getHealth(): HealthStatus {
    return { status: "ok" };
  }
}

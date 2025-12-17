import { applyDecorators, UseGuards } from "@nestjs/common"
import { AuthGuard, RolesGuard } from "../guards"
import { Roles } from "./roles.decorator"

export const Auth = (reoles: string[]) => {
    return applyDecorators(
        Roles(["Admin"]),
        UseGuards(AuthGuard, RolesGuard)
    )
}
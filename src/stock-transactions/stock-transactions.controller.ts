import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { StockTransactionsService } from './stock-transactions.service';
import { StockInDto } from './dto/stock-in.dto';
import { StockOutDto } from './dto/stock-out.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Stock Transactions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('stock-transactions')
export class StockTransactionsController {
  constructor(private stockTransactionsService: StockTransactionsService) {}

  @Post('in')
  @Roles(Role.ADMIN, Role.MANAGER, Role.STAFF)
  @ApiOperation({ summary: 'บันทึกการรับสินค้าเข้าคลัง (ทุก role)' })
  stockIn(@Body() dto: StockInDto, @CurrentUser() user: { userId: number }) {
    return this.stockTransactionsService.stockIn(dto, user.userId);
  }

  @Post('out')
  @Roles(Role.ADMIN, Role.MANAGER, Role.STAFF)
  @ApiOperation({ summary: 'บันทึกการเบิกสินค้าออกจากคลัง (ทุก role)' })
  stockOut(@Body() dto: StockOutDto, @CurrentUser() user: { userId: number }) {
    return this.stockTransactionsService.stockOut(dto, user.userId);
  }
}
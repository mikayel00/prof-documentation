import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { BaseDto } from './dtos/base.dto';
import { BadRequestDto } from './dtos/bad-request.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({
    summary: 'This request should return basic string.',
    description: 'API basic response.',
  })
  @ApiOkResponse({
    description: 'API basic response.',
  })
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('base')
  @ApiOperation({
    summary: 'This request should return Base Dto.',
    description: 'Get Base Dto.',
  })
  @ApiOkResponse({
    description: 'Get Base Dto.',
    type: BaseDto,
  })
  @ApiBadRequestResponse({
    description: 'Bad Request.',
    type: BadRequestDto,
  })
  returnBaseDto(): BaseDto {
    return new BaseDto({ firstField: 'firstField', secondField: 5 });
  }
}

import { ApiProperty } from '@nestjs/swagger';

export class BadRequestDto {
  @ApiProperty({ type: String })
  error: string;

  @ApiProperty({ type: Number })
  code: number;
}
